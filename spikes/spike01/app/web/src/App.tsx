import { useState, useEffect, useRef } from 'react';
import { useProject } from './useProject';
import { LLMConfigBar } from './components/LLMConfigBar';
import { ChatPanel } from './components/ChatPanel';
import { ArtifactsPanel } from './components/ArtifactsPanel';
import { WebSearchPanel } from './components/WebSearchPanel';
import type { ArtifactType, LLMConfig, ProjectItem, ThoughtTurn } from './types';
import {
  apiSendChat,
  apiResolveContext,
  apiSummarizeStream,
  apiExtractWorkspaceClaims,
  apiGenerateWorkspaceArtifact,
  apiIngestFile,
  apiProcessWorkspaceItem,
  apiReviseWorkspaceArtifact,
  apiSearchWeb,
  apiFetchWebResults,
  apiAttachWebResults,
} from './api';

const ROLLING_SUMMARY_INTERVAL = 5;
type WorkspaceObjectType = 'chat' | 'source' | 'live' | 'finding' | 'draft' | 'linked' | 'job';
type MainPaneMode = 'chat' | 'draft';
type ViewMode = 'list' | 'cards-small' | 'cards-large';
type FocusTarget =
  | { kind: 'item'; id: string; label: string }
  | { kind: 'claim'; id: string; label: string }
  | { kind: 'chat'; id: string; label: string }
  | { kind: 'draft'; id: string; label: string }
  | { kind: 'linked'; id: string; label: string }
  | { kind: 'live'; id: string; label: string }
  | { kind: 'job'; id: string; label: string };

type WorkspaceObjectRow = {
  id: string;
  type: WorkspaceObjectType;
  title: string;
  summary: string;
  metaPrimary: string;
  metaSecondary?: string;
  searchText: string;
  isActive?: boolean;
  isActiveInChat?: boolean;
  onOpen?: () => void;
  extraActions?: Array<{ label: string; onAction: () => void; tone?: 'default' | 'danger' }>;
};

const OBJECT_TYPE_OPTIONS: Array<{ value: WorkspaceObjectType | 'all'; label: string }> = [
  { value: 'all', label: 'All types' },
  { value: 'chat', label: 'Chats' },
  { value: 'source', label: 'Sources' },
  { value: 'finding', label: 'Findings' },
  { value: 'draft', label: 'Drafts' },
  { value: 'linked', label: 'Linked' },
  { value: 'job', label: 'Jobs' },
  { value: 'live', label: 'Live' },
];

const OBJECT_TYPE_PRESETS: Array<{ value: WorkspaceObjectType | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'chat', label: 'Chats' },
  { value: 'source', label: 'Sources' },
  { value: 'finding', label: 'Findings' },
  { value: 'draft', label: 'Drafts' },
  { value: 'linked', label: 'Linked' },
  { value: 'job', label: 'Jobs' },
];

function getStreamDisplayLabel(label: string, index: number) {
  if (/^Stream\s+\d+$/i.test(label) || label === 'Migrated from Spike01') {
    return `Conversation ${index + 1}`;
  }
  return label;
}

function ProjectPickerIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="viewIconSvg">
      <path fill="currentColor" d="M12 3.5 4 7.5v9l8 4 8-4v-9l-8-4Zm0 2.2 5.2 2.6L12 10.9 6.8 8.3 12 5.7Zm-6 4.2 5 2.5v5.5l-5-2.5V9.9Zm7 8V12.4l5-2.5v5.5l-5 2.5Z" />
    </svg>
  );
}

function formatBytes(byteSize?: number) {
  if (!byteSize || Number.isNaN(byteSize)) return 'n/a';
  if (byteSize < 1024) return `${byteSize} B`;
  if (byteSize < 1024 * 1024) return `${Math.round(byteSize / 1024)} KB`;
  return `${(byteSize / (1024 * 1024)).toFixed(1)} MB`;
}

function compareValues(left: string | number, right: string | number) {
  if (typeof left === 'number' && typeof right === 'number') return left - right;
  return String(left).localeCompare(String(right));
}

