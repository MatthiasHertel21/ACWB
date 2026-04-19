// Typed API functions for spike01 / spike02.
// All functions communicate with the FastAPI server at VITE_API_BASE_URL (default: localhost:8010).
// Spike-local only — not production contracts.

import type {
  Project,
  ProjectItem,
  ProjectListEntry,
  Claim,
  Artifact,
  ContextRequest,
  ContextPackage,
  ContextPackageEntry,
  ThoughtStream,
  WebSearchSession,
  WebResult,
  ThoughtTurn,
} from './types';

function resolveApiBase(): string {
  const configuredBase = import.meta.env.VITE_API_BASE_URL;

  if (typeof window !== 'undefined') {
    if (configuredBase) {
      return configuredBase;
    }

    if (window.location.port === '5173') {
      return 'http://localhost:8010';
    }

    return `${window.location.origin}/api`;
  }

  return configuredBase || 'http://localhost:8010';
}

const API_BASE = resolveApiBase();

function normalizeBasisNotes(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string');
  }
  return typeof value === 'string' && value.trim() ? [value] : [];
}

// ---------------------------------------------------------------------------
// LLM config
// ---------------------------------------------------------------------------

export async function apiSetLlmConfig(opts: {
  provider: string;
  model: string;
  api_key: string | null;
  base_url: string | null;
}): Promise<void> {
  const res = await fetch(`${API_BASE}/llm/config`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(opts),
  });
  if (!res.ok) throw new Error(`LLM config error: ${res.status}`);
}

// ---------------------------------------------------------------------------
// Chat V2 (T03 / T09)
// ---------------------------------------------------------------------------

export interface ChatApiResponse {
  answer: string;
  grounding: string[];
  used_context_package_id: string | null;
}

export interface WorkspaceJobApi {
  id: string;
  kind: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  itemId?: string | null;
  sourceRevisionId?: string | null;
  detail: string;
}

export interface WorkspaceProjectWorkspaceApi {
  project: Project;
  thoughtStreams: ThoughtStream[];
  activeThoughtStreamId: string | null;
  claims: Claim[];
  artifacts: Artifact[];
  activeArtifactId: string | null;
  webSearchSessions: WebSearchSession[];
  jobs: WorkspaceJobApi[];
}

export interface WorkspaceStateApi {
  activeProjectId: string;
  projectList: ProjectListEntry[];
  workspacesByProjectId: Record<string, WorkspaceProjectWorkspaceApi>;
}

export async function apiGetWorkspaceState(): Promise<WorkspaceStateApi> {
  const res = await fetch(`${API_BASE}/workspace/state`);
  if (!res.ok) throw new Error(`Workspace state load error: ${res.status}`);
  return res.json() as Promise<WorkspaceStateApi>;
}

export async function apiPutWorkspaceState(state: WorkspaceStateApi): Promise<WorkspaceStateApi> {
  const res = await fetch(`${API_BASE}/workspace/state`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(state),
  });
  if (!res.ok) throw new Error(`Workspace state save error: ${res.status}`);
  return res.json() as Promise<WorkspaceStateApi>;
}

export async function apiProcessWorkspaceItem(
  projectId: string,
  item: ProjectItem,
  sourceText: string,
): Promise<WorkspaceStateApi> {
  const res = await fetch(`${API_BASE}/workspace/items/process`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId, item, sourceText }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Workspace item processing failed' })) as { detail?: string };
    throw new Error(err.detail ?? `Workspace item processing error: ${res.status}`);
  }
  return res.json() as Promise<WorkspaceStateApi>;
}

export async function apiExtractWorkspaceClaims(projectId: string): Promise<WorkspaceStateApi> {
  const res = await fetch(`${API_BASE}/workspace/claims/extract`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId }),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: `Workspace claim extraction error: ${res.status}` }));
    throw new Error(error.detail ?? `Workspace claim extraction error: ${res.status}`);
  }
  return res.json() as Promise<WorkspaceStateApi>;
}

