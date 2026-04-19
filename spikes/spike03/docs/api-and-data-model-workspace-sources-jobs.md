# API And Data Model: Workspace, Sources, Derived Forms, And Jobs

Status: draft
Scope: workbench

## Purpose

This document turns the target architecture into a more operational planning artifact for T01 through T03.

It defines the minimum product-facing records and API boundaries needed before implementation starts.

## Design Rules

1. The server owns canonical workspace state.
2. Source truth stays separate from derived forms and vector state.
3. Jobs coordinate ingest and indexing work instead of hiding it behind synchronous endpoint behavior.
4. The model must preserve explicit attach and inspectable resolver behavior from Spike02.

## Core Records

### Project

Purpose:

- durable top-level workspace identity

Minimum fields:

- `project_id`
- `title`
- `description`
- `created_at`
- `updated_at`
- `status`

### ProjectWorkspace

Purpose:

- user-facing workspace state for one project

Minimum fields:

- `project_id`
- `active_focus`
- `main_chat_id`
- `workspace_state_version`
- `updated_at`

### ThoughtStream

Purpose:

- durable record of the validated Spike02 thought-stream surface

Minimum fields:

- `thought_stream_id`
- `project_id`
- `title`
- `rolling_summary`
- `status`
- `updated_at`

### ThoughtTurn

Purpose:

- individual turn record inside a thought stream

Minimum fields:

- `thought_turn_id`
- `thought_stream_id`
- `role`
- `body`
- `created_at`

### SourceRecord

Purpose:

- durable identity of a source independent from one extracted revision

Minimum fields:

- `source_id`
- `source_kind` with at least `pasted_text`, `uploaded_file`, `attached_web_result`
- `origin_uri` when available
- `created_at`
- `updated_at`
- `status`

### SourceRevision

Purpose:

- concrete content snapshot for a source at a point in time

Minimum fields:

- `source_revision_id`
- `source_id`
- `revision_number`
- `mime_type`
- `content_hash`
- `ingest_metadata`
- `extraction_warnings`
- `created_at`
- `status`

### SourceAttachment

Purpose:

- record how a source is attached into a project workspace

Minimum fields:

- `source_attachment_id`
- `project_id`
- `source_id`
- `attachment_role` with at least `project_item`, `attached_evidence`
- `attached_by`
- `attached_at`
- `status`

### DerivedFormSet

Purpose:

- lifecycle container for all derived outputs tied to one source revision and one derivation strategy

Minimum fields:

- `derived_form_set_id`
- `source_revision_id`
- `derivation_strategy_version`
- `status` with at least `pending`, `ready`, `stale`, `superseded`, `failed`
- `created_at`
- `updated_at`

### AbstractRecord

Purpose:

- compact derived representation for resolver and review use

Minimum fields:

- `abstract_id`
- `derived_form_set_id`
- `body`
- `locator_summary`
- `created_at`

### ChunkRecord

Purpose:

- retrievable evidence slice with provenance

Minimum fields:

- `chunk_id`
- `derived_form_set_id`
- `chunk_kind` with at least `text`, `section`, `table_slice`, `ocr_text`, `html_block`
- `body`
- `locator`
- `position_index`
- `quality_flags`
- `created_at`

### LocatorRecord

Purpose:

- normalized locator description shared across formats

Minimum fields:

- `locator_id`
- `source_revision_id`
- `locator_type`
- `locator_payload`
- `display_label`

### JobRecord

Purpose:

- durable operational record for ingest and indexing work

Minimum fields:

- `job_id`
- `job_kind`
- `target_type`
- `target_id`
- `status`
- `requested_at`
- `started_at`
- `finished_at`
- `failure_reason`
- `requested_by`

### JobAttempt

Purpose:

- retry and failure history for a job

Minimum fields:

- `job_attempt_id`
- `job_id`
- `attempt_number`
- `status`
- `error_code`
- `error_detail`
- `started_at`
- `finished_at`

## Core Relationships

