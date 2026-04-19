# Sprint 1 Implementation Breakdown

Status: draft
Scope: workbench

## Purpose

This document maps the first Spike03 tickets directly onto the current codebase in `spikes/spike01/app/`.

It is meant to turn Sprint 1 from planning intent into concrete implementation slices with explicit code anchors, dependencies, and validation paths.

## Scope

Covered tickets:

- [spike-ticket-01-durable-project-item-store.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-01-durable-project-item-store.md)
- [spike-ticket-02-ingest-job-and-status-model.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-02-ingest-job-and-status-model.md)
- [spike-ticket-03-source-refresh-and-purge-semantics.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-03-source-refresh-and-purge-semantics.md)
- [spike-ticket-c01-multi-stage-claim-extraction.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-c01-multi-stage-claim-extraction.md)

## Current Code Anchors

Primary backend anchor:

- [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py)

Primary frontend anchors:

- [spikes/spike01/app/web/src/useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts)
- [spikes/spike01/app/web/src/App.tsx](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/App.tsx)
- [spikes/spike01/app/web/src/api.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/api.ts)
- [spikes/spike01/app/web/src/types.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/types.ts)

## High-Level Assessment

Sprint 1 is not mostly UI work.

Sprint 1 also must not redesign the current Spike02 workspace shell.

The active user-facing baseline to preserve is:

- one main project chat
- tabbed side panel for Context, Findings, Drafts, Chats, and Linked Projects
- explicit focus and scope signaling
- explicit attach versus ephemeral external evidence handling

The main job is to replace the current split truth model:

- server owns stateless helper endpoints and some in-memory search state
- browser owns projects, items, Thought Streams, claims, artifacts, and attached evidence state

That means the first safe implementation sequence is:

1. backend data model and storage boundary
2. minimal backend project and item APIs
3. frontend migration from local-only items to server-backed items
4. derive and embed job state introduction
5. refresh and purge rules
6. only then claim extraction refactor on top of the new basis

## Sprint 1 Go Scope

Sprint 1 starts with the following fixed planning decisions:

1. persist `Project`, `ProjectWorkspace`, `ThoughtStream`, `SourceRecord`, `SourceRevision`, `SourceAttachment`, and job records now
2. defer durable `WorkspaceClaim` and `WorkspaceArtifact` persistence to a later slice
3. keep web search result sessions transitional unless the user explicitly attaches evidence
4. create a fresh `SourceRevision` for every explicit external-evidence attach

This keeps the Sprint 1 cut implementable without forcing a simultaneous migration of the entire review and draft model.

## T01 Durable Project Item Store

### Current State

Project items are created and mutated in:

- [spikes/spike01/app/web/src/useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts)

Key functions:

- `addFileItem`
- `addClipboardItem`
- `setItemIncluded`
- `setItemPriority`
- `removeItem`
- `updateItemDerivedForms`

Persistence currently happens only through browser localStorage in the same file.

### Target State

The server should become the source of truth for at least:

- projects
- project workspace metadata
- Thought Streams for the current project chat surface
- project items
- source metadata
- attached evidence references

The frontend should cache and edit these through API calls rather than owning the canonical records itself.

### Concrete Work Packages

1. Define minimal backend models inside a new module boundary or a first extraction from [main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py):
project, project item, source reference, and item status metadata.

2. Introduce durable storage for those models.
For Sprint 1, a lightweight file-backed or SQLite-backed repository is acceptable if it is explicit and replaceable.

3. Add minimal backend endpoints:
- create project
- list projects
- get project workspace summary
- list and update Thought Streams for one project
- create item
- update item include or priority state
- delete item
- list items per project

4. Extend frontend API layer in [api.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/api.ts) with typed project and item CRUD functions.

5. Refactor [useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts) so item creation and mutation stop writing canonical item data only into local state.

6. Keep local state temporarily as UI cache, but stop using it as the only durable item store.

7. Keep the current Spike02 shell, side-panel tabs, and main-chat affordances stable while the truth source moves server-side.

### Risks

- trying to migrate claims, artifacts, Thought Streams, and items all at once will make Sprint 1 too large
- leaving attached web evidence out of the durable model will create a second source-truth problem immediately

Mitigation:

- Thought Stream identity is in scope now because the current project-centric workspace depends on it
- claim and artifact persistence remain explicitly out of scope for this sprint

### Validation

- create file item, reload app, confirm item survives
- switch project, reload app, confirm item mapping is correct
- delete item, reload app, confirm deletion persists

## T02 Ingest Job And Status Model

### Current State

The current UI flow in [spikes/spike01/app/web/src/App.tsx](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/App.tsx) performs:

1. `/ingest/file`
2. `/context/derive`
3. `/context/embed`

