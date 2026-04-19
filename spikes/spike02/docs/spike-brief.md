# Spike Brief: Spike 02 - Exploration Context Resolver

Status: draft
Scope: workbench

## Purpose

This spike tests whether Exploration Mode can evolve from a low-friction chat surface into a stateful, resolver-driven working context without introducing hidden structure pressure.

## Depends On

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)

## Goals

1. Validate a Thought Stream model that keeps exploration stateful without turning it into hidden project structure.
2. Validate multi-form context preparation based on source, abstract, and chunks.
3. Validate a small, explainable Context Resolver for chat and downstream artifact work.
4. Validate explicit external evidence usage through SearXNG search and fetch.

## Step Model

### Step 1: Thought Stream Core

Detailed plan:
- [step-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-01-thought-stream-core.md)

In scope:
- Thought Stream state model
- rolling summary
- recent-turn and pinned-fragment handling
- chat contract update for stream-aware requests

Out of scope:
- governed promotion or learning transfer
- multi-user collaboration semantics
- automatic artifact creation

### Step 2: Context Forms And Resolver

Detailed plan:
- [step-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-02-context-forms-and-resolver.md)

In scope:
- source, abstract, and chunk forms for Project Items
- minimal Context Request and Context Package schemas
- resolver-based selection for chat
- visible grounding rationale

Out of scope:
- final embedding vendor choice
- complex graph semantics
- opaque ranking or hidden retrieval behavior

### Step 3: External Evidence And Hardening

Detailed plan:
- [step-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-03-external-evidence-and-hardening.md)

In scope:
- SearXNG search adapter
- optional fetch of selected results
- explicit attach vs ephemeral use of web evidence
- contract tests and guardrail checks

Out of scope:
- automatic background web search
- implicit persistence of external evidence
- AgentCenter execution routing

### Step 4: File Ingest And Embeddings

Detailed plan:
- [step-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-04-file-ingest-and-embeddings.md)

In scope:
- text extraction for PDF, DOCX, XLS, and image files
- per-chunk embedding generation via LiteLLM (OpenAI or Gemini fallback)
- local ChromaDB vector store for spike-scoped retrieval
- embedding-based resolver ranking path alongside existing heuristic
- file upload UI in the context panel

Out of scope:
- persistent file storage
- chunking strategy changes
- production-grade multi-tenant vector infrastructure

## Exit Criteria

The spike is successful when it produces enough evidence to decide:

1. whether Thought Streams are the right persistence model for Exploration Mode
2. whether a resolver-driven context package improves chat quality and traceability
3. whether multi-form context preparation is worth the extra complexity
4. whether external search can be added without breaking Exploration Mode guardrails
5. whether binary file ingestion and real embeddings are worth the added infrastructure over the text-chunk baseline

## Follow-Up Decision

After the spike, each step should be classified as one of:
- promote toward MVP
- keep experimental and refine
- discard