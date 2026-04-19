# Entity Relationship Diagram: Workspace, Sources, Derived Forms, And Jobs

Status: draft
Scope: workbench

## Purpose

This diagram translates the planning data model into a compact visual reference for T01 through T03 and for the dependent claim tickets that rely on source revision and derived-form identity.

## Mermaid

```mermaid
erDiagram
    Project ||--|| ProjectWorkspace : owns
    Project ||--o{ ThoughtStream : contains
    ThoughtStream ||--o{ ThoughtTurn : records
    Project ||--o{ SourceAttachment : connects
    SourceRecord ||--o{ SourceRevision : snapshots
    SourceRecord ||--o{ SourceAttachment : attached_in
    SourceRevision ||--o{ DerivedFormSet : produces
    SourceRevision ||--o{ LocatorRecord : locates
    DerivedFormSet ||--o{ AbstractRecord : contains
    DerivedFormSet ||--o{ ChunkRecord : contains
    JobRecord ||--o{ JobAttempt : retries

    Project {
        string project_id
        string title
        string status
    }
    ProjectWorkspace {
        string project_id
        string active_focus
        string workspace_state_version
    }
    ThoughtStream {
        string thought_stream_id
        string project_id
        string status
    }
    ThoughtTurn {
        string thought_turn_id
        string thought_stream_id
        string role
    }
    SourceRecord {
        string source_id
        string source_kind
        string status
    }
    SourceRevision {
        string source_revision_id
        string source_id
        string mime_type
        string status
    }
    SourceAttachment {
        string source_attachment_id
        string project_id
        string source_id
        string attachment_role
    }
    DerivedFormSet {
        string derived_form_set_id
        string source_revision_id
        string derivation_strategy_version
        string status
    }
    AbstractRecord {
        string abstract_id
        string derived_form_set_id
    }
    ChunkRecord {
        string chunk_id
        string derived_form_set_id
        string chunk_kind
    }
    LocatorRecord {
        string locator_id
        string source_revision_id
        string locator_type
    }
    JobRecord {
        string job_id
        string job_kind
        string target_type
        string status
    }
    JobAttempt {
        string job_attempt_id
        string job_id
        string status
    }
```

## Reading Notes

- `SourceRecord` is the durable identity. `SourceRevision` is the changing content snapshot.
- `DerivedFormSet` groups the operational outputs derived from one revision under one strategy version.
- `SourceAttachment` keeps project-local attachment semantics separate from the source identity itself.
- `JobRecord` and `JobAttempt` model operational work and retries without making jobs the source of truth.

## Claim-Layer Relevance

The dependent claim track relies on this structure because claim quality and review signals need to reference:

- which source revision a claim depended on
- which derived-form type produced the evidence excerpt
- whether the evidence basis later became stale, superseded, or incomplete after refresh