This is chained directly in `handleFileExtracted` and represented only through lightweight item fields like `vectorStatus`.

### Target State

Ingest-related work should be tracked through explicit backend job records so the system can expose pending, failed, stale, and retried work.

For explicit external evidence, the same job model should apply only after attach.
Ephemeral web-search use remains outside the durable job model for Sprint 1.

### Concrete Work Packages

1. Define a job model with at least:
- `id`
- `projectId`
- `itemId`
- `kind` (`ingest`, `derive`, `embed`, `refresh`)
- `status` (`queued`, `running`, `succeeded`, `failed`, `stale`)
- timestamps
- error summary

2. Add backend endpoints to create, inspect, and retry jobs.

3. Change ingest flow so backend creates the source item first, then runs derive and embed as tracked operations.

3a. For attached external evidence, create or resolve the `SourceRecord`, create a fresh `SourceRevision`, then enqueue derive and embed work from that snapshot.

4. Replace the frontend assumption that `vectorStatus` alone is enough to represent index state.

5. Add UI mapping in [useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts) and [types.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/types.ts) for job-backed status.

6. Keep the current user experience lightweight: status chips or item status rows are enough for Sprint 1.

### Risks

- introducing asynchronous jobs without a durable item model first will produce orphaned work
- trying to add a full queueing system now is unnecessary scope expansion

### Validation

- upload file, observe job lifecycle
- simulate failure, observe persisted failure state
- retry failed job, observe recovery

## T03 Source Refresh And Purge Semantics

### Current State

Derived forms and vector outputs are updated ad hoc in:

- [spikes/spike01/app/web/src/useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts)

There is no durable notion of stale, superseded, or purged state.

### Target State

Source changes should drive an explicit lifecycle for:

- source record
- abstract
- chunks
- vector/index status
- retrieval eligibility

### Concrete Work Packages

1. Introduce lifecycle fields in the backend model for source and derived forms.

2. Decide versioning behavior:
- either overwrite plus stale markers
- or versioned derived forms with one active revision

3. Add backend operations for:
- refresh source
- mark derived forms stale
- purge source and dependent forms from active retrieval

4. Adjust retrieval logic in [main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py) so stale or purged items are not silently used.

5. Add frontend visibility for stale state.

### Risks

- implementing refresh behavior only in UI state will recreate the same durability problem under a different name
- purging vectors without purging derived metadata will leave misleading traces

### Validation

- modify item source, confirm stale state appears
- rerun derive/embed, confirm new active state replaces stale one
- purge source, confirm resolver stops returning it

## C01 Multi-Stage Claim Extraction

### Current State

Claim extraction is currently a one-pass endpoint in [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py), while claim state is stored in the frontend workspace in [spikes/spike01/app/web/src/useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts).

### Target State

Claim extraction should become a staged pipeline that consumes stronger source and provenance data from T01 to T03.

### Concrete Work Packages

1. Isolate the current claim extraction prompt and result shaping out of `main.py` into a dedicated claim-processing boundary.

2. Split extraction into explicit internal phases:
- source selection or evidence selection
- candidate statement extraction
- decomposition or rewriting into standalone claims
- type assignment and evidence binding

3. Introduce intermediate debug output or trace objects during the spike so quality can be inspected.

4. Ensure evidence binding references durable item IDs and later durable locators rather than only flat item indexes.

5. Keep the current frontend review UI stable while changing the backend extraction contract behind it.

### Risks

- starting C01 before T01 exists will lock claim extraction to weak provenance again
- trying to solve contradiction and relation inference inside C01 will bloat the scope

### Validation

- compare one-pass output with staged output on the same corpus
- check whether evidence refs remain valid after persistence changes
- confirm review UI still works with staged outputs

## Recommended Sprint 1 Order

1. Extract minimal backend repository and model boundary.
2. Implement T01 project, Thought Stream, source, and item persistence APIs.
3. Implement T02 job model for derive and embed.
4. Implement T03 stale and purge lifecycle.
5. Start C01 only after the above creates a stable source and provenance basis.

## Suggested Code Seams To Introduce Early

Backend seam candidates:

- `project_store` or `workspace_store`
- `ingest_service`
- `derive_service`
- `embedding_service`
- `resolver_service`
- `claim_service`

Frontend seam candidates:

- API-backed workspace loading separated from transient UI state
- item status model separated from vector-only status
- job polling or refresh helper separated from main pane logic

## Minimum Validation Bar For Sprint 1

Sprint 1 should not be considered complete unless all of the following are true:

- a project item survives browser reload because backend persistence exists
- derive and embed work can be inspected as explicit statusful operations
- source refresh can make derived data stale and recovery is visible
- claim extraction can name durable evidence references from the new source basis