export async function apiGenerateWorkspaceArtifact(
  projectId: string,
  artifactType: string,
  chatSummary: string,
): Promise<WorkspaceStateApi> {
  const res = await fetch(`${API_BASE}/workspace/artifacts/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId, artifactType, chatSummary }),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: `Workspace artifact generation error: ${res.status}` }));
    throw new Error(error.detail ?? `Workspace artifact generation error: ${res.status}`);
  }
  return res.json() as Promise<WorkspaceStateApi>;
}

export async function apiReviseWorkspaceArtifact(
  projectId: string,
  artifactId: string,
  instruction: string,
): Promise<WorkspaceStateApi> {
  const res = await fetch(`${API_BASE}/workspace/artifacts/revise`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId, artifactId, instruction }),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: `Workspace artifact revision error: ${res.status}` }));
    throw new Error(error.detail ?? `Workspace artifact revision error: ${res.status}`);
  }
  return res.json() as Promise<WorkspaceStateApi>;
}

export async function apiSendChat(
  message: string,
  contextItems: string[],
  contextLabels: string[] = [],
  thoughtStreamId?: string,
  recentTurns?: ThoughtTurn[],
  rollingSummary?: string,
  contextPackageEntries?: ContextPackageEntry[],
): Promise<ChatApiResponse> {
  const res = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      context_items: contextItems,
      context_labels: contextLabels,
      thought_stream_id: thoughtStreamId ?? null,
      recent_turns: (recentTurns ?? []).map((t) => ({ id: t.id, role: t.role, text: t.content })),
      rolling_summary: rollingSummary ?? null,
      context_package_entries: contextPackageEntries
        ? contextPackageEntries.map((e) => ({
            item_id: e.itemId,
            title: e.title,
            representation: e.representation,
            text: e.text,
            reason: e.reason,
          }))
        : [],
    }),
  });
  if (!res.ok) throw new Error(`Chat error: ${res.status}`);
  return res.json() as Promise<ChatApiResponse>;
}

// ---------------------------------------------------------------------------
// Context Resolver (T07 / T08 / T09)
// ---------------------------------------------------------------------------

export async function apiResolveContext(req: ContextRequest): Promise<ContextPackage> {
  const res = await fetch(`${API_BASE}/context/resolve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      consumer: req.consumer,
      thought_stream_id: req.thoughtStreamId ?? null,
      items: req.items.map((i) => ({
        item_id: i.itemId,
        title: i.title,
        source_text: i.sourceText,
        abstract: i.abstract ?? null,
        chunks: i.chunks?.map((c) => c.text) ?? [],
      })),
      budget_tokens: req.budgetTokens ?? 4000,
      query_hint: req.queryHint ?? null,
    }),
  });
  if (!res.ok) throw new Error(`Resolver error: ${res.status}`);
  const data = await res.json() as {
    id: string; consumer: string; thought_stream_id: string | null;
    entries: Array<{ item_id: string; title: string; representation: string; text: string; reason: string }>;
    rationale: string; total_token_estimate: number; resolution_mode: string;
  };
  return {
    id: data.id,
    consumer: data.consumer as 'chat' | 'artifact',
    thoughtStreamId: data.thought_stream_id ?? undefined,
    entries: data.entries.map((e) => ({
      itemId: e.item_id,
      title: e.title,
      representation: e.representation as 'source' | 'abstract' | 'chunk',
      text: e.text,
      reason: e.reason,
    })),
    rationale: data.rationale,
    totalTokenEstimate: data.total_token_estimate,
    resolutionMode: data.resolution_mode as 'heuristic' | 'embedding' | 'mixed',
  };
}

// ---------------------------------------------------------------------------
// Context Derivation (T06)
// ---------------------------------------------------------------------------

export interface DeriveResponse {
  item_id: string;
  abstract?: string;
  chunks?: Array<{ id: string; index: number; text: string; token_estimate: number }>;
}

export async function apiDeriveContext(
  itemId: string,
  sourceText: string,
  targetForms: ('abstract' | 'chunks')[],
): Promise<DeriveResponse> {
  const res = await fetch(`${API_BASE}/context/derive`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ item_id: itemId, source_text: sourceText, target_forms: targetForms }),
  });
  if (!res.ok) throw new Error(`Derive error: ${res.status}`);
  return res.json() as Promise<DeriveResponse>;
}

