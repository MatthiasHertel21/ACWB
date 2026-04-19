// Domain types for spike01 / spike02.
// All types here are spike-local and not production contracts.
// See implementation-boundary.md for promotion rules.

// ---------------------------------------------------------------------------
// Spike structure
// ---------------------------------------------------------------------------

export interface SpikeStep {
  id: string;
  title: string;
  summary: string;
}

// ---------------------------------------------------------------------------
// Project context (Step 01 + Spike02 T05 / T16 extensions)
// ---------------------------------------------------------------------------

export type ItemType = 'file' | 'clipboard';
export type Priority = 'high' | 'normal' | 'low';
export type VectorStatus = 'none' | 'pending' | 'ready' | 'error';

export interface ContextChunk {
  id: string;
  itemId: string;
  index: number;
  text: string;
  tokenEstimate?: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  type: ItemType;
  priority: Priority;
  provenance: string;
  included: boolean;
  description: string;
  content?: string;
  // Spike02 T05 — derived forms
  abstract?: string;
  chunks?: ContextChunk[];
  chunkCount?: number;
  vectorStatus?: VectorStatus;
  lastDerivedAt?: string;
  // Spike02 T16 — file ingest metadata
  mimeType?: string;
  fileName?: string;
  byteSize?: number;
  createdAt?: string;
}

// ---------------------------------------------------------------------------
// Spike02 T01 — Thought Stream model
// ---------------------------------------------------------------------------

export interface Fragment {
  id: string;
  turnId: string;
  text: string;
  pinnedAt: string;
}

export interface PatternHint {
  id: string;
  label: string;
  confidence: number;
  sourceFragmentIds: string[];
}

export interface ThoughtTurn {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  basisItemIds: string[];
  contextPackageId?: string;
  timestamp: string;
}

export interface ThoughtStream {
  id: string;
  label: string;
  createdAt: string;
  updatedAt: string;
  turns: ThoughtTurn[];
  rollingSummary: string;
  currentFocus: string;
  unresolvedQuestions: string[];
  pinnedFragments: Fragment[];
  patternHints: PatternHint[];
}

// Legacy alias — keeps Spike01 code compiling during migration
export type ChatTurn = ThoughtTurn & { content: string };

export interface Project {
  id: string;
  title: string;
  status: string;
  summary: string;
  items: ProjectItem[];
}

export interface ProjectListEntry {
  id: string;
  title: string;
  status: string;
  summary: string;
  createdAt: string;
  updatedAt?: string;
  lastOpenedAt?: string;
  // Live stats — populated for the active project; stored for inactive ones
  itemCount?: number;
  claimCount?: number;
  artifactCount?: number;
  chatCount?: number;
}

// ---------------------------------------------------------------------------
// Spike02 T07 — Context Resolver schema
// ---------------------------------------------------------------------------

export interface ContextRequestItem {
  itemId: string;
  title: string;
  sourceText: string;
  abstract?: string;
  chunks?: ContextChunk[];
}

export interface ContextRequest {
  consumer: 'chat' | 'artifact';
  thoughtStreamId?: string;
  items: ContextRequestItem[];
  budgetTokens?: number;
  queryHint?: string;
}

export interface ContextPackageEntry {
  itemId: string;
  title: string;
  representation: 'source' | 'abstract' | 'chunk';
  text: string;
  reason: string;
}

export interface ContextPackage {
  id: string;
  consumer: 'chat' | 'artifact';
  thoughtStreamId?: string;
  entries: ContextPackageEntry[];
  rationale: string;
  totalTokenEstimate: number;
  resolutionMode: 'heuristic' | 'embedding' | 'mixed';
}

// ---------------------------------------------------------------------------
// Spike02 T11 — Web search
// ---------------------------------------------------------------------------

export interface WebResult {
  id: string;
  url: string;
  title: string;
  snippet: string;
  fetchStatus: 'not-fetched' | 'fetched' | 'failed';
  fetchedContent?: string;
  attachedAt?: string;
}

export interface WebSearchSession {
  id: string;
  query: string;
  createdAt: string;
  results: WebResult[];
  attachedResultIds: string[];
}

export type JobStatus = 'queued' | 'running' | 'completed' | 'error';

export interface JobRecord {
  id: string;
  kind: string;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
  itemId?: string;
  sourceRevisionId?: string;
  detail: string;
}

// ---------------------------------------------------------------------------
// Claims (Step 02)
// ---------------------------------------------------------------------------

export type ClaimType =
  | 'requirement'
  | 'decision'
  | 'assumption'
  | 'risk'
  | 'open-question';

export type ClaimReviewState = 'candidate' | 'accepted' | 'dismissed';

export type ClaimRelationType = 'supports' | 'contradicts' | 'relates-to';

export interface ClaimEvidenceRef {
  itemId: string;
  excerpt: string;
}

export interface ClaimRelation {
  targetClaimId: string;
  relationType: ClaimRelationType;
}

export interface Claim {
  id: string;
  text: string;
  type: ClaimType;
  reviewState: ClaimReviewState;
  evidence: ClaimEvidenceRef[];
  relations: ClaimRelation[];
}

// ---------------------------------------------------------------------------
// Artifacts (Step 03)
// ---------------------------------------------------------------------------

// ArtifactType decision recorded as Entry Condition in sprint-05
// and step-03-chat-to-artifact-generation.md.
export type ArtifactType = 'concept-note' | 'decision-record';

export interface ArtifactSection {
  heading: string;
  body: string;
  basisNotes?: string[];
}

export interface ArtifactBasisRef {
  itemId?: string;
  claimId?: string;
  excerpt?: string;
}

export interface Artifact {
  id: string;
  type: ArtifactType;
  title: string;
  sections: ArtifactSection[];
  basis: ArtifactBasisRef[];
  createdAt: string;
}

// ---------------------------------------------------------------------------
// LLM configuration (UI-editable, synced to server /llm/config)
// ---------------------------------------------------------------------------

export type LLMProvider = 'openai' | 'gemini' | 'ollama';

export interface LLMConfig {
  provider: LLMProvider;
  model: string;
  apiKey: string;
  baseUrl: string;
}
