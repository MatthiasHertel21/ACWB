# Target Architecture: Workspace Store, Source Records, And Jobs

Status: draft
Scope: workbench

## Purpose

This document defines the concrete target architecture for the first Spike03 foundation work.

It focuses on three connected concerns:

1. durable workspace and source persistence
2. separation between source truth, derived forms, and vector state
3. explicit ingest and indexing job lifecycle

## Design Goal

Preserve the validated Spike02 user model while replacing the spike-local storage and service assumptions underneath it.

The user should still recognize:

- project-centric workspace shell
- Thought Streams and rolling summaries
- explicit attach behavior for external evidence
- context resolver and claim review surfaces

But the underlying system should no longer depend on browser localStorage as the canonical truth.

## Current Problem

Today the system splits truth across three weak layers:

- browser localStorage for projects, items, Thought Streams, claims, artifacts, and search sessions
- in-process server memory for web search sessions
- ad hoc Chroma persistence for embeddings with no explicit contract model

This makes product-grade traceability, retry, refresh, and explanation fragile.

## Proposed Architecture

### Layer 1: Workspace Store

The Workspace Store is the durable product-facing state layer.

It owns:

- `Project`
- `ProjectWorkspace`
- `ThoughtStream`
- `ThoughtTurn`
- `WorkspaceArtifact`
- `WorkspaceClaim`
- attached evidence references

In the full target state, this layer owns the full workspace object set above.
In the Sprint 01 implementation cut, `WorkspaceArtifact` and `WorkspaceClaim` may remain outside the first persistence slice while `Project`, `ProjectWorkspace`, `ThoughtStream`, and attached evidence references move first.

This is the state that currently lives largely in [useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts).

The key design rule is:

- the browser may cache workspace state
- the server owns canonical workspace records

### Layer 2: Source Store

The Source Store owns all durable source material that can later produce derived forms.

Core entities:

- `SourceRecord`
- `SourceRevision`
- `SourceAttachment`

`SourceRecord` should represent the durable identity of a source item.
Examples:

- pasted text promoted into project context
- uploaded file
- explicitly attached web result

`SourceRevision` should represent the actual content snapshot and metadata for a point in time.
Examples:

- original text body
- mime type
- extraction metadata
- extraction quality warnings

`SourceAttachment` should represent how a source is connected into a project workspace.
This matters because the same underlying source identity may later be reusable or linked differently.

### Layer 3: Derived Form Store

Derived forms are operational outputs computed from source revisions.

They are not source truth.

Core entities:

- `AbstractRecord`
- `ChunkRecord`
- `LocatorRecord`
- `DerivedFormSet`

Each derived form set should be tied to:

- one source revision
- one derivation strategy version
- one status lifecycle

This allows the system to mark derived forms stale or superseded without mutating the source identity itself.

### Layer 4: Vector Store Contract

Vector data should remain an operational index, not the primary record system.

Core entities:

- `EmbeddingContract`
- `VectorCollectionRef`
- `EmbeddingRecord`

`EmbeddingContract` should include at least:

- provider
- model id
- dimension
- preprocessing or chunking strategy version

`VectorCollectionRef` should bind one collection to one contract.

`EmbeddingRecord` should bind one chunk record to one contract and one collection.

This prevents the current failure mode where incompatible vector dimensions can end up in the same effective collection.

### Layer 5: Job Store

Jobs are the operational coordination layer for ingest and indexing.

Core entities:

- `JobRecord`
- `JobAttempt`
- `JobTargetRef`

Recommended minimum job kinds:

- `ingest_source`
- `extract_source`
- `derive_forms`
- `embed_chunks`
- `refresh_source`
- `purge_source`

Recommended minimum job statuses:

- `queued`
- `running`
- `succeeded`
- `failed`
- `stale`
- `canceled`

## Core Data Relationships

Recommended relationship shape:

1. `Project` owns a `ProjectWorkspace`
2. `ProjectWorkspace` references `SourceAttachment` items
3. `SourceAttachment` points to a `SourceRecord`
4. `SourceRecord` has one or more `SourceRevision`s
5. `SourceRevision` produces one or more `DerivedFormSet`s
6. `DerivedFormSet` contains `AbstractRecord`s and `ChunkRecord`s
7. `ChunkRecord`s may have `EmbeddingRecord`s under one `EmbeddingContract`
8. `JobRecord`s target source records, source revisions, or derived form sets

## Minimal API Boundary

### Workspace APIs

- `GET /projects`
- `POST /projects`
- `GET /projects/{id}`
- `GET /projects/{id}/workspace`

### Source APIs

- `POST /projects/{id}/items`
- `PATCH /projects/{id}/items/{itemId}`
- `DELETE /projects/{id}/items/{itemId}`
- `POST /projects/{id}/items/{itemId}/attach-web-result`

### Job APIs

- `POST /jobs`
- `GET /jobs/{jobId}`
- `POST /jobs/{jobId}/retry`
- `GET /projects/{id}/jobs`

### Derived Form APIs

- `GET /projects/{id}/items/{itemId}/derived`
- `POST /projects/{id}/items/{itemId}/refresh`
- `POST /projects/{id}/items/{itemId}/purge`

The initial spike can keep some of these behind internal service calls, but this is the boundary the code should be moving toward.

## Recommended Module Seams

Even if the first implementation remains lightweight, the code should start separating responsibilities now.

Backend module seams:

- `workspace_store`
- `source_store`
- `job_store`
- `ingest_service`
- `derive_service`
- `embedding_service`
- `resolver_service`
- `claim_service`

Frontend module seams:

- `workspace_api`
- `source_api`
- `job_api`
- `workspace_cache`
- `job_status_adapter`

## Lifecycle Rules

### Source Edit

When a source changes:

1. create new `SourceRevision`
2. mark prior active `DerivedFormSet` as `stale` or `superseded`
3. enqueue new derive and embed jobs
4. exclude stale vectors from active retrieval unless explicit fallback policy is enabled

### Source Delete

When a source is deleted from the active workspace:

1. remove or deactivate `SourceAttachment`
2. mark linked derived forms and vectors as inactive for live retrieval
3. retain historical references only if needed for trace history

### Attach External Evidence

When a web result is explicitly attached:

1. persist or resolve a `SourceRecord` for the attached result or fetched content snapshot
2. always create a fresh `SourceRevision` snapshot for the explicit attach
3. create project attachment for that source revision
4. run the same derive and embed lifecycle as uploaded files

This keeps explicit attach behavior intact while moving it into the durable source model.

## What Should Not Happen

- chunks should not be treated as canonical source truth
- embeddings should not be the only indicator that a source is usable
- browser localStorage should not be the only durable record of project items or Thought Streams
- attached web evidence should not bypass the same provenance and lifecycle rules as uploaded files
- claim extraction should not bind evidence to transient array indexes when durable source ids exist

## Suggested Sprint 1 Cut

The smallest credible Sprint 1 cut is:

1. backend persistence for projects, project workspace state, and Thought Stream identity
2. source and source-revision model, including explicit attached external evidence snapshots
3. lightweight job model for derive and embed
4. frontend reads and writes item truth through backend APIs
5. current Spike02 workspace shell remains intact

That is enough to unlock later provenance, vector contract, and claim work.

## Deferred But Expected Later

- durable persistence for the full claim layer
- durable persistence for artifact revision history
- richer trace query APIs
- production worker topology
- multi-user permissions and audit model