function uid() {
  return `turn-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function shouldAutoSearchLive(message: string) {
  const normalized = message.toLowerCase();
  return /\b(weather|forecast|temperature|rain|snow|wind|wetter|vorhersage|temperatur|regen|schnee)\b/i.test(normalized)
    || /\b(current|latest|today|now|aktuell|heute|gerade)\b/i.test(normalized);
}

function readSharedProjectId() {
  const hash = window.location.hash;
  const match = hash.match(/project=([^&]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

function ProjectsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="railIconSvg">
      <rect x="4" y="5" width="7" height="7" rx="1.5" fill="currentColor" />
      <rect x="13" y="5" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.7" />
      <rect x="4" y="14" width="7" height="7" rx="1.5" fill="currentColor" opacity="0.7" />
      <rect x="13" y="14" width="7" height="7" rx="1.5" fill="currentColor" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="railIconSvg">
      <path
        fill="currentColor"
        d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.2 7.2 0 0 0-1.63-.94l-.36-2.54a.5.5 0 0 0-.5-.42h-3.84a.5.5 0 0 0-.5.42l-.36 2.54c-.58.23-1.13.54-1.63.94l-2.39-.96a.5.5 0 0 0-.6.22L2.7 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94L2.82 14.52a.5.5 0 0 0-.12.64l1.92 3.32a.5.5 0 0 0 .6.22l2.39-.96c.5.4 1.05.71 1.63.94l.36 2.54a.5.5 0 0 0 .5.42h3.84a.5.5 0 0 0 .5-.42l.36-2.54c.58-.23 1.13-.54 1.63-.94l2.39.96a.5.5 0 0 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58ZM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7Z"
      />
    </svg>
  );
}

function ListViewIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="viewIconSvg">
      <path fill="currentColor" d="M5 6.5A1.5 1.5 0 1 1 5 9.5a1.5 1.5 0 0 1 0-3Zm4 1a1 1 0 0 1 1-1h9a1 1 0 1 1 0 2h-9a1 1 0 0 1-1-1Zm-4 6A1.5 1.5 0 1 1 5 16.5a1.5 1.5 0 0 1 0-3Zm4 1a1 1 0 0 1 1-1h9a1 1 0 1 1 0 2h-9a1 1 0 0 1-1-1Zm-4 6A1.5 1.5 0 1 1 5 23.5a1.5 1.5 0 0 1 0-3Zm4 1a1 1 0 0 1 1-1h9a1 1 0 1 1 0 2h-9a1 1 0 0 1-1-1Z" transform="translate(0 -3)" />
    </svg>
  );
}

function GridSmallIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="viewIconSvg">
      <rect x="4" y="4" width="7" height="7" rx="1.4" fill="currentColor" />
      <rect x="13" y="4" width="7" height="7" rx="1.4" fill="currentColor" />
      <rect x="4" y="13" width="7" height="7" rx="1.4" fill="currentColor" />
      <rect x="13" y="13" width="7" height="7" rx="1.4" fill="currentColor" />
    </svg>
  );
}

function GridLargeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="viewIconSvg">
      <rect x="4" y="5" width="16" height="5.5" rx="1.5" fill="currentColor" />
      <rect x="4" y="13.5" width="16" height="5.5" rx="1.5" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

function formatRelativeTime(timestamp?: string) {
  if (!timestamp) return null;
  const deltaMs = Date.now() - new Date(timestamp).getTime();
  const deltaMinutes = Math.max(1, Math.round(deltaMs / 60000));
  if (deltaMinutes < 60) return `${deltaMinutes}m ago`;
  const deltaHours = Math.round(deltaMinutes / 60);
  if (deltaHours < 24) return `${deltaHours}h ago`;
  const deltaDays = Math.round(deltaHours / 24);
  return `${deltaDays}d ago`;
}

function getProjectActivityTimestamp(updatedAt?: string, lastOpenedAt?: string) {
  return Math.max(
    updatedAt ? new Date(updatedAt).getTime() : 0,
    lastOpenedAt ? new Date(lastOpenedAt).getTime() : 0,
  );
}

export function App() {
  const sourcePickerRef = useRef<HTMLInputElement>(null);
  const [llmConfig, setLlmConfig] = useState<LLMConfig>({
    provider: 'openai',
    model: 'gpt-4o-mini',
    apiKey: '',
    baseUrl: '',
  });
  const [configStatus, setConfigStatus] = useState<'unsaved' | 'saved' | 'error'>('unsaved');
  const [chatSending, setChatSending] = useState(false);
  const [projectOpen, setProjectOpen] = useState(false);
  const [objectFilterText, setObjectFilterText] = useState('');
  const [objectTypeFilter, setObjectTypeFilter] = useState<WorkspaceObjectType | 'all'>('all');
  const [objectActiveOnly, setObjectActiveOnly] = useState(false);
  const [objectPanelViewMode, setObjectPanelViewMode] = useState<ViewMode>('list');
  const [objectAddMenuOpen, setObjectAddMenuOpen] = useState(false);
  const [mainPaneMode, setMainPaneMode] = useState<MainPaneMode>('chat');
  const [focusTarget, setFocusTarget] = useState<FocusTarget | null>(null);
  const [linkedProjectIds, setLinkedProjectIds] = useState<string[]>([]);
  const [projectFilter, setProjectFilter] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [newProjectTitle, setNewProjectTitle] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [sourceUploadPending, setSourceUploadPending] = useState(false);
  const [sourceUploadError, setSourceUploadError] = useState<string | null>(null);
  const [findingsExtracting, setFindingsExtracting] = useState(false);
  const [findingsError, setFindingsError] = useState<string | null>(null);
  const [linkedPickerOpen, setLinkedPickerOpen] = useState(false);
  const [liveConnectionOpen, setLiveConnectionOpen] = useState(false);
  const [activeLiveConnector, setActiveLiveConnector] = useState<'searxng' | null>('searxng');
  const [liveSearchFocusSignal, setLiveSearchFocusSignal] = useState(0);
  const [draftTypeMenuOpen, setDraftTypeMenuOpen] = useState(false);
  const [draftTypePreference, setDraftTypePreference] = useState<ArtifactType>('concept-note');
  const [projectPickerOpen, setProjectPickerOpen] = useState(false);
  const [contentPickerOpen, setContentPickerOpen] = useState(false);
  const [objectMenuId, setObjectMenuId] = useState<string | null>(null);
  const p = useProject();

  const focusedItem = focusTarget?.kind === 'item'
    ? p.project.items.find((item) => item.id === focusTarget.id) ?? null
    : null;
  const focusedClaim = focusTarget?.kind === 'claim'
    ? p.claims.find((claim) => claim.id === focusTarget.id) ?? null
    : null;
  const focusedChat = focusTarget?.kind === 'chat'
    ? p.thoughtStreams.find((stream) => stream.id === focusTarget.id) ?? null
    : null;
  const focusedDraft = focusTarget?.kind === 'draft'
    ? p.artifacts.find((artifact) => artifact.id === focusTarget.id) ?? null
    : null;
  const focusedLiveEntry = focusTarget?.kind === 'live'
    ? p.webSearchSessions
        .flatMap((session) => session.results.map((result) => ({ session, result })))
        .find((entry) => entry.result.id === focusTarget.id) ?? null
    : null;
  const focusedJob = focusTarget?.kind === 'job'
    ? p.jobs.find((job) => job.id === focusTarget.id) ?? null
    : null;
  const activeStreamLabel = p.activeStream
    ? getStreamDisplayLabel(p.activeStream.label, p.thoughtStreams.findIndex((stream) => stream.id === p.activeStream?.id))
    : 'Conversation';
  const activeArtifactLabel = p.activeArtifact?.title ?? 'Draft output';
  const linkableProjects = p.projectSnapshots.filter((project) => project.id !== p.project.id);
  const linkedProjects = linkableProjects.filter((project) => linkedProjectIds.includes(project.id));
  const focusedLinkedProject = focusTarget?.kind === 'linked'
    ? linkedProjects.find((project) => project.id === focusTarget.id) ?? null
    : null;
  const attachedLiveSourceCount = p.webSearchSessions.reduce(
    (count, session) => count + session.results.filter((result) => Boolean(result.attachedAt)).length,
    0,
  );
  const availableLinkedProjects = linkableProjects.filter((project) => !linkedProjectIds.includes(project.id));
  const claimCountsByItemId = p.claims.reduce<Record<string, number>>((acc, claim) => {
    for (const evidence of claim.evidence) {
      if (!evidence.itemId) continue;
      acc[evidence.itemId] = (acc[evidence.itemId] ?? 0) + 1;
    }
    return acc;
  }, {});
  const attachedLiveTexts = p.webSearchSessions.flatMap((session) =>
    session.results
      .filter((result) => Boolean(result.attachedAt))
      .map((result) => `LIVE RESULT [${session.query}]\n\n${result.title}\n\n${result.fetchedContent ?? result.snippet}`),
  );
  const attachedLiveLabels = p.webSearchSessions.flatMap((session) =>
    session.results
      .filter((result) => Boolean(result.attachedAt))
      .map((result) => `Live: ${result.title}`),
  );

  function flatContextTexts(): string[] {
    const focusedClaimText = focusedClaim ? [`FOCUSED FINDING\n\n${focusedClaim.text}`] : [];
    const focusedItemText = focusedItem
      ? [`FOCUSED SOURCE\n\n${focusedItem.title}\n\n${focusedItem.content ?? focusedItem.description}`]
      : [];
    const focusedChatText = focusedChat
      ? [
          `FOCUSED CHAT\n\n${focusedChat.turns
            .slice(-6)
            .map((turn) => `${turn.role === 'user' ? 'User' : 'Assistant'}: ${turn.content}`)
            .join('\n\n')}`,
        ]
      : [];
    const focusedDraftText = focusedDraft
      ? [
          `FOCUSED DRAFT\n\n${focusedDraft.title}\n\n${focusedDraft.sections
            .map((section) => `${section.heading}\n${section.body}`)
            .join('\n\n')}`,
        ]
      : [];
    const linkedProjectTexts = linkedProjects.flatMap((project) =>
      project.items
        .filter((item) => item.included)
        .map((item) => `LINKED PROJECT [${project.title}]\n\n${item.title}\n\n${item.content ?? item.description}`),
    );

    if (p.acceptedClaims.length > 0) {
      return [
        ...focusedItemText,
        ...focusedClaimText,
        ...focusedChatText,
        ...focusedDraftText,
        ...p.includedItemTexts,
        ...p.acceptedClaims.map((c) => `CLAIM [${c.type}]: ${c.text}`),
        ...attachedLiveTexts,
        ...linkedProjectTexts,
      ];
    }
    return [...focusedItemText, ...focusedClaimText, ...focusedChatText, ...focusedDraftText, ...p.includedItemTexts, ...attachedLiveTexts, ...linkedProjectTexts];
  }

  function flatGroundingLabels(): string[] {
    const focusedLabels = focusTarget ? [`Focused: ${focusTarget.label}`] : [];
    const linkedLabels = linkedProjects.map((project) => `Linked project: ${project.title}`);
    if (p.acceptedClaims.length > 0) {
      return [
        ...focusedLabels,
        ...p.includedItems.map((i) => i.title),
        ...p.acceptedClaims.map((c) => `[claim] ${c.text.slice(0, 40)}`),
        ...attachedLiveLabels,
        ...linkedLabels,
      ];
    }
    return [...focusedLabels, ...p.includedItems.map((i) => i.title), ...attachedLiveLabels, ...linkedLabels];
  }

  function supplementalContextTexts(): string[] {
    const focusedClaimText = focusedClaim ? [`FOCUSED FINDING\n\n${focusedClaim.text}`] : [];
    const focusedItemText = focusedItem
      ? [`FOCUSED SOURCE\n\n${focusedItem.title}\n\n${focusedItem.content ?? focusedItem.description}`]
      : [];
    const focusedChatText = focusedChat
      ? [
          `FOCUSED CHAT\n\n${focusedChat.turns
            .slice(-6)
            .map((turn) => `${turn.role === 'user' ? 'User' : 'Assistant'}: ${turn.content}`)
            .join('\n\n')}`,
        ]
      : [];
    const focusedDraftText = focusedDraft
      ? [
          `FOCUSED DRAFT\n\n${focusedDraft.title}\n\n${focusedDraft.sections
            .map((section) => `${section.heading}\n${section.body}`)
            .join('\n\n')}`,
        ]
      : [];
    const linkedProjectTexts = linkedProjects.flatMap((project) =>
      project.items
        .filter((item) => item.included)
        .map((item) => `LINKED PROJECT [${project.title}]\n\n${item.title}\n\n${item.content ?? item.description}`),
    );

    return [
      ...focusedItemText,
      ...focusedClaimText,
      ...focusedChatText,
      ...focusedDraftText,
      ...p.acceptedClaims.map((claim) => `CLAIM [${claim.type}]: ${claim.text}`),
      ...attachedLiveTexts,
      ...linkedProjectTexts,
    ];
  }

  function supplementalGroundingLabels(): string[] {
    const focusedLabels = focusTarget ? [`Focused: ${focusTarget.label}`] : [];
    const linkedLabels = linkedProjects.map((project) => `Linked project: ${project.title}`);
    return [
      ...focusedLabels,
      ...p.acceptedClaims.map((claim) => `[claim] ${claim.text.slice(0, 40)}`),
      ...attachedLiveLabels,
      ...linkedLabels,
    ];
  }

  async function maybeAttachAutomaticLiveSearch(message: string): Promise<{ contextItems: string[]; contextLabels: string[] }> {
    if (!shouldAutoSearchLive(message.trim())) return { contextItems: [], contextLabels: [] };

    try {
      const session = await apiSearchWeb(message.trim(), 5);
      const topResults = session.results.slice(0, 2);
      if (topResults.length === 0) {
        p.addWebSearchSession(session);
        return { contextItems: [], contextLabels: [] };
      }

      const fetchIds = topResults.filter((result) => !result.fetchedContent).map((result) => result.id);
      let mergedResults = session.results;

      if (fetchIds.length > 0) {
        const fetchResponse = await apiFetchWebResults(session.id, fetchIds);
        const fetchedById = new Map(fetchResponse.fetched.map((result) => [result.id, result]));
        mergedResults = session.results.map((result) => fetchedById.get(result.id) ?? result);
      }

      const resolvedTopResults = topResults
        .map((result) => mergedResults.find((entry) => entry.id === result.id) ?? result)
        .filter((result) => Boolean((result.fetchedContent ?? result.snippet).trim()));

      if (resolvedTopResults.length === 0) {
        p.addWebSearchSession({ ...session, results: mergedResults });
        return { contextItems: [], contextLabels: [] };
      }

      await apiAttachWebResults(session.id, resolvedTopResults.map((result) => result.id));
      const attachedAt = new Date().toISOString();
      const nextSession = {
        ...session,
        attachedResultIds: resolvedTopResults.map((result) => result.id),
        results: mergedResults.map((result) => {
          const attachedResult = resolvedTopResults.find((entry) => entry.id === result.id);
          return attachedResult ? { ...attachedResult, attachedAt } : result;
        }),
      };

      p.addWebSearchSession(nextSession);
      for (const result of resolvedTopResults) {
        p.addClipboardItem(`Web: ${result.title}`, result.fetchedContent ?? result.snippet);
      }

      return {
        contextItems: resolvedTopResults.map(
          (result) => `LIVE RESULT [AUTO SEARCH: ${session.query}]\n\n${result.title}\n\n${result.fetchedContent ?? result.snippet}`,
        ),
        contextLabels: resolvedTopResults.map((result) => `Live: ${result.title}`),
      };
    } catch {
      return { contextItems: [], contextLabels: [] };
    }
  }

  async function handleSendChat(message: string) {
    if (chatSending) return;
    const stream = p.activeStream;
    if (!stream) return;

    const userTurn: ThoughtTurn = {
      id: uid(),
      role: 'user',
      content: message,
      basisItemIds: [],
      timestamp: new Date().toISOString(),
    };
    p.addChatTurn(userTurn);
    setChatSending(true);

    const prevTurns = stream.turns.slice(-10);

    try {
      const autoLiveContext = await maybeAttachAutomaticLiveSearch(message);
      let contextPackageEntries;
      try {
        if (p.includedItems.length > 0) {
          const pkg = await apiResolveContext({
            consumer: 'chat',
            thoughtStreamId: stream.id,
            items: p.includedItems.map((item) => ({
              itemId: item.id,
              title: item.title,
              sourceText: item.content ?? item.description,
              abstract: item.abstract,
              chunks: item.chunks,
            })),
            budgetTokens: 4000,
            queryHint: focusTarget ? `${message}\n\nFOCUS: ${focusTarget.kind} ${focusTarget.label}` : message,
          });
          contextPackageEntries = pkg.entries;
        }
      } catch {
        contextPackageEntries = undefined;
      }

      const contextTexts = [...flatContextTexts(), ...autoLiveContext.contextItems];
      const groundingLabels = [...flatGroundingLabels(), ...autoLiveContext.contextLabels];
      const supplementalTexts = [...supplementalContextTexts(), ...autoLiveContext.contextItems];
      const supplementalLabels = [...supplementalGroundingLabels(), ...autoLiveContext.contextLabels];

      const res = await apiSendChat(
        message,
        contextPackageEntries ? supplementalTexts : contextTexts,
        contextPackageEntries ? supplementalLabels : groundingLabels,
        stream.id,
        prevTurns,
        stream.rollingSummary || undefined,
        contextPackageEntries,
      );

      const assistantTurn: ThoughtTurn = {
        id: uid(),
        role: 'assistant',
        content: res.answer,
        basisItemIds: res.grounding,
        contextPackageId: res.used_context_package_id ?? undefined,
        timestamp: new Date().toISOString(),
      };
      p.addChatTurn(assistantTurn);

      const turnsAfterUser = [...stream.turns, userTurn];
      const turnsAfterAssistant = [...turnsAfterUser, assistantTurn];
      const summaryTurns = turnsAfterAssistant.length % ROLLING_SUMMARY_INTERVAL === 0
        ? turnsAfterAssistant
        : turnsAfterUser.length % ROLLING_SUMMARY_INTERVAL === 0
          ? turnsAfterUser
          : null;
      if (summaryTurns) {
        try {
          const { summary } = await apiSummarizeStream(
            stream.id,
            summaryTurns,
            stream.rollingSummary || null,
          );
          p.updateRollingSummary(stream.id, summary);
        } catch {
          // Rolling summary is best-effort.
        }
      }
    } catch (err) {
      p.addChatTurn({
        id: uid(),
        role: 'assistant',
        content: `[Error: ${err instanceof Error ? err.message : 'Could not reach server'}]`,
        basisItemIds: [],
        timestamp: new Date().toISOString(),
      });
    } finally {
      setChatSending(false);
    }
  }

  function handleFindContradictions() {
    const claimLines = p.acceptedClaims
      .map((c) => `[${c.type}] ${c.text}`)
      .join('\n');
    const prompt =
      `Analyze these accepted claims from the project and identify any contradictions, ` +
      `tensions, or conflicting assumptions. For each conflict, name the claims involved and explain why they conflict:\n\n${claimLines}`;
    void handleSendChat(prompt);
  }

  useEffect(() => {
    if (objectMenuId === null) return;
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Element;
      if (!target.closest('.workspaceObjectMenuWrap')) setObjectMenuId(null);
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [objectMenuId]);

  function handleFileExtracted(
    label: string,
    source: string,
    mimeType: string,
    fileName: string,
    byteSize?: number,
  ) {
    const item = p.addFileItem(label, source, { mimeType, fileName, byteSize });
    setSourceUploadError(null);
    setObjectFilterText('');
    setObjectTypeFilter('source');
    p.updateItemDerivedForms(item.id, undefined, undefined, 'pending');

    void apiProcessWorkspaceItem(p.project.id, item, source)
      .then((serverState) => {
        p.mergeWorkspaceState(serverState);
      })
      .catch(() => {
        p.updateItemDerivedForms(item.id, undefined, undefined, 'error');
      });
  }

  function handleRetryItemProcessing(itemId: string) {
    const item = p.project.items.find((entry) => entry.id === itemId);
    if (!item?.content) return;

    p.updateItemDerivedForms(item.id, undefined, undefined, 'pending');
    void apiProcessWorkspaceItem(p.project.id, item, item.content)
      .then((serverState) => {
        p.mergeWorkspaceState(serverState);
      })
      .catch(() => {
        p.updateItemDerivedForms(item.id, undefined, undefined, 'error');
      });
  }

  function getLatestJobForItem(itemId: string) {
    let latestJob = null as (typeof p.jobs)[number] | null;
    for (const job of p.jobs) {
      if (job.itemId !== itemId) continue;
      if (!latestJob || job.updatedAt > latestJob.updatedAt) {
        latestJob = job;
      }
    }
    return latestJob;
  }

  async function handleProjectFileUpload(file: File) {
    const result = await apiIngestFile(file);
    handleFileExtracted(result.label, result.source, result.mimeType, result.fileName, file.size);
  }

  async function handleSourcePickerChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = event.target.files;
    if (!files) return;

    setSourceUploadPending(true);
    setSourceUploadError(null);
    try {
      for (const file of Array.from(files)) {
        await handleProjectFileUpload(file);
      }
    } catch (error) {
      setSourceUploadError(error instanceof Error ? error.message : 'File upload failed');
    } finally {
      setSourceUploadPending(false);
      event.target.value = '';
    }
  }

  async function handleExtractFindings() {
    if (p.includedItems.length === 0 || findingsExtracting) return;

    setFindingsExtracting(true);
    setFindingsError(null);
    try {
      const serverState = await apiExtractWorkspaceClaims(p.project.id);
      p.mergeWorkspaceState(serverState);
      setObjectTypeFilter('finding');
    } catch (error) {
      setFindingsError(error instanceof Error ? error.message : 'Extraction failed');
    } finally {
      setFindingsExtracting(false);
    }
  }

  async function handleGenerateDraft(artifactType: ArtifactType, chatSummary: string) {
    const serverState = await apiGenerateWorkspaceArtifact(p.project.id, artifactType, chatSummary);
    p.mergeWorkspaceState(serverState);
    const workspace = serverState.workspacesByProjectId[p.project.id];
    const artifact = workspace?.artifacts.find((entry) => entry.id === workspace.activeArtifactId) ?? null;
    if (artifact) {
      setFocusTarget({ kind: 'draft', id: artifact.id, label: artifact.title });
    }
    setMainPaneMode('draft');
    setObjectTypeFilter('draft');
  }

  async function handleReviseDraft(artifactId: string, instruction: string) {
    const serverState = await apiReviseWorkspaceArtifact(p.project.id, artifactId, instruction);
    p.mergeWorkspaceState(serverState);
    const workspace = serverState.workspacesByProjectId[p.project.id];
    const artifact = workspace?.artifacts.find((entry) => entry.id === artifactId) ?? null;
    if (artifact) {
      setFocusTarget({ kind: 'draft', id: artifact.id, label: artifact.title });
    }
    setMainPaneMode('draft');
  }

  function handleFocusItem(itemId: string) {
    const item = p.project.items.find((entry) => entry.id === itemId);
    if (!item) return;
    setFocusTarget({ kind: 'item', id: itemId, label: item.title });
    setMainPaneMode('chat');
  }

  function handleFocusClaim(claimId: string) {
    const claim = p.claims.find((entry) => entry.id === claimId);
    if (!claim) return;
    setFocusTarget({ kind: 'claim', id: claimId, label: claim.text.slice(0, 64) });
    setMainPaneMode('chat');
  }

  function handleOpenChat(streamId: string) {
    p.setActiveThoughtStreamId(streamId);
    const stream = p.thoughtStreams.find((entry) => entry.id === streamId);
    const streamIndex = p.thoughtStreams.findIndex((entry) => entry.id === streamId);
    setFocusTarget({
      kind: 'chat',
      id: streamId,
      label: stream ? getStreamDisplayLabel(stream.label, streamIndex) : 'Conversation',
    });
    setMainPaneMode('chat');
  }

  function handleOpenDraft(artifactId: string) {
    const artifact = p.artifacts.find((entry) => entry.id === artifactId);
    if (!artifact) return;
    p.setActiveArtifactId(artifactId);
    setFocusTarget({ kind: 'draft', id: artifactId, label: artifact.title });
    setMainPaneMode('draft');
  }

  function handleFocusLinkedProject(projectId: string) {
    const project = linkedProjects.find((entry) => entry.id === projectId);
    if (!project) return;
    setFocusTarget({ kind: 'linked', id: projectId, label: project.title });
    setMainPaneMode('chat');
  }

  function handleFocusLiveResult(resultId: string) {
    const entry = p.webSearchSessions
      .flatMap((session) => session.results.map((result) => ({ session, result })))
      .find((candidate) => candidate.result.id === resultId);
    if (!entry) return;
    setFocusTarget({ kind: 'live', id: resultId, label: entry.result.title });
    setMainPaneMode('chat');
  }

  function handleFocusJob(jobId: string) {
    const job = p.jobs.find((entry) => entry.id === jobId);
    if (!job) return;
    setFocusTarget({ kind: 'job', id: jobId, label: job.kind });
    setMainPaneMode('chat');
  }

  function openProjectMainChat() {
    const mainStream = p.thoughtStreams[0];
    if (!mainStream) return;
    handleOpenChat(mainStream.id);
    setProjectPickerOpen(false);
    setContentPickerOpen(false);
  }

  function clearFocus() {
    setFocusTarget(null);
  }

  function switchProject(projectId: string) {
    p.switchProject(projectId);
    window.location.hash = `project=${encodeURIComponent(projectId)}`;
    setProjectOpen(true);
  }

  function openSourcePicker() {
    setObjectTypeFilter('source');
    setSourceUploadError(null);
    sourcePickerRef.current?.click();
  }

  function openLinkPicker() {
    setObjectTypeFilter('linked');
    setLinkedPickerOpen(true);
  }

  function openLiveConnections() {
    setObjectTypeFilter('live');
    setActiveLiveConnector('searxng');
    setLiveSearchFocusSignal((current) => current + 1);
    setLiveConnectionOpen(true);
  }

  function openDraftCreator(type: ArtifactType) {
    setDraftTypePreference(type);
    setDraftTypeMenuOpen(false);
    setContentPickerOpen(false);
    setMainPaneMode('draft');
    setObjectTypeFilter('draft');
  }

  function handleChatPasteCapture(text: string) {
    const normalized = text.trim();
    if (!normalized) return false;
    const shouldIngest = normalized.length >= 180 || normalized.includes('\n');
    if (!shouldIngest) return false;
    const firstLine = normalized.split('\n').find((line) => line.trim().length > 0) ?? 'Pasted text';
    const title = firstLine.trim().slice(0, 56) || 'Pasted text';
    p.addClipboardItem(title, normalized);
    setObjectTypeFilter('source');
    return true;
  }

  function toggleLinkedProject(projectId: string) {
    setLinkedProjectIds((prev) =>
      prev.includes(projectId) ? prev.filter((id) => id !== projectId) : [...prev, projectId],
    );
  }

  useEffect(() => {
    if (openMenuId === null) return;
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Element;
      if (!target.closest('.cardMenuWrap')) setOpenMenuId(null);
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [openMenuId]);

  useEffect(() => {
    if (!projectPickerOpen) return;
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Element;
      if (!target.closest('.breadcrumbPickerWrap')) setProjectPickerOpen(false);
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [projectPickerOpen]);

  useEffect(() => {
    setFocusTarget(null);
    setLinkedProjectIds([]);
    setMainPaneMode('chat');
    setObjectFilterText('');
    setObjectTypeFilter('all');
    setObjectActiveOnly(false);
    setObjectPanelViewMode('list');
    setSourceUploadError(null);
    setFindingsError(null);
    setObjectMenuId(null);
    setOpenMenuId(null);
    setDraftTypeMenuOpen(false);
    setLinkedPickerOpen(false);
    setLiveConnectionOpen(false);
    setActiveLiveConnector('searxng');
    setProjectPickerOpen(false);
    setContentPickerOpen(false);
  }, [p.project.id]);

  useEffect(() => {
    const focusModalOpen = Boolean(focusTarget && focusTarget.kind !== 'chat');
    const anyEscClosableOpen = settingsOpen || linkedPickerOpen || liveConnectionOpen || focusModalOpen || projectPickerOpen || draftTypeMenuOpen || contentPickerOpen;
    if (!anyEscClosableOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setDraftTypeMenuOpen(false);
      setProjectPickerOpen(false);
      setContentPickerOpen(false);
      if (focusModalOpen) {
        clearFocus();
        return;
      }
      if (linkedPickerOpen) {
        setLinkedPickerOpen(false);
        return;
      }
      if (liveConnectionOpen) {
        setLiveConnectionOpen(false);
        return;
      }
      if (settingsOpen) setSettingsOpen(false);
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [settingsOpen, linkedPickerOpen, liveConnectionOpen, focusTarget, projectPickerOpen, draftTypeMenuOpen, contentPickerOpen]);

  useEffect(() => {
    if (!projectPickerOpen && !contentPickerOpen) return;
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Element;
      if (!target.closest('.breadcrumbPickerWrap')) {
        setProjectPickerOpen(false);
        setContentPickerOpen(false);
      }
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [projectPickerOpen, contentPickerOpen]);

  useEffect(() => {
    const sharedProjectId = readSharedProjectId();
    if (!sharedProjectId) return;
    const sharedProjectExists = p.projectList.some((project) => project.id === sharedProjectId);
    if (!sharedProjectExists) return;
    if (sharedProjectId !== p.project.id) {
      p.switchProject(sharedProjectId);
    }
    setProjectOpen(true);
  }, [p.project.id, p.projectList, p]);

  function handleCreateProject() {
    if (newProjectTitle === null) return;
    p.createProject(newProjectTitle.trim() || 'Untitled Project');
    setNewProjectTitle(null);
    setProjectOpen(true);
  }

  function renderFocusModal() {
    if (!focusTarget || focusTarget.kind === 'chat') return null;

    if (focusedItem) {
      const latestJob = getLatestJobForItem(focusedItem.id);
      return (
        <div className="modalOverlay" onClick={clearFocus}>
          <section className="settingsModal focusSourceModal" onClick={(event) => event.stopPropagation()}>
            <div className="settingsModalHeader">
              <div>
                <p className="eyebrow">Focused source</p>
                <h2>{focusedItem.title}</h2>
              </div>
              <button className="btnGhost" onClick={clearFocus}>Close</button>
            </div>
            <div className="focusSourceMetaRow">
              <span className="badge">{focusedItem.type}</span>
              <span className="muted">{focusedItem.mimeType ?? 'text/plain'}</span>
              <span className="muted">{formatBytes(focusedItem.byteSize)}</span>
              {latestJob && <span className="muted">{latestJob.kind} · {latestJob.status}</span>}
            </div>
            <div className="sidePanelSectionActions" style={{ marginBottom: 12 }}>
              {latestJob && <button className="btnGhost btnSm" onClick={() => handleFocusJob(latestJob.id)}>Open latest job</button>}
              {focusedItem.content && <button className="btnGhost btnSm" onClick={() => handleRetryItemProcessing(focusedItem.id)}>Retry processing</button>}
            </div>
            <pre className="focusSourceBody">{focusedItem.content ?? focusedItem.description}</pre>
          </section>
        </div>
      );
    }

    if (focusedClaim) {
      return (
        <div className="modalOverlay" onClick={clearFocus}>
          <section className="settingsModal focusSourceModal" onClick={(event) => event.stopPropagation()}>
            <div className="settingsModalHeader">
              <div>
                <p className="eyebrow">Focused finding</p>
                <h2>{focusedClaim.text}</h2>
              </div>
              <button className="btnGhost" onClick={clearFocus}>Close</button>
            </div>
            <div className="focusSourceMetaRow">
              <span className="badge">{focusedClaim.type}</span>
              <span className="muted">{focusedClaim.reviewState}</span>
              <span className="muted">{focusedClaim.evidence.length} evidence</span>
            </div>
            <div className="focusModalBody">
              {focusedClaim.evidence.length > 0 ? (
                <div className="focusEvidenceList">
                  {focusedClaim.evidence.map((entry, index) => (
                    <blockquote key={`${entry.itemId}-${index}`} className="evidenceQuote">
                      {entry.excerpt}
                    </blockquote>
                  ))}
                </div>
              ) : (
                <p className="focusModalText">No evidence excerpts available.</p>
              )}
            </div>
          </section>
        </div>
      );
    }

    if (focusedDraft) {
      return (
        <div className="modalOverlay" onClick={clearFocus}>
          <section className="settingsModal focusSourceModal" onClick={(event) => event.stopPropagation()}>
            <div className="settingsModalHeader">
              <div>
                <p className="eyebrow">Focused draft</p>
                <h2>{focusedDraft.title}</h2>
              </div>
              <button className="btnGhost" onClick={clearFocus}>Close</button>
            </div>
            <div className="focusSourceMetaRow">
              <span className="badge">{focusedDraft.type}</span>
              <span className="muted">{focusedDraft.sections.length} sections</span>
              <span className="muted">{formatRelativeTime(focusedDraft.createdAt) ?? 'now'}</span>
            </div>
            <div className="focusModalBody focusDraftSections">
              {focusedDraft.sections.length > 0 ? focusedDraft.sections.map((section) => (
                <section key={section.heading} className="focusDraftSection">
                  <h3>{section.heading}</h3>
                  <p className="focusModalText">{section.body}</p>
                </section>
              )) : <p className="focusModalText">Draft ready to open.</p>}
            </div>
          </section>
        </div>
      );
    }

    if (focusedLinkedProject) {
      return (
        <div className="modalOverlay" onClick={clearFocus}>
          <section className="settingsModal focusSourceModal" onClick={(event) => event.stopPropagation()}>
            <div className="settingsModalHeader">
              <div>
                <p className="eyebrow">Focused linked project</p>
                <h2>{focusedLinkedProject.title}</h2>
              </div>
              <button className="btnGhost" onClick={clearFocus}>Close</button>
            </div>
            <div className="focusSourceMetaRow">
              <span className="badge">{focusedLinkedProject.status}</span>
              <span className="muted">{focusedLinkedProject.items.length} sources</span>
              <span className="muted">{focusedLinkedProject.chatCount} chats</span>
            </div>
            <div className="focusModalBody">
              <p className="focusModalText">{focusedLinkedProject.summary || 'No project summary available.'}</p>
              <div className="focusLinkedStats">
                <span>{focusedLinkedProject.items.length}<small> sources</small></span>
                <span>{focusedLinkedProject.claimCount}<small> findings</small></span>
                <span>{focusedLinkedProject.artifactCount}<small> drafts</small></span>
                <span>{focusedLinkedProject.chatCount}<small> chats</small></span>
              </div>
            </div>
          </section>
        </div>
      );
    }

    if (focusedLiveEntry) {
      return (
        <div className="modalOverlay" onClick={clearFocus}>
          <section className="settingsModal focusSourceModal" onClick={(event) => event.stopPropagation()}>
            <div className="settingsModalHeader">
              <div>
                <p className="eyebrow">Focused live result</p>
                <h2>{focusedLiveEntry.result.title}</h2>
              </div>
              <button className="btnGhost" onClick={clearFocus}>Close</button>
            </div>
            <div className="focusSourceMetaRow">
              <span className="badge">{focusedLiveEntry.result.fetchStatus}</span>
              <span className="muted truncateSingleLine" title={focusedLiveEntry.result.url}>{focusedLiveEntry.result.url}</span>
              <span className="muted">{focusedLiveEntry.result.attachedAt ? 'Attached' : 'Not attached'}</span>
            </div>
            <div className="focusModalBody">
              <p className="focusModalText focusModalTextPre">{focusedLiveEntry.result.fetchedContent ?? focusedLiveEntry.result.snippet}</p>
            </div>
          </section>
        </div>
      );
    }

    if (focusedJob) {
      const relatedItem = focusedJob.itemId
        ? p.project.items.find((item) => item.id === focusedJob.itemId) ?? null
        : null;
      return (
        <div className="modalOverlay" onClick={clearFocus}>
          <section className="settingsModal focusSourceModal" onClick={(event) => event.stopPropagation()}>
            <div className="settingsModalHeader">
              <div>
                <p className="eyebrow">Focused job</p>
                <h2>{focusedJob.kind}</h2>
              </div>
              <button className="btnGhost" onClick={clearFocus}>Close</button>
            </div>
            <div className="focusSourceMetaRow">
              <span className="badge">{focusedJob.status}</span>
              <span className="muted">Created {formatRelativeTime(focusedJob.createdAt) ?? 'now'}</span>
              <span className="muted">Updated {formatRelativeTime(focusedJob.updatedAt) ?? 'now'}</span>
            </div>
            {relatedItem && (
              <div className="sidePanelSectionActions" style={{ marginBottom: 12 }}>
                <button className="btnGhost btnSm" onClick={() => handleFocusItem(relatedItem.id)}>Open source</button>
                <button className="btnGhost btnSm" onClick={() => handleRetryItemProcessing(relatedItem.id)}>Retry processing</button>
              </div>
            )}
            <div className="focusModalBody">
              <p className="focusModalText">{focusedJob.detail || 'No job detail available.'}</p>
              {relatedItem && (
                <div className="focusLinkedStats">
                  <span>{relatedItem.title}<small> item</small></span>
                  <span>{relatedItem.vectorStatus ?? 'none'}<small> vectors</small></span>
                  <span>{relatedItem.chunkCount ?? 0}<small> chunks</small></span>
                </div>
              )}
            </div>
          </section>
        </div>
      );
    }

    return null;
  }

  function renderSettingsModal() {
    if (!settingsOpen) return null;

    return (
      <div className="modalOverlay" onClick={() => setSettingsOpen(false)}>
        <section className="settingsModal" onClick={(event) => event.stopPropagation()}>
          <div className="settingsModalHeader">
            <div>
              <p className="eyebrow">Settings</p>
              <h2>Model configuration</h2>
            </div>
            <button className="btnGhost" onClick={() => setSettingsOpen(false)}>Close</button>
          </div>
          <LLMConfigBar
            config={llmConfig}
            status={configStatus}
            onChange={setLlmConfig}
            onStatusChange={setConfigStatus}
          />
        </section>
      </div>
    );
  }

  function renderWorkspaceBreadcrumb(mode: MainPaneMode) {
    const contentLabel = mode === 'draft' ? activeArtifactLabel : activeStreamLabel;
    return (
      <div className="workspaceBreadcrumb">
        <button className="breadcrumbButton" onClick={() => setProjectOpen(false)}>Projects</button>
        <span className="breadcrumbDivider">/</span>
        <div className="breadcrumbPickerWrap">
          <div className="breadcrumbCurrentGroup">
            <button className="breadcrumbCurrent" onClick={openProjectMainChat}>
              <span className="truncateSingleLine">{p.project.title}</span>
            </button>
            <button className="projectPickerIconButton breadcrumbPickerToggle" onClick={() => setProjectPickerOpen((open) => !open)} title="Switch project">
              <ProjectPickerIcon />
            </button>
          </div>
          {projectPickerOpen && (
            <div className="projectPickerDropdown breadcrumbDropdown">
              {p.projectList.map((project) => (
                <button
                  key={project.id}
                  className={`projectPickerOption ${project.id === p.project.id ? 'active' : ''}`}
                  onClick={() => {
                    switchProject(project.id);
                    setProjectPickerOpen(false);
                  }}
                >
                  <span className="tableCellPrimary truncateSingleLine">{project.title}</span>
                  <span className="tableCellSecondary truncateSingleLine">{project.status}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <span className="breadcrumbDivider">/</span>
        <div className="breadcrumbPickerWrap">
          <button className="breadcrumbCurrent" onClick={() => setContentPickerOpen((open) => !open)}>
            <span className="truncateSingleLine">{contentLabel}</span>
            <ProjectPickerIcon />
          </button>
          {contentPickerOpen && (
            <div className="projectPickerDropdown breadcrumbDropdown">
              {mode === 'draft'
                ? p.artifacts.map((artifact) => (
                    <button
                      key={artifact.id}
                      className={`projectPickerOption ${artifact.id === p.activeArtifactId ? 'active' : ''}`}
                      onClick={() => {
                        handleOpenDraft(artifact.id);
                        setContentPickerOpen(false);
                      }}
                    >
                      <span className="tableCellPrimary truncateSingleLine">{artifact.title}</span>
                      <span className="tableCellSecondary truncateSingleLine">{artifact.type}</span>
                    </button>
                  ))
                : p.thoughtStreams.map((stream, index) => (
                    <button
                      key={stream.id}
                      className={`projectPickerOption ${stream.id === p.activeThoughtStreamId ? 'active' : ''}`}
                      onClick={() => {
                        handleOpenChat(stream.id);
                        setContentPickerOpen(false);
                      }}
                    >
                      <span className="tableCellPrimary truncateSingleLine">{getStreamDisplayLabel(stream.label, index)}</span>
                      <span className="tableCellSecondary truncateSingleLine">{stream.turns.length} turns</span>
                    </button>
                  ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  function renderAppRail() {
    return (
      <aside className="appRail" aria-label="Global navigation">
        <div className="appRailGroup">
          <button
            className={`railButton ${!projectOpen ? 'active' : ''}`}
            title="Projects"
            aria-label="Projects"
            onClick={() => setProjectOpen(false)}
          >
            <ProjectsIcon />
          </button>
        </div>
        <div className="appRailGroup appRailGroupBottom">
          <button
            className={`railButton ${settingsOpen ? 'active' : ''}`}
            title="Settings"
            aria-label="Settings"
            onClick={() => setSettingsOpen(true)}
          >
            <SettingsIcon />
          </button>
        </div>
      </aside>
    );
  }

  const projectSummary = p.project.summary || 'One project workspace with context, findings, drafts, and conversations.';
  const quickActionGroups = [
    {
      label: 'Chats',
      actions: [{ label: 'New chat', onSelect: () => { p.newThoughtStream(); setObjectTypeFilter('chat'); } }],
    },
    {
      label: 'Sources',
      actions: [{ label: 'Add file', onSelect: openSourcePicker }],
    },
    {
      label: 'Live',
      actions: [{ label: 'Add connection', onSelect: openLiveConnections }],
    },
    {
      label: 'Linked',
      actions: [{ label: 'Link project', onSelect: openLinkPicker }],
    },
  ];

  function getObjectTypeLabel(type: WorkspaceObjectType) {
    switch (type) {
      case 'chat':
        return 'Chats';
      case 'source':
        return 'Sources';
      case 'finding':
        return 'Findings';
      case 'draft':
        return 'Drafts';
      case 'linked':
        return 'Linked';
      case 'job':
        return 'Jobs';
      case 'live':
        return 'Live';
      default:
        return 'Objects';
    }
  }

  function getObjectTypeBadge(type: WorkspaceObjectType) {
    switch (type) {
      case 'chat':
        return 'Chat';
      case 'source':
        return 'Source';
      case 'finding':
        return 'Finding';
      case 'draft':
        return 'Draft';
      case 'linked':
        return 'Linked';
      case 'job':
        return 'Job';
      case 'live':
        return 'Live';
      default:
        return 'Object';
    }
  }

  function renderObjectViewSwitcher() {
    return (
      <div className="viewSwitcher" role="group" aria-label="View mode for workspace objects">
        <button
          className={`viewSwitchButton ${objectPanelViewMode === 'list' ? 'active' : ''}`}
          title="List view"
          onClick={() => setObjectPanelViewMode('list')}
        >
          <ListViewIcon />
        </button>
        <button
          className={`viewSwitchButton ${objectPanelViewMode === 'cards-small' ? 'active' : ''}`}
          title="Compact cards"
          onClick={() => setObjectPanelViewMode('cards-small')}
        >
          <GridSmallIcon />
        </button>
        <button
          className={`viewSwitchButton ${objectPanelViewMode === 'cards-large' ? 'active' : ''}`}
          title="Large cards"
          onClick={() => setObjectPanelViewMode('cards-large')}
        >
          <GridLargeIcon />
        </button>
      </div>
    );
  }

  function renderObjectTypeIcon(type: WorkspaceObjectType) {
    if (type === 'chat') return <svg viewBox="0 0 24 24" className="objectTypeSvg" aria-hidden="true"><path fill="currentColor" d="M5 5.5A2.5 2.5 0 0 0 2.5 8v7A2.5 2.5 0 0 0 5 17.5h2.7l2.9 3.1a.5.5 0 0 0 .86-.34v-2.76H19A2.5 2.5 0 0 0 21.5 15V8A2.5 2.5 0 0 0 19 5.5H5Zm2.5 4h9a1 1 0 1 1 0 2h-9a1 1 0 1 1 0-2Zm0 4h6a1 1 0 1 1 0 2h-6a1 1 0 1 1 0-2Z"/></svg>;
    if (type === 'source') return <svg viewBox="0 0 24 24" className="objectTypeSvg" aria-hidden="true"><path fill="currentColor" d="M7 3.5A2.5 2.5 0 0 0 4.5 6v12A2.5 2.5 0 0 0 7 20.5h10A2.5 2.5 0 0 0 19.5 18V9.5L14 4H7Zm1 6h8a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2Zm0 4h8a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2Z"/></svg>;
    if (type === 'finding') return <svg viewBox="0 0 24 24" className="objectTypeSvg" aria-hidden="true"><path fill="currentColor" d="M12 3.5 4 7.8v8.4l8 4.3 8-4.3V7.8L12 3.5Zm0 2.3 5.3 2.8-2 1.1L10 6.8l2-1Zm-3.9 2L13.3 10l-2 1.1L6.1 8.9l2-1.1Zm9.8 2.2v5L13 17.6v-5l4.9-2.6Zm-6.8 8.1L6.1 15.4v-5l5 2.6v5.1Z"/></svg>;
    if (type === 'draft') return <svg viewBox="0 0 24 24" className="objectTypeSvg" aria-hidden="true"><path fill="currentColor" d="M6 4.5A2.5 2.5 0 0 0 3.5 7v10A2.5 2.5 0 0 0 6 19.5h12a2.5 2.5 0 0 0 2.5-2.5V9.4L15.6 4.5H6Zm2 4h8a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2Zm0 4h8a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2Z"/></svg>;
    if (type === 'linked') return <svg viewBox="0 0 24 24" className="objectTypeSvg" aria-hidden="true"><path fill="currentColor" d="M9.6 7.2a3.8 3.8 0 0 1 5.4 0l1.8 1.8a3.8 3.8 0 0 1 0 5.4l-1.5 1.5a1 1 0 1 1-1.4-1.4l1.5-1.5a1.8 1.8 0 0 0 0-2.6L13.6 8.6a1.8 1.8 0 0 0-2.6 0L9.5 10.1A1 1 0 1 1 8 8.7l1.6-1.5Zm4.9 1.6a1 1 0 0 1 0 1.4L10 14.7a1.8 1.8 0 0 1-2.6 0L5.6 13a1.8 1.8 0 0 1 0-2.6L7.1 9A1 1 0 1 1 8.5 10.5L7 12a.8.8 0 0 0 0 1.2L8.8 15a.8.8 0 0 0 1.2 0l4.5-4.5a1 1 0 0 1 1.4 0Z"/></svg>;
    if (type === 'job') return <svg viewBox="0 0 24 24" className="objectTypeSvg" aria-hidden="true"><path fill="currentColor" d="M12 2.5a9.5 9.5 0 1 0 9.5 9.5A9.5 9.5 0 0 0 12 2.5Zm0 2a7.5 7.5 0 1 1-7.5 7.5A7.5 7.5 0 0 1 12 4.5Zm-.8 2.8a1 1 0 0 1 1.6.8v3.4l2.4 1.4a1 1 0 1 1-1 1.8l-2.9-1.7a1 1 0 0 1-.5-.9V8.1a1 1 0 0 1 .4-.8Z"/></svg>;
    return <svg viewBox="0 0 24 24" className="objectTypeSvg" aria-hidden="true"><path fill="currentColor" d="M4.5 5.5h15v3h-15v-3Zm0 5h15v3h-15v-3Zm0 5h15v3h-15v-3Z"/></svg>;
  }

  function renderObjectPanelAction() {
    if (objectTypeFilter === 'all') {
      return (
        <div className="inlineMenuWrap">
          <button className="btnPrimary btnSm" onClick={() => setObjectAddMenuOpen((open) => !open)}>Add</button>
          {objectAddMenuOpen && (
            <div className="inlineMenuDropdown">
              <button className="cardMenuItem" onClick={() => { p.newThoughtStream(); setObjectAddMenuOpen(false); setObjectTypeFilter('chat'); }}>New chat</button>
              <button className="cardMenuItem" onClick={() => { openSourcePicker(); setObjectAddMenuOpen(false); }}>Add file</button>
              <button className="cardMenuItem" onClick={() => { openLiveConnections(); setObjectAddMenuOpen(false); }}>Add connection</button>
              <button className="cardMenuItem" onClick={() => { openLinkPicker(); setObjectAddMenuOpen(false); }}>Link project</button>
              <button className="cardMenuItem" onClick={() => { openDraftCreator(draftTypePreference); setObjectAddMenuOpen(false); }}>Create draft</button>
              <button className="cardMenuItem" onClick={() => { void handleExtractFindings(); setObjectAddMenuOpen(false); }}>Extract findings</button>
            </div>
          )}
        </div>
      );
    }
    if (objectTypeFilter === 'chat') {
      return <button className="btnPrimary btnSm" onClick={() => { p.newThoughtStream(); setObjectTypeFilter('chat'); }}>New Chat</button>;
    }
    if (objectTypeFilter === 'source') {
      return <button className="btnPrimary btnSm" onClick={openSourcePicker} disabled={sourceUploadPending}>{sourceUploadPending ? 'Uploading…' : 'Add file'}</button>;
    }
    if (objectTypeFilter === 'finding') {
      return <button className="btnPrimary btnSm" onClick={() => void handleExtractFindings()} disabled={findingsExtracting || p.includedItems.length === 0}>{findingsExtracting ? 'Extracting…' : 'Extract findings'}</button>;
    }
    if (objectTypeFilter === 'draft') {
      return (
        <div className="inlineMenuWrap">
          <button className="btnPrimary btnSm" onClick={() => setDraftTypeMenuOpen((open) => !open)}>Create draft</button>
          {draftTypeMenuOpen && (
            <div className="inlineMenuDropdown">
              <button className="cardMenuItem" onClick={() => openDraftCreator('concept-note')}>Concept Note</button>
              <button className="cardMenuItem" onClick={() => openDraftCreator('decision-record')}>Decision Record</button>
            </div>
          )}
        </div>
      );
    }
    if (objectTypeFilter === 'linked') {
      return <button className="btnPrimary btnSm" onClick={openLinkPicker}>Link to</button>;
    }
    if (objectTypeFilter === 'job') {
      return null;
    }
    if (objectTypeFilter === 'live') {
      return <button className="btnPrimary btnSm" onClick={openLiveConnections}>Add connection</button>;
    }
    return null;
  }

  const workspaceObjects: WorkspaceObjectRow[] = [
    ...p.thoughtStreams.map((stream, index) => ({
      id: stream.id,
      type: 'chat' as const,
      title: getStreamDisplayLabel(stream.label, index),
      summary: stream.turns[stream.turns.length - 1]?.content ?? 'No messages yet.',
      metaPrimary: `${stream.turns.length} turns`,
      metaSecondary: formatRelativeTime(stream.updatedAt) ?? 'now',
      searchText: `${stream.label} ${stream.turns.map((turn) => turn.content).join(' ')}`,
      isActive: stream.id === p.activeThoughtStreamId,
      isActiveInChat: stream.id === p.activeThoughtStreamId,
      onOpen: () => handleOpenChat(stream.id),
    })),
    ...p.project.items.map((item) => {
      const latestJob = getLatestJobForItem(item.id);
      return {
      id: item.id,
      type: 'source' as const,
      title: item.title,
      summary: item.description,
      metaPrimary: item.included ? 'In scope' : 'Hidden',
      metaSecondary: latestJob ? `${latestJob.kind} · ${latestJob.status}` : item.provenance,
      searchText: `${item.title} ${item.description} ${item.provenance} ${item.content ?? ''}`,
      isActive: item.id === focusedItem?.id,
      isActiveInChat: item.included || focusedItem?.id === item.id,
      onOpen: () => handleFocusItem(item.id),
      extraActions: [
        { label: item.included ? 'Hide' : 'Include', onAction: () => p.setItemIncluded(item.id, !item.included) },
        { label: 'Remove', onAction: () => p.removeItem(item.id), tone: 'danger' as const },
      ],
      };
    }),
    ...p.claims.map((claim) => ({
      id: claim.id,
      type: 'finding' as const,
      title: claim.text,
      summary: claim.evidence[0]?.excerpt ?? 'No evidence excerpt.',
      metaPrimary: claim.reviewState,
      metaSecondary: `${claim.type} · ${claim.evidence.length} evidence`,
      searchText: `${claim.text} ${claim.type} ${claim.reviewState} ${claim.evidence.map((entry) => entry.excerpt).join(' ')}`,
      isActive: claim.id === focusedClaim?.id,
      isActiveInChat: claim.reviewState === 'accepted' || focusedClaim?.id === claim.id,
      onOpen: () => handleFocusClaim(claim.id),
      extraActions: claim.reviewState === 'candidate'
        ? [
            { label: 'Accept', onAction: () => p.setClaimReview(claim.id, 'accepted') },
            { label: 'Dismiss', onAction: () => p.setClaimReview(claim.id, 'dismissed'), tone: 'danger' as const },
          ]
        : [{ label: 'Reset', onAction: () => p.setClaimReview(claim.id, 'candidate') }],
    })),
    ...p.artifacts.map((artifact) => ({
      id: artifact.id,
      type: 'draft' as const,
      title: artifact.title,
      summary: artifact.sections[0]?.body ?? 'Draft ready to open.',
      metaPrimary: artifact.type,
      metaSecondary: formatRelativeTime(artifact.createdAt) ?? 'now',
      searchText: `${artifact.title} ${artifact.type} ${artifact.sections.map((section) => `${section.heading} ${section.body}`).join(' ')}`,
      isActive: artifact.id === p.activeArtifactId,
      isActiveInChat: focusedDraft?.id === artifact.id,
      onOpen: () => handleOpenDraft(artifact.id),
    })),
    ...linkedProjects.map((project) => ({
      id: project.id,
      type: 'linked' as const,
      title: project.title,
      summary: project.summary,
      metaPrimary: project.status,
      metaSecondary: `${project.items.length} sources`,
      searchText: `${project.title} ${project.summary} ${project.status}`,
      isActiveInChat: true,
      extraActions: [{ label: 'Unlink', onAction: () => toggleLinkedProject(project.id), tone: 'danger' as const }],
      isActive: project.id === focusedLinkedProject?.id,
      onOpen: () => handleFocusLinkedProject(project.id),
    })),
    ...p.jobs.map((job) => {
      const item = job.itemId ? p.project.items.find((projectItem) => projectItem.id === job.itemId) : null;
      return {
        id: job.id,
        type: 'job' as const,
        title: item ? `${job.kind} for ${item.title}` : job.kind,
        summary: job.detail || 'No job detail available.',
        metaPrimary: job.status,
        metaSecondary: item ? item.title : formatRelativeTime(job.updatedAt) ?? 'now',
        searchText: `${job.kind} ${job.status} ${job.detail} ${item?.title ?? ''}`,
        isActive: job.id === focusedJob?.id,
        isActiveInChat: job.status === 'running' || job.status === 'queued',
        onOpen: () => handleFocusJob(job.id),
      };
    }),
    ...p.webSearchSessions.flatMap((session) => session.results.map((result) => ({
      id: result.id,
      type: 'live' as const,
      title: result.title,
      summary: result.snippet,
      metaPrimary: result.fetchStatus,
      metaSecondary: result.url,
      searchText: `${session.query} ${result.title} ${result.snippet} ${result.url}`,
      isActive: result.id === focusedLiveEntry?.result.id,
      isActiveInChat: Boolean(result.attachedAt),
      onOpen: () => handleFocusLiveResult(result.id),
    }))),
  ];

  const filteredWorkspaceObjects = workspaceObjects.filter((entry) => {
    if (objectTypeFilter !== 'all' && entry.type !== objectTypeFilter) return false;
    if (objectActiveOnly && !entry.isActiveInChat) return false;
    if (!objectFilterText.trim()) return true;
    const normalized = objectFilterText.trim().toLowerCase();
    return `${entry.title} ${entry.summary} ${entry.metaPrimary} ${entry.metaSecondary ?? ''} ${entry.searchText}`.toLowerCase().includes(normalized);
  });

  const groupedWorkspaceObjects = filteredWorkspaceObjects.reduce<Record<WorkspaceObjectType, WorkspaceObjectRow[]>>(
    (acc, entry) => {
      acc[entry.type].push(entry);
      return acc;
    },
    { chat: [], source: [], live: [], finding: [], draft: [], linked: [], job: [] },
  );

  function getObjectMenuActions(entry: WorkspaceObjectRow) {
    if (entry.extraActions && entry.extraActions.length > 0) return entry.extraActions;
    if (!entry.onOpen) return [];
    if (entry.type === 'job') {
      const job = p.jobs.find((candidate) => candidate.id === entry.id);
      return [
        { label: 'Inspect', onAction: entry.onOpen },
        ...(job?.itemId ? [{ label: 'Open source', onAction: () => handleFocusItem(job.itemId!) }] : []),
        ...(job?.itemId ? [{ label: 'Retry processing', onAction: () => handleRetryItemProcessing(job.itemId!) }] : []),
      ];
    }
    if (entry.type === 'chat' || entry.type === 'draft' || entry.type === 'live') {
      return [{ label: 'Open', onAction: entry.onOpen }];
    }
    return [];
  }

  function renderObjectMenu(entry: WorkspaceObjectRow) {
    const actions = getObjectMenuActions(entry);
    if (actions.length === 0) return <span className="workspaceObjectMenuSpacer" />;

    return (
      <div className="workspaceObjectMenuWrap">
        <button
          className="cardMenuTrigger"
          title="Object actions"
          onClick={(event) => {
            event.stopPropagation();
            setObjectMenuId((current) => current === entry.id ? null : entry.id);
          }}
        >···</button>
        {objectMenuId === entry.id && (
          <div className="cardMenuDropdown">
            {actions.map((action) => (
              <button
                key={action.label}
                className={`cardMenuItem ${action.tone === 'danger' ? 'menuItemDanger' : ''}`}
                onClick={(event) => {
                  event.stopPropagation();
                  action.onAction();
                  setObjectMenuId(null);
                }}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  function renderObjectCard(entry: WorkspaceObjectRow) {
    return (
      <article key={entry.id} className={`workspaceObjectCard ${entry.isActive ? 'active' : ''}`} onClick={entry.onOpen}>
        <div className="workspaceObjectCardHeader">
          <div className="workspaceObjectTitleRow">
            <span className="objectTypeIcon" title={getObjectTypeLabel(entry.type)}>{renderObjectTypeIcon(entry.type)}</span>
            <h4 className="clampTwoLines">{entry.title}</h4>
          </div>
          <div className="workspaceObjectCardHeaderMeta">
            {entry.metaSecondary && (
              <span className="workspaceObjectMetaSmall truncateSingleLine" title={entry.metaSecondary}>{entry.metaSecondary}</span>
            )}
            {renderObjectMenu(entry)}
          </div>
        </div>
        <p className="workspaceObjectSummary clampTwoLines">{entry.summary}</p>
        <div className="workspaceObjectFooter">
          <span>{entry.metaPrimary}</span>
        </div>
      </article>
    );
  }

  function renderObjectRow(entry: WorkspaceObjectRow) {
    return (
      <div key={entry.id} className={`workspaceObjectRow ${entry.isActive ? 'active' : ''}`} onClick={entry.onOpen}>
        <span className="objectTypeIcon workspaceObjectRowIcon" title={getObjectTypeLabel(entry.type)}>{renderObjectTypeIcon(entry.type)}</span>
        <div className="workspaceObjectMain">
          <strong className="truncateSingleLine">{entry.title}</strong>
          <p className="workspaceObjectSummary truncateSingleLine">{entry.summary}</p>
        </div>
        <div className="workspaceObjectMeta">
          <span>{entry.metaPrimary}</span>
          {entry.metaSecondary && <span className="truncateSingleLine" title={entry.metaSecondary}>{entry.metaSecondary}</span>}
        </div>
        {renderObjectMenu(entry)}
      </div>
    );
  }

  function renderObjectGroup(type: WorkspaceObjectType) {
    const entries = groupedWorkspaceObjects[type];
    if (entries.length === 0) return null;
    return (
      <section key={type} className="objectGroupSection">
        <div className="objectGroupHeader">
          <h3>{getObjectTypeLabel(type)}</h3>
          <span className="badge">{entries.length}</span>
        </div>
        <div className={`workspaceObjectList workspaceObjectList-${objectPanelViewMode}`}>
          {entries.map((entry) => objectPanelViewMode === 'list' ? renderObjectRow(entry) : renderObjectCard(entry))}
        </div>
      </section>
    );
  }

  function renderUnifiedObjectPanel() {
    const orderedTypes: WorkspaceObjectType[] = ['chat', 'source', 'finding', 'draft', 'linked', 'job', 'live'];
    const isGrouped = objectTypeFilter === 'all';
    const currentEntries = objectTypeFilter === 'all' ? filteredWorkspaceObjects : groupedWorkspaceObjects[objectTypeFilter];
    return (
      <section className="sidePanelSection">
        <div className="sidePanelSectionHeader sidePanelSectionHeaderStacked">
          <div>
            <h3>Workspace objects</h3>
          </div>
          <div className="sidePanelSectionActions">
            {renderObjectViewSwitcher()}
            {renderObjectPanelAction()}
          </div>
        </div>
        <input
          ref={sourcePickerRef}
          type="file"
          accept=".txt,.md,.csv,.json,.pdf,.docx,.xlsx,.png,.jpg,.jpeg,.webp"
          multiple
          className="hiddenAssistPanel"
          onChange={handleSourcePickerChange}
        />
        <div className="objectFilterBar">
          <input
            className="objectSearchInput"
            type="search"
            placeholder="Search workspace objects"
            value={objectFilterText}
            onChange={(event) => setObjectFilterText(event.target.value)}
          />
          <select
            className="objectTypeSelect"
            value={objectTypeFilter}
            onChange={(event) => setObjectTypeFilter(event.target.value as WorkspaceObjectType | 'all')}
          >
            {OBJECT_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <div className="objectPresetChips">
          {OBJECT_TYPE_PRESETS.map((preset) => (
            <button
              key={preset.value}
              className={`objectPresetChip ${objectTypeFilter === preset.value ? 'active' : ''}`}
              onClick={() => setObjectTypeFilter(preset.value)}
            >
              {preset.label}
            </button>
          ))}
        </div>
        {(sourceUploadError || findingsError || (objectTypeFilter === 'finding' && p.includedItems.length === 0)) && (
          <div className="objectPanelStatusRow">
            {sourceUploadError && <span className="errorHint">{sourceUploadError}</span>}
            {findingsError && <span className="errorHint">{findingsError}</span>}
            {objectTypeFilter === 'finding' && p.includedItems.length === 0 && !findingsError && (
              <span className="muted">Include at least one source before extracting findings.</span>
            )}
          </div>
        )}
        <div className="sidePanelBody objectPanelBody">
          {currentEntries.length === 0 ? (
            <p className="emptyHint">No workspace objects match the current filter.</p>
          ) : isGrouped ? (
            <div className="objectGroupsStack">
              {orderedTypes.map((type) => renderObjectGroup(type))}
            </div>
          ) : renderObjectGroup(objectTypeFilter)}
        </div>
      </section>
    );
  }

  if (!projectOpen) {
    const filteredProjects = p.projectList
      .filter((proj) => proj.title.toLowerCase().includes(projectFilter.toLowerCase()))
      .sort((left, right) => getProjectActivityTimestamp(right.updatedAt, right.lastOpenedAt) - getProjectActivityTimestamp(left.updatedAt, left.lastOpenedAt));
    return (
      <div className="appShell">
        {renderAppRail()}
        <main className="page pageContent">
          <header className="appHeader projectOverviewHeader">
            <div>
              <p className="eyebrow">Workbench</p>
              <h1>Projects</h1>
            </div>
          </header>

          <div className="projectFilterBar">
            <input
              className="filterInput"
              type="search"
              placeholder="Filter projects…"
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
            />
            <button className="btnPrimary" onClick={() => setNewProjectTitle('')}>
              New project
            </button>
          </div>

          <section className="projectCardGrid">
            {newProjectTitle !== null && (
              <div className="projectCardSquare projectCardNew">
                <p className="eyebrow" style={{ margin: 0 }}>New project</p>
                <input
                  autoFocus
                  className="newProjectInput"
                  placeholder="Project title…"
                  value={newProjectTitle}
                  onChange={(e) => setNewProjectTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCreateProject();
                    if (e.key === 'Escape') setNewProjectTitle(null);
                  }}
                />
                <div className="newProjectActions">
                  <button className="btnPrimary btnSm" onClick={handleCreateProject}>Create</button>
                  <button className="btnGhost btnSm" onClick={() => setNewProjectTitle(null)}>Cancel</button>
                </div>
              </div>
            )}
            {filteredProjects.map((proj) => {
              const isActive = proj.id === p.project.id;
              const menuOpen = openMenuId === proj.id;
              const updatedLabel = formatRelativeTime(proj.updatedAt);
              const openedLabel = formatRelativeTime(proj.lastOpenedAt);
              return (
                <div
                  key={proj.id}
                  className={`projectCardSquare${isActive ? ' projectCardActive' : ''}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => switchProject(proj.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      switchProject(proj.id);
                    }
                  }}
                >
                  <div className="cardSquareHeader">
                    <span className="badge">{proj.status}</span>
                    <div className="cardMenuWrap">
                      <button
                        className="cardMenuTrigger"
                        aria-label="Project actions"
                        onClick={(e) => { e.stopPropagation(); setOpenMenuId(menuOpen ? null : proj.id); }}
                      >···</button>
                      {menuOpen && (
                        <div className="cardMenuDropdown">
                          <button
                            className="cardMenuItem"
                            onClick={(e) => {
                              e.stopPropagation();
                              const shareUrl = `${window.location.origin}${window.location.pathname}#project=${encodeURIComponent(proj.id)}`;
                              void navigator.clipboard.writeText(shareUrl).catch(() => {});
                              setOpenMenuId(null);
                            }}
                          >Share</button>
                          <button
                            className="cardMenuItem menuItemDanger"
                            onClick={(e) => {
                              e.stopPropagation();
                              p.deleteProject(proj.id);
                              setOpenMenuId(null);
                            }}
                          >Delete</button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="cardSquareBody">
                    <h3>{proj.title}</h3>
                  </div>
                  <div className="cardSquareMeta">
                    <span>{updatedLabel ? `Updated ${updatedLabel}` : 'Not updated yet'}</span>
                    <span>{openedLabel ? `Opened ${openedLabel}` : 'Not opened yet'}</span>
                  </div>
                  <div className="cardSquareStats">
                    <span>{isActive ? p.project.items.length : (proj.itemCount ?? 0)}<small> sources</small></span>
                    <span>{isActive ? p.claims.length : (proj.claimCount ?? 0)}<small> findings</small></span>
                    <span>{isActive ? p.artifacts.length : (proj.artifactCount ?? 0)}<small> drafts</small></span>
                    <span>{isActive ? p.thoughtStreams.length : (proj.chatCount ?? 0)}<small> chats</small></span>
                  </div>
                </div>
              );
            })}
          </section>
          {renderSettingsModal()}
        </main>
      </div>
    );
  }

  return (
    <div className="appShell">
      {renderAppRail()}
      <main className="page pageContent">
        <section className="projectShell">
          <div className="mainWorkspace">
            {mainPaneMode === 'draft' ? (
              <div className="draftWorkspace">
                <div className="draftWorkspaceHeader">
                  {renderWorkspaceBreadcrumb('draft')}
                  <button className="btnGhost" onClick={() => setMainPaneMode('chat')}>Back to chat</button>
                </div>
                <ArtifactsPanel
                  artifacts={p.artifacts}
                  activeArtifact={p.activeArtifact}
                  chatHistory={p.chatHistory}
                  includedItemTitles={p.includedItemTitles}
                  onGenerateArtifact={handleGenerateDraft}
                  onReviseArtifact={handleReviseDraft}
                  onSetActiveArtifactId={p.setActiveArtifactId}
                  selectedType={draftTypePreference}
                  onSelectType={setDraftTypePreference}
                />
              </div>
            ) : (
              <ChatPanel
                turns={p.chatHistory}
                sending={chatSending}
                grounding={p.includedItems.map((i) => ({ title: i.title }))}
                quickActionGroups={quickActionGroups}
                onSend={handleSendChat}
                allowUngroundedSend
                onCapturePasteText={handleChatPasteCapture}
                headerContent={renderWorkspaceBreadcrumb('chat')}
                headerActions={(
                  <button
                    className={`btnGhost btnSm ${objectActiveOnly ? 'isActive' : ''}`}
                    onClick={() => setObjectActiveOnly((current) => !current)}
                    title="Show only active workspace objects"
                  >
                    Active only
                  </button>
                )}
                placeholder="Ask about the current workspace context…"
                emptyGroundingHint="Include at least one source first. You can attach live sources below when the chat needs current information."
              />
            )}
          </div>

          <aside className="sideWorkspace">
            <section className="sideWorkspaceCard">
              <div className="sidePanelBody sidePanelBodyFull">
                {renderUnifiedObjectPanel()}
              </div>
            </section>
          </aside>
        </section>

        {renderSettingsModal()}
        {renderFocusModal()}
        {linkedPickerOpen && (
          <div className="modalOverlay" onClick={() => setLinkedPickerOpen(false)}>
            <section className="settingsModal linkPickerModal" onClick={(event) => event.stopPropagation()}>
              <div className="settingsModalHeader">
                <div>
                  <p className="eyebrow">Linked projects</p>
                  <h2>Link project</h2>
                </div>
                <button className="btnGhost" onClick={() => setLinkedPickerOpen(false)}>Close</button>
              </div>
              {availableLinkedProjects.length === 0 ? (
                <p className="emptyHint">All available projects are already linked.</p>
              ) : (
                <div className="linkPickerGrid">
                  {availableLinkedProjects.map((project) => (
                    <button
                      key={project.id}
                      className="linkPickerCard"
                      onClick={() => {
                        toggleLinkedProject(project.id);
                        setLinkedPickerOpen(false);
                      }}
                    >
                      <div className="chatListTitleRow">
                        <span className="chatListTitle">{project.title}</span>
                        <span className="chatListMeta">{project.items.length} sources</span>
                      </div>
                      <p className="chatListPreview">{project.summary}</p>
                      <div className="cardSquareStats">
                        <span>{project.items.length}<small> sources</small></span>
                        <span>{project.claimCount}<small> findings</small></span>
                        <span>{project.artifactCount}<small> drafts</small></span>
                        <span>{project.chatCount}<small> chats</small></span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
        {liveConnectionOpen && (
          <div className="modalOverlay" onClick={() => setLiveConnectionOpen(false)}>
            <section className="settingsModal linkPickerModal" onClick={(event) => event.stopPropagation()}>
              <div className="settingsModalHeader">
                <div>
                  <p className="eyebrow">Live connections</p>
                  <h2>Add connection</h2>
                </div>
                <button className="btnGhost" onClick={() => setLiveConnectionOpen(false)}>Close</button>
              </div>
              <div className="linkPickerGrid">
                <button
                  className={`linkPickerCard ${activeLiveConnector === 'searxng' ? 'linkPickerCardActive' : ''}`}
                  onClick={() => {
                    setActiveLiveConnector('searxng');
                    setLiveSearchFocusSignal((current) => current + 1);
                  }}
                >
                  <div className="chatListTitleRow">
                    <span className="chatListTitle">SearXNG search</span>
                    <span className="chatListMeta">Available</span>
                  </div>
                  <p className="chatListPreview">Use the search form below to add current web sources to the project context.</p>
                </button>
                <div className="linkPickerCard linkPickerCardStatic">
                  <div className="chatListTitleRow">
                    <span className="chatListTitle">External connectors</span>
                    <span className="chatListMeta">Dummy</span>
                  </div>
                  <p className="chatListPreview">Additional live connections are planned but not wired in this spike yet.</p>
                </div>
              </div>
              <WebSearchPanel
                sessions={p.webSearchSessions}
                onNewSession={p.addWebSearchSession}
                onUpdateSession={p.updateWebSearchSession}
                onAttachAsItem={(label, source) => p.addClipboardItem(label, source)}
                hideHeader
                hideHelp
                focusSearchSignal={liveSearchFocusSignal}
              />
            </section>
          </div>
        )}
      </main>
    </div>
  );
}


