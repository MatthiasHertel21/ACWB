// Central project state hook for spike02 (built on spike01).
// Persists full state to localStorage on every change.
// Migrates automatically from spike01 and earlier spike02 shapes on first load.

import { useEffect, useRef, useState } from 'react';
import { apiGetWorkspaceState, apiPutWorkspaceState, type WorkspaceStateApi } from './api';
import type {
  Artifact,
  Claim,
  ClaimReviewState,
  ContextChunk,
  Fragment,
  ItemType,
  JobRecord,
  JobStatus,
  Priority,
  Project,
  ProjectItem,
  ProjectListEntry,
  ThoughtStream,
  ThoughtTurn,
  VectorStatus,
  WebSearchSession,
} from './types';

const STORAGE_KEY = 'spike02:project-state';
const LEGACY_KEY = 'spike01:project-state';

interface ProjectWorkspace {
  project: Project;
  thoughtStreams: ThoughtStream[];
  activeThoughtStreamId: string | null;
  claims: Claim[];
  artifacts: Artifact[];
  activeArtifactId: string | null;
  webSearchSessions: WebSearchSession[];
  jobs: JobRecord[];
}

interface ProjectState {
  activeProjectId: string;
  projectList: ProjectListEntry[];
  workspacesByProjectId: Record<string, ProjectWorkspace>;
}

const DEFAULT_PROJECT: Project = {
  id: 'project-01',
  title: 'Untitled Project',
  status: 'active',
  summary: '',
  items: [],
};