// ---------------------------------------------------------------------------
// Embedding generation (T14)
// ---------------------------------------------------------------------------

export interface EmbedResponse {
  item_id: string;
  vector_status: string;
  embedded_count: number;
}

export async function apiEmbedChunks(
  itemId: string,
  chunks: Array<{ id: string; index: number; text: string }>,
): Promise<EmbedResponse> {
  const res = await fetch(`${API_BASE}/context/embed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ item_id: itemId, chunks }),
  });
  if (!res.ok) throw new Error(`Embed error: ${res.status}`);
  return res.json() as Promise<EmbedResponse>;
}

// ---------------------------------------------------------------------------
// Rolling summary (T04)
// ---------------------------------------------------------------------------

export async function apiSummarizeStream(
  streamId: string,
  turns: ThoughtTurn[],
  currentSummary: string | null,
): Promise<{ summary: string }> {
  const res = await fetch(`${API_BASE}/thought-streams/${streamId}/summarize`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ turns: turns.map((t) => ({ id: t.id, role: t.role, text: t.content })), current_summary: currentSummary }),
  });
  if (!res.ok) throw new Error(`Summarize error: ${res.status}`);
  return res.json() as Promise<{ summary: string }>;
}

function mapWebResult(data: {
  id: string;
  url: string;
  title: string;
  snippet: string;
  fetch_status?: 'not-fetched' | 'fetched' | 'failed';
  fetched_content?: string | null;
  attached_at?: string | null;
}): WebResult {
  return {
    id: data.id,
    url: data.url,
    title: data.title,
    snippet: data.snippet,
    fetchStatus: data.fetch_status ?? 'not-fetched',
    fetchedContent: data.fetched_content ?? undefined,
    attachedAt: data.attached_at ?? undefined,
  };
}

function mapWebSearchSession(data: {
  id: string;
  query: string;
  created_at: string;
  results: Array<{
    id: string;
    url: string;
    title: string;
    snippet: string;
    fetch_status?: 'not-fetched' | 'fetched' | 'failed';
    fetched_content?: string | null;
    attached_at?: string | null;
  }>;
  attached_result_ids?: string[];
}): WebSearchSession {
  return {
    id: data.id,
    query: data.query,
    createdAt: data.created_at,
    results: data.results.map(mapWebResult),
    attachedResultIds: data.attached_result_ids ?? [],
  };
}

// ---------------------------------------------------------------------------
// Web search (T11)
// ---------------------------------------------------------------------------

export async function apiSearchWeb(
  query: string,
  maxResults = 5,
): Promise<WebSearchSession> {
  const res = await fetch(`${API_BASE}/search/web`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, max_results: maxResults }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Search failed' })) as { detail?: string };
    throw new Error(err.detail ?? `Search error: ${res.status}`);
  }
  const data = await res.json() as {
    id: string;
    query: string;
    created_at: string;
    results: Array<{
      id: string;
      url: string;
      title: string;
      snippet: string;
      fetch_status?: 'not-fetched' | 'fetched' | 'failed';
      fetched_content?: string | null;
      attached_at?: string | null;
    }>;
    attached_result_ids?: string[];
  };
  return mapWebSearchSession(data);
}

export async function apiFetchWebResults(
  sessionId: string,
  resultIds: string[],
): Promise<{ session_id: string; fetched: WebResult[] }> {
  const res = await fetch(`${API_BASE}/search/web/${sessionId}/fetch`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ result_ids: resultIds }),
  });
  if (!res.ok) throw new Error(`Fetch error: ${res.status}`);
  const data = await res.json() as {
    session_id: string;
    fetched: Array<{
      id: string;
      url: string;
      title: string;
      snippet: string;
      fetch_status?: 'not-fetched' | 'fetched' | 'failed';
      fetched_content?: string | null;
      attached_at?: string | null;
    }>;
  };
  return {
    session_id: data.session_id,
    fetched: data.fetched.map(mapWebResult),
  };
}

export async function apiAttachWebResults(
  sessionId: string,
  resultIds: string[],
): Promise<{ session_id: string; attached_count: number }> {
  const res = await fetch(`${API_BASE}/search/web/${sessionId}/attach`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ result_ids: resultIds }),
  });
  if (!res.ok) throw new Error(`Attach error: ${res.status}`);
  return res.json() as Promise<{ session_id: string; attached_count: number }>;
}

// ---------------------------------------------------------------------------
// File ingest (T13)
// ---------------------------------------------------------------------------

export async function apiIngestFile(
  file: File,
): Promise<{ label: string; source: string; mimeType: string; fileName: string }> {
  const form = new FormData();
  form.append('file', file);
  const res = await fetch(`${API_BASE}/ingest/file`, { method: 'POST', body: form });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Upload failed' })) as { detail?: string };
    throw new Error(err.detail ?? 'Upload failed');
  }
  const data = await res.json() as {
    label: string;
    source: string;
    mime_type: string;
    file_name: string;
  };
  return {
    label: data.label,
    source: data.source,
    mimeType: data.mime_type,
    fileName: data.file_name,
  };
}

// ---------------------------------------------------------------------------
// Claim extraction
// ---------------------------------------------------------------------------

export interface RawEvidenceRef {
  item_index: number;
  excerpt: string;
}

export interface RawClaim {
  id: string;
  text: string;
  type: string;
  evidence: RawEvidenceRef[];
}

interface RawClaimsEnvelope {
  claims?: RawClaim[];
}

export async function apiExtractClaims(itemTexts: string[]): Promise<RawClaim[]> {
  const res = await fetch(`${API_BASE}/claims/extract`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ item_texts: itemTexts }),
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: `Claim extraction error: ${res.status}` }));
    throw new Error(error.detail ?? `Claim extraction error: ${res.status}`);
  }
  const data = (await res.json()) as RawClaim[] | RawClaimsEnvelope;
  return Array.isArray(data) ? data : data.claims ?? [];
}

// ---------------------------------------------------------------------------
// Artifact generation / revision
// ---------------------------------------------------------------------------

export interface ArtifactSectionRaw {
  heading: string;
  body: string;
  basis_notes?: string[];
}

export interface ArtifactApiResponse {
  title: string;
  sections: ArtifactSectionRaw[];
  basis_notes: string[];
}

function normalizeArtifactSections(sections: ArtifactSectionRaw[]): ArtifactSectionRaw[] {
  return sections.map((section) => ({
    ...section,
    basis_notes: normalizeBasisNotes(section.basis_notes),
  }));
}

export async function apiGenerateArtifact(
  artifactType: string,
  chatSummary: string,
  contextItems: string[],
  acceptedClaimTexts: string[],
): Promise<ArtifactApiResponse> {
  const res = await fetch(`${API_BASE}/artifacts/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      artifact_type: artifactType,
      chat_summary: chatSummary,
      context_items: contextItems,
      accepted_claims: acceptedClaimTexts,
    }),
  });
  if (!res.ok) throw new Error(`Artifact generate error: ${res.status}`);
  const data = (await res.json()) as {
    title: string;
    sections: ArtifactSectionRaw[];
    basis_notes: string | string[];
  };
  return {
    title: data.title,
    sections: normalizeArtifactSections(data.sections),
    basis_notes: normalizeBasisNotes(data.basis_notes),
  };
}

export async function apiReviseArtifact(
  artifactTitle: string,
  artifactSections: ArtifactSectionRaw[],
  artifactType: string,
  instruction: string,
  contextItems: string[],
): Promise<ArtifactApiResponse> {
  const res = await fetch(`${API_BASE}/artifacts/revise`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      artifact_title: artifactTitle,
      artifact_sections: artifactSections,
      artifact_type: artifactType,
      instruction,
      context_items: contextItems,
    }),
  });
  if (!res.ok) throw new Error(`Artifact revise error: ${res.status}`);
  const data = (await res.json()) as {
    title: string;
    sections: ArtifactSectionRaw[];
    basis_notes: string | string[];
  };
  return {
    title: data.title,
    sections: normalizeArtifactSections(data.sections),
    basis_notes: normalizeBasisNotes(data.basis_notes),
  };
}