1. `Project` has one `ProjectWorkspace`
2. `ProjectWorkspace` has many `ThoughtStream`s and `SourceAttachment`s
3. `SourceAttachment` points to one `SourceRecord`
4. `SourceRecord` has many `SourceRevision`s
5. `SourceRevision` has many `DerivedFormSet`s over time
6. `DerivedFormSet` contains `AbstractRecord`s, `ChunkRecord`s, and locator references
7. `JobRecord`s target projects, sources, source revisions, or derived form sets

## Minimal API Boundary

### Projects

- `GET /projects`
- `POST /projects`
- `GET /projects/{projectId}`
- `GET /projects/{projectId}/workspace`

Purpose:

- load canonical workspace shell state without treating browser cache as source of truth

### Thought Streams

- `GET /projects/{projectId}/thought-streams`
- `POST /projects/{projectId}/thought-streams`
- `POST /thought-streams/{thoughtStreamId}/turns`
- `POST /thought-streams/{thoughtStreamId}/summaries`

Purpose:

- preserve Spike02 thought-stream UX while moving persistence server-side

### Sources And Attachments

- `POST /projects/{projectId}/items`
- `PATCH /projects/{projectId}/items/{itemId}`
- `DELETE /projects/{projectId}/items/{itemId}`
- `POST /projects/{projectId}/items/{itemId}/attach-web-result`
- `GET /projects/{projectId}/items/{itemId}`

Purpose:

- handle project items and explicit evidence attachment as durable source operations

### Derived Forms

- `GET /projects/{projectId}/items/{itemId}/derived`
- `POST /projects/{projectId}/items/{itemId}/refresh`
- `POST /projects/{projectId}/items/{itemId}/purge`

Purpose:

- inspect source-derived outputs and trigger controlled lifecycle actions

### Jobs

- `POST /jobs`
- `GET /jobs/{jobId}`
- `POST /jobs/{jobId}/retry`
- `GET /projects/{projectId}/jobs`

Purpose:

- give ingest, derivation, embedding, refresh, and purge work a durable execution surface

## Planning Notes On API Behavior

### Create Project Item

Expected behavior:

1. persist or resolve a `SourceRecord`
2. create `SourceAttachment` for the project
3. enqueue initial jobs based on source kind
4. return accepted state plus job references rather than pretending all work is already complete

### Refresh Project Item

Expected behavior:

1. create or resolve the next `SourceRevision` if the source changed
2. mark prior derived forms stale or superseded
3. enqueue fresh derive and embedding jobs
4. keep prior traces available for history but not for active retrieval

### Purge Project Item

Expected behavior:

1. deactivate the live attachment
2. remove active retrieval eligibility from linked derived forms
3. leave history policy explicit rather than implicit deletion

## Sprint 01 Planning Decisions

The following decisions are fixed for implementation start:

1. `WorkspaceClaim` and `WorkspaceArtifact` are not part of the first persistence cut.
The Sprint 01 durable model covers `Project`, `ProjectWorkspace`, `ThoughtStream`, `SourceRecord`, `SourceRevision`, `SourceAttachment`, and `JobRecord` first.
Claim and artifact persistence may follow only after source, revision, and job semantics are stable.

2. web search session state remains transitional during Sprint 01.
Search requests and result lists may stay request-scoped or browser-scoped, but explicitly attached web evidence must cross into the durable source model immediately through `SourceRecord`, `SourceRevision`, and `SourceAttachment`.

3. attaching external evidence always creates a fresh `SourceRevision` snapshot.
`SourceRecord` may still resolve to the same canonical source identity by URI, but each explicit attach creates a new revision so retrieval traces, evidence binding, and later review can point to a stable snapshot rather than to a mutable remote resource.

## Acceptance Criteria

This planning document is sufficient when:

1. T01 through T03 can reference concrete record identities instead of vague state buckets
2. the later implementation can separate workspace truth, source truth, derived forms, and job coordination cleanly
3. explicit attach behavior and Thought Streams remain preserved in the future API boundary