function makeStream(label: string, turns: ThoughtTurn[] = []): ThoughtStream {
  const now = new Date().toISOString();
  return {
    id: `stream-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    label,
    createdAt: now,
    updatedAt: now,
    turns,
    rollingSummary: '',
    currentFocus: '',
    unresolvedQuestions: [],
    pinnedFragments: [],
    patternHints: [],
  };
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function seedEntry(project: Project, createdAt = new Date().toISOString()): ProjectListEntry {
  return {
    id: project.id,
    title: project.title,
    status: project.status,
    summary: project.summary,
    createdAt,
    updatedAt: createdAt,
    lastOpenedAt: createdAt,
  };
}

function createProject(id: string, title: string, status = 'active', summary = ''): Project {
  return {
    id,
    title,
    status,
    summary,
    items: [],
  };
}

function createWorkspace(project: Project): ProjectWorkspace {
  const stream = makeStream('Conversation 1');
  return {
    project,
    thoughtStreams: [stream],
    activeThoughtStreamId: stream.id,
    claims: [],
    artifacts: [],
    activeArtifactId: null,
    webSearchSessions: [],
    jobs: [],
  };
}

function normalizeWorkspace(
  rawWorkspace: Partial<ProjectWorkspace> | undefined,
  fallbackProject: Project,
): ProjectWorkspace {
  const project = {
    ...fallbackProject,
    ...(rawWorkspace?.project ?? {}),
    items: rawWorkspace?.project?.items ?? fallbackProject.items,
  };
  const thoughtStreams = rawWorkspace?.thoughtStreams?.length
    ? rawWorkspace.thoughtStreams
    : [makeStream('Conversation 1')];
  const activeThoughtStreamId = thoughtStreams.some((stream) => stream.id === rawWorkspace?.activeThoughtStreamId)
    ? rawWorkspace?.activeThoughtStreamId ?? thoughtStreams[0].id
    : thoughtStreams[0].id;
  const jobs = (rawWorkspace?.jobs ?? []).map((job) => ({
    ...job,
    status: normalizeJobStatus(job.status),
  }));

  return {
    project,
    thoughtStreams,
    activeThoughtStreamId,
    claims: rawWorkspace?.claims ?? [],
    artifacts: rawWorkspace?.artifacts ?? [],
    activeArtifactId: rawWorkspace?.artifacts?.some((artifact) => artifact.id === rawWorkspace.activeArtifactId)
      ? rawWorkspace.activeArtifactId ?? null
      : null,
    webSearchSessions: rawWorkspace?.webSearchSessions ?? [],
    jobs,
  };
}

function normalizeJobStatus(status: string | undefined): JobStatus {
  if (status === 'queued' || status === 'running' || status === 'completed' || status === 'error') {
    return status;
  }
  return 'running';
}

function buildProjectList(
  entries: ProjectListEntry[],
  workspacesByProjectId: Record<string, ProjectWorkspace>,
  activeProjectId: string,
): ProjectListEntry[] {
  const next: ProjectListEntry[] = [];
  const seen = new Set<string>();

  for (const entry of entries) {
    const workspace = workspacesByProjectId[entry.id];
    if (!workspace) continue;
    next.push({
      ...entry,
      title: workspace.project.title,
      status: workspace.project.status,
      summary: workspace.project.summary,
    });
    seen.add(entry.id);
  }

  if (!seen.has(activeProjectId) && workspacesByProjectId[activeProjectId]) {
    next.unshift(seedEntry(workspacesByProjectId[activeProjectId].project));
    seen.add(activeProjectId);
  }

  for (const [projectId, workspace] of Object.entries(workspacesByProjectId)) {
    if (seen.has(projectId)) continue;
    next.push(seedEntry(workspace.project));
  }

  return next;
}

function migrateCurrentShape(rawState: {
  project?: Project;
  thoughtStreams?: ThoughtStream[];
  activeThoughtStreamId?: string | null;
  claims?: Claim[];
  artifacts?: Artifact[];
  activeArtifactId?: string | null;
  webSearchSessions?: WebSearchSession[];
  projectList?: ProjectListEntry[];
}): ProjectState {
  const activeProject = rawState.project ?? DEFAULT_PROJECT;
  const activeWorkspace = normalizeWorkspace(
    {
      project: activeProject,
      thoughtStreams: rawState.thoughtStreams,
      activeThoughtStreamId: rawState.activeThoughtStreamId,
      claims: rawState.claims,
      artifacts: rawState.artifacts,
      activeArtifactId: rawState.activeArtifactId,
      webSearchSessions: rawState.webSearchSessions,
    },
    activeProject,
  );

  const workspacesByProjectId: Record<string, ProjectWorkspace> = {
    [activeProject.id]: activeWorkspace,
  };

  for (const entry of rawState.projectList ?? [seedEntry(activeProject)]) {
    if (workspacesByProjectId[entry.id]) continue;
    workspacesByProjectId[entry.id] = createWorkspace(
      createProject(entry.id, entry.title, entry.status, entry.summary),
    );
  }

  const projectList = buildProjectList(rawState.projectList ?? [seedEntry(activeProject)], workspacesByProjectId, activeProject.id);

  return {
    activeProjectId: activeProject.id,
    projectList,
    workspacesByProjectId,
  };
}

function migrateLegacyShape(rawState: {
  project?: Project;
  chatHistory?: Array<{ id: string; role: string; content: string; basisItemIds: string[] }>;
  claims?: Claim[];
  artifacts?: Artifact[];
  activeArtifactId?: string | null;
}): ProjectState {
  const project = rawState.project ?? DEFAULT_PROJECT;
  const legacyTurns: ThoughtTurn[] = (rawState.chatHistory ?? []).map((turn) => ({
    id: turn.id,
    role: turn.role as 'user' | 'assistant',
    content: turn.content,
    basisItemIds: turn.basisItemIds ?? [],
    timestamp: new Date().toISOString(),
  }));
  const importedStream = makeStream('Imported conversation', legacyTurns);
  const workspacesByProjectId = {
    [project.id]: normalizeWorkspace(
      {
        project,
        thoughtStreams: [importedStream],
        activeThoughtStreamId: importedStream.id,
        claims: rawState.claims,
        artifacts: rawState.artifacts,
        activeArtifactId: rawState.activeArtifactId,
      },
      project,
    ),
  };

  return {
    activeProjectId: project.id,
    projectList: [seedEntry(project)],
    workspacesByProjectId,
  };
}

function loadState(): ProjectState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ProjectState & {
        project?: Project;
        thoughtStreams?: ThoughtStream[];
        activeThoughtStreamId?: string | null;
        claims?: Claim[];
        artifacts?: Artifact[];
        activeArtifactId?: string | null;
        webSearchSessions?: WebSearchSession[];
      };

      if (parsed.workspacesByProjectId && parsed.activeProjectId) {
        const workspacesByProjectId: Record<string, ProjectWorkspace> = {};

        for (const [projectId, rawWorkspace] of Object.entries(parsed.workspacesByProjectId)) {
          const entry = parsed.projectList?.find((projectEntry) => projectEntry.id === projectId);
          const fallbackProject = createProject(
            projectId,
            entry?.title ?? rawWorkspace.project?.title ?? 'Untitled Project',
            entry?.status ?? rawWorkspace.project?.status ?? 'active',
            entry?.summary ?? rawWorkspace.project?.summary ?? '',
          );
          workspacesByProjectId[projectId] = normalizeWorkspace(rawWorkspace, fallbackProject);
        }

        for (const entry of parsed.projectList ?? []) {
          if (workspacesByProjectId[entry.id]) continue;
          workspacesByProjectId[entry.id] = createWorkspace(
            createProject(entry.id, entry.title, entry.status, entry.summary),
          );
        }

        if (Object.keys(workspacesByProjectId).length > 0) {
          const activeProjectId = workspacesByProjectId[parsed.activeProjectId]
            ? parsed.activeProjectId
            : Object.keys(workspacesByProjectId)[0];
          return {
            activeProjectId,
            projectList: buildProjectList(parsed.projectList ?? [], workspacesByProjectId, activeProjectId),
            workspacesByProjectId,
          };
        }
      }

      if (parsed.project) {
        return migrateCurrentShape(parsed);
      }
    }
  } catch {
    // Fall through to legacy or fresh defaults.
  }

  try {
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      return migrateLegacyShape(JSON.parse(legacy));
    }
  } catch {
    // Fall through to fresh defaults.
  }

  const initialProject = DEFAULT_PROJECT;
  const workspacesByProjectId = {
    [initialProject.id]: createWorkspace(initialProject),
  };
  return {
    activeProjectId: initialProject.id,
    projectList: [seedEntry(initialProject)],
    workspacesByProjectId,
  };
}

function mergeServerState(prev: ProjectState, serverState: WorkspaceStateApi): ProjectState {
  const nextWorkspaces: Record<string, ProjectWorkspace> = {};

  for (const [projectId, serverWorkspace] of Object.entries(serverState.workspacesByProjectId)) {
    const localWorkspace = prev.workspacesByProjectId[projectId];
    nextWorkspaces[projectId] = normalizeWorkspace(
      {
        project: serverWorkspace.project,
        thoughtStreams: serverWorkspace.thoughtStreams,
        activeThoughtStreamId: serverWorkspace.activeThoughtStreamId,
        claims: serverWorkspace.claims,
        artifacts: serverWorkspace.artifacts,
        activeArtifactId: serverWorkspace.activeArtifactId,
        webSearchSessions: serverWorkspace.webSearchSessions,
        jobs: serverWorkspace.jobs.map((job) => ({
          id: job.id,
          kind: job.kind,
          status: normalizeJobStatus(job.status),
          createdAt: job.createdAt,
          updatedAt: job.updatedAt,
          itemId: job.itemId ?? undefined,
          sourceRevisionId: job.sourceRevisionId ?? undefined,
          detail: job.detail,
        })),
      },
      serverWorkspace.project,
    );
  }

  for (const [projectId, localWorkspace] of Object.entries(prev.workspacesByProjectId)) {
    if (nextWorkspaces[projectId]) continue;
    nextWorkspaces[projectId] = localWorkspace;
  }

  const activeProjectId = nextWorkspaces[serverState.activeProjectId]
    ? serverState.activeProjectId
    : Object.keys(nextWorkspaces)[0];

  return {
    activeProjectId,
    projectList: buildProjectList(serverState.projectList, nextWorkspaces, activeProjectId),
    workspacesByProjectId: nextWorkspaces,
  };
}

function toServerWorkspaceState(state: ProjectState): WorkspaceStateApi {
  const projectList = buildProjectList(state.projectList, state.workspacesByProjectId, state.activeProjectId);

  return {
    activeProjectId: state.activeProjectId,
    projectList,
    workspacesByProjectId: Object.fromEntries(
      Object.entries(state.workspacesByProjectId).map(([projectId, workspace]) => [
        projectId,
        {
          project: workspace.project,
          thoughtStreams: workspace.thoughtStreams,
          activeThoughtStreamId: workspace.activeThoughtStreamId,
          claims: workspace.claims,
          artifacts: workspace.artifacts,
          activeArtifactId: workspace.activeArtifactId,
          webSearchSessions: workspace.webSearchSessions,
          jobs: workspace.jobs,
        },
      ]),
    ),
  };
}

export function useProject() {
  const [state, setState] = useState<ProjectState>(loadState);
  const serverHydratedRef = useRef(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    let cancelled = false;

    async function hydrateFromServer() {
      try {
        const serverState = await apiGetWorkspaceState();
        if (cancelled) return;
        setState((prev) => mergeServerState(prev, serverState));
      } catch (error) {
        console.error('Workspace state load failed', error);
      } finally {
        if (!cancelled) {
          serverHydratedRef.current = true;
        }
      }
    }

    void hydrateFromServer();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!serverHydratedRef.current) return;

    const handle = window.setTimeout(() => {
      void apiPutWorkspaceState(toServerWorkspaceState(state)).catch((error) => {
        console.error('Workspace state save failed', error);
      });
    }, 150);

    return () => window.clearTimeout(handle);
  }, [state]);

  function withActiveWorkspace(
    updater: (workspace: ProjectWorkspace) => ProjectWorkspace,
  ) {
    setState((prev) => {
      const currentWorkspace = prev.workspacesByProjectId[prev.activeProjectId];
      if (!currentWorkspace) return prev;

      const nextWorkspace = updater(currentWorkspace);
      return {
        ...prev,
        workspacesByProjectId: {
          ...prev.workspacesByProjectId,
          [prev.activeProjectId]: nextWorkspace,
        },
        projectList: prev.projectList.map((entry) =>
          entry.id === prev.activeProjectId
            ? {
                ...entry,
                title: nextWorkspace.project.title,
                status: nextWorkspace.project.status,
                summary: nextWorkspace.project.summary,
                updatedAt: new Date().toISOString(),
              }
            : entry,
        ),
      };
    });
  }

  const activeWorkspace = state.workspacesByProjectId[state.activeProjectId] ?? createWorkspace(DEFAULT_PROJECT);

  function activeStream(): ThoughtStream | null {
    return activeWorkspace.thoughtStreams.find((stream) => stream.id === activeWorkspace.activeThoughtStreamId) ?? null;
  }

  // ---------------------------------------------------------------------------
  // Item mutations
  // ---------------------------------------------------------------------------

  function addItem(item: ProjectItem) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      project: { ...workspace.project, items: [...workspace.project.items, item] },
    }));
  }

  function addFileItem(
    filename: string,
    content: string,
    opts?: { mimeType?: string; fileName?: string; byteSize?: number; createdAt?: string },
  ): ProjectItem {
    const item: ProjectItem = {
      id: uid('item'),
      title: filename,
      type: 'file' as ItemType,
      priority: 'normal' as Priority,
      provenance: `Uploaded: ${filename}`,
      included: true,
      description: content.slice(0, 180) + (content.length > 180 ? '…' : ''),
      content,
      mimeType: opts?.mimeType,
      fileName: opts?.fileName,
      byteSize: opts?.byteSize,
      createdAt: opts?.createdAt ?? new Date().toISOString(),
    };
    addItem(item);
    return item;
  }

  function addClipboardItem(title: string, content: string) {
    const item: ProjectItem = {
      id: uid('item'),
      title: title || 'Pasted text',
      type: 'clipboard' as ItemType,
      priority: 'normal' as Priority,
      provenance: 'Pasted from clipboard',
      included: true,
      description: content.slice(0, 180) + (content.length > 180 ? '…' : ''),
      content,
      byteSize: new TextEncoder().encode(content).length,
      createdAt: new Date().toISOString(),
    };
    addItem(item);
    return item.id;
  }

  function setItemIncluded(id: string, included: boolean) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      project: {
        ...workspace.project,
        items: workspace.project.items.map((item) => (item.id === id ? { ...item, included } : item)),
      },
    }));
  }

  function setItemPriority(id: string, priority: Priority) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      project: {
        ...workspace.project,
        items: workspace.project.items.map((item) => (item.id === id ? { ...item, priority } : item)),
      },
    }));
  }

  function removeItem(id: string) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      project: {
        ...workspace.project,
        items: workspace.project.items.filter((item) => item.id !== id),
      },
    }));
  }

  function updateItemDerivedForms(
    itemId: string,
    abstract: string | undefined,
    chunks: ContextChunk[] | undefined,
    vectorStatus: VectorStatus,
  ) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      project: {
        ...workspace.project,
        items: workspace.project.items.map((item) =>
          item.id === itemId
            ? {
                ...item,
                abstract: abstract ?? item.abstract,
                chunks: chunks ?? item.chunks,
                chunkCount: (chunks ?? item.chunks)?.length,
                vectorStatus,
                lastDerivedAt: new Date().toISOString(),
              }
            : item,
        ),
      },
    }));
  }

  function createJob(kind: string, itemId?: string, detail = ''): string {
    const id = uid('job');
    const now = new Date().toISOString();
    const nextJob: JobRecord = {
      id,
      kind,
      status: 'running',
      createdAt: now,
      updatedAt: now,
      itemId,
      detail,
    };

    withActiveWorkspace((workspace) => ({
      ...workspace,
      jobs: [nextJob, ...workspace.jobs].slice(0, 50),
    }));

    return id;
  }

  function updateJob(jobId: string, status: JobStatus, detail?: string) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      jobs: workspace.jobs.map((job) =>
        job.id === jobId
          ? {
              ...job,
              status,
              detail: detail ?? job.detail,
              updatedAt: new Date().toISOString(),
            }
          : job,
      ),
    }));
  }

  // ---------------------------------------------------------------------------
  // Thought Stream mutations (T01 / T02)
  // ---------------------------------------------------------------------------

  function addChatTurn(turn: ThoughtTurn) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      thoughtStreams: workspace.thoughtStreams.map((stream) =>
        stream.id === workspace.activeThoughtStreamId
          ? { ...stream, turns: [...stream.turns, turn], updatedAt: new Date().toISOString() }
          : stream,
      ),
    }));
  }

  function clearChatHistory() {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      thoughtStreams: workspace.thoughtStreams.map((stream) =>
        stream.id === workspace.activeThoughtStreamId
          ? { ...stream, turns: [], rollingSummary: '', updatedAt: new Date().toISOString() }
          : stream,
      ),
    }));
  }

  function newThoughtStream() {
    withActiveWorkspace((workspace) => {
      const stream = makeStream(`Conversation ${workspace.thoughtStreams.length + 1}`);
      return {
        ...workspace,
        thoughtStreams: [...workspace.thoughtStreams, stream],
        activeThoughtStreamId: stream.id,
      };
    });
  }

  function setActiveThoughtStreamId(id: string) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      activeThoughtStreamId: id,
    }));
  }

  function updateRollingSummary(streamId: string, summary: string) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      thoughtStreams: workspace.thoughtStreams.map((stream) =>
        stream.id === streamId
          ? { ...stream, rollingSummary: summary, updatedAt: new Date().toISOString() }
          : stream,
      ),
    }));
  }

  // ---------------------------------------------------------------------------
  // Fragment pinning (T10)
  // ---------------------------------------------------------------------------

  function pinFragment(fragment: Fragment) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      thoughtStreams: workspace.thoughtStreams.map((stream) =>
        stream.id === workspace.activeThoughtStreamId
          ? { ...stream, pinnedFragments: [...stream.pinnedFragments, fragment] }
          : stream,
      ),
    }));
  }

  function unpinFragment(fragmentId: string) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      thoughtStreams: workspace.thoughtStreams.map((stream) =>
        stream.id === workspace.activeThoughtStreamId
          ? { ...stream, pinnedFragments: stream.pinnedFragments.filter((fragment) => fragment.id !== fragmentId) }
          : stream,
      ),
    }));
  }

  function addUnresolvedQuestion(question: string) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      thoughtStreams: workspace.thoughtStreams.map((stream) =>
        stream.id === workspace.activeThoughtStreamId
          ? { ...stream, unresolvedQuestions: [...stream.unresolvedQuestions, question] }
          : stream,
      ),
    }));
  }

  function removeUnresolvedQuestion(index: number) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      thoughtStreams: workspace.thoughtStreams.map((stream) =>
        stream.id === workspace.activeThoughtStreamId
          ? {
              ...stream,
              unresolvedQuestions: stream.unresolvedQuestions.filter((_, entryIndex) => entryIndex !== index),
            }
          : stream,
      ),
    }));
  }

  // ---------------------------------------------------------------------------
  // Web search sessions (T11)
  // ---------------------------------------------------------------------------

  function addWebSearchSession(session: WebSearchSession) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      webSearchSessions: [session, ...workspace.webSearchSessions].slice(0, 10),
    }));
  }

  function updateWebSearchSession(session: WebSearchSession) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      webSearchSessions: workspace.webSearchSessions.map((entry) =>
        entry.id === session.id ? session : entry,
      ),
    }));
  }

  // ---------------------------------------------------------------------------
  // Claim mutations
  // ---------------------------------------------------------------------------

  function setClaims(claims: Claim[]) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      claims,
    }));
  }

  function setClaimReview(id: string, reviewState: ClaimReviewState) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      claims: workspace.claims.map((claim) =>
        claim.id === id ? { ...claim, reviewState } : claim,
      ),
    }));
  }

  // ---------------------------------------------------------------------------
  // Artifact mutations
  // ---------------------------------------------------------------------------

  function addArtifact(artifact: Artifact) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      artifacts: [...workspace.artifacts, artifact],
      activeArtifactId: artifact.id,
    }));
  }

  function updateArtifact(artifact: Artifact) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      artifacts: workspace.artifacts.map((entry) =>
        entry.id === artifact.id ? artifact : entry,
      ),
    }));
  }

  function setActiveArtifactId(id: string | null) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      activeArtifactId: id,
    }));
  }

  // ---------------------------------------------------------------------------
  // Project meta
  // ---------------------------------------------------------------------------

  function setProjectTitle(title: string) {
    withActiveWorkspace((workspace) => ({
      ...workspace,
      project: { ...workspace.project, title },
    }));
  }

  function resetProject() {
    withActiveWorkspace((workspace) => createWorkspace({
      ...DEFAULT_PROJECT,
      id: workspace.project.id,
      title: workspace.project.title,
    }));
  }

  function createProjectEntry(title: string) {
    const projectId = uid('project');
    const project = createProject(projectId, title || 'Untitled Project');
    const workspace = createWorkspace(project);
    const now = new Date().toISOString();

    setState((prev) => ({
      activeProjectId: projectId,
      projectList: [...prev.projectList, seedEntry(project, now)],
      workspacesByProjectId: {
        ...prev.workspacesByProjectId,
        [projectId]: workspace,
      },
    }));
  }

  function deleteProject(id: string) {
    setState((prev) => {
      const nextProjectList = prev.projectList.filter((entry) => entry.id !== id);
      const nextWorkspaces = { ...prev.workspacesByProjectId };
      delete nextWorkspaces[id];

      if (Object.keys(nextWorkspaces).length === 0) {
        const fallbackProjectId = uid('project');
        const fallbackProject = createProject(fallbackProjectId, 'Untitled Project');
        return {
          activeProjectId: fallbackProjectId,
          projectList: [seedEntry(fallbackProject)],
          workspacesByProjectId: {
            [fallbackProjectId]: createWorkspace(fallbackProject),
          },
        };
      }

      const activeProjectId = prev.activeProjectId === id
        ? nextProjectList[0]?.id ?? Object.keys(nextWorkspaces)[0]
        : prev.activeProjectId;

      return {
        activeProjectId,
        projectList: buildProjectList(nextProjectList, nextWorkspaces, activeProjectId),
        workspacesByProjectId: nextWorkspaces,
      };
    });
  }

  function switchProject(id: string) {
    setState((prev) => {
      if (!prev.workspacesByProjectId[id]) return prev;
      const now = new Date().toISOString();
      return {
        ...prev,
        activeProjectId: id,
        projectList: prev.projectList.map((entry) =>
          entry.id === id ? { ...entry, lastOpenedAt: now } : entry,
        ),
      };
    });
  }

  function mergeWorkspaceState(serverState: WorkspaceStateApi) {
    setState((prev) => mergeServerState(prev, serverState));
  }

  // ---------------------------------------------------------------------------
  // Derived views
  // ---------------------------------------------------------------------------

  const currentStream = activeStream();
  const chatHistory = currentStream?.turns ?? [];

  const includedItems = activeWorkspace.project.items.filter((item) => item.included);
  const includedItemTexts = includedItems.map(
    (item) => `${item.title}\n\n${item.content ?? item.description}`,
  );
  const includedItemTitles = includedItems.map((item) => item.title);
  const acceptedClaims = activeWorkspace.claims.filter((claim) => claim.reviewState === 'accepted');
  const activeArtifact = activeWorkspace.artifacts.find((artifact) => artifact.id === activeWorkspace.activeArtifactId) ?? null;
  const jobs = activeWorkspace.jobs;

  const projectList = state.projectList.map((entry) => {
    const workspace = state.workspacesByProjectId[entry.id];
    if (!workspace) return entry;
    return {
      ...entry,
      title: workspace.project.title,
      status: workspace.project.status,
      summary: workspace.project.summary,
      updatedAt: entry.updatedAt ?? entry.createdAt,
      lastOpenedAt: entry.lastOpenedAt ?? entry.createdAt,
      itemCount: workspace.project.items.length,
      claimCount: workspace.claims.length,
      artifactCount: workspace.artifacts.length,
      chatCount: workspace.thoughtStreams.length,
    };
  });

  const projectSnapshots = Object.values(state.workspacesByProjectId).map((workspace) => ({
    id: workspace.project.id,
    title: workspace.project.title,
    status: workspace.project.status,
    summary: workspace.project.summary,
    items: workspace.project.items,
    claimCount: workspace.claims.length,
    artifactCount: workspace.artifacts.length,
    chatCount: workspace.thoughtStreams.length,
  }));

  return {
    project: activeWorkspace.project,
    thoughtStreams: activeWorkspace.thoughtStreams,
    activeThoughtStreamId: activeWorkspace.activeThoughtStreamId,
    activeStream: currentStream,
    chatHistory,
    claims: activeWorkspace.claims,
    artifacts: activeWorkspace.artifacts,
    activeArtifactId: activeWorkspace.activeArtifactId,
    activeArtifact,
    webSearchSessions: activeWorkspace.webSearchSessions,
    jobs,
    includedItems,
    includedItemTexts,
    includedItemTitles,
    acceptedClaims,
    projectList,
    projectSnapshots,
    addFileItem,
    addClipboardItem,
    setItemIncluded,
    setItemPriority,
    removeItem,
    updateItemDerivedForms,
    createJob,
    updateJob,
    addChatTurn,
    clearChatHistory,
    newThoughtStream,
    setActiveThoughtStreamId,
    updateRollingSummary,
    pinFragment,
    unpinFragment,
    addUnresolvedQuestion,
    removeUnresolvedQuestion,
    addWebSearchSession,
    updateWebSearchSession,
    setClaims,
    setClaimReview,
    addArtifact,
    updateArtifact,
    setActiveArtifactId,
    setProjectTitle,
    resetProject,
    createProject: createProjectEntry,
    deleteProject,
    switchProject,
    mergeWorkspaceState,
  };
}
