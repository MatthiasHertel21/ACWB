# Spike Ticket 02: Ingest Job And Status Model

Status: draft
Scope: workbench

## Purpose

Replace inline fire-and-forget ingest, derive, and embed flows with explicit job state so long-running or failing work becomes inspectable, retryable, and recoverable.

## Related Step

- [step-01-knowledge-source-and-ingest-backbone.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-knowledge-source-and-ingest-backbone.md)

## Related Sprint

- [spike-sprint-01-durable-ingest-and-source-lifecycle.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-durable-ingest-and-source-lifecycle.md)

## Baseline Gap

The current app chains `ingest -> derive -> embed` directly from the UI in [App.tsx](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/App.tsx) without persisted job state, retry policy, or backend visibility.

## User Or Reviewer Outcome

Reviewers can inspect whether a source is pending ingest, deriving context forms, embedding, completed, or failed, and can retry failed work without recreating the item from scratch.

## In Scope

- job model for ingest, derive, embed, refresh, and retry
- persisted job status and timestamps
- minimal polling or refresh contract for job state
- failure payloads legible enough for debugging and UI messaging
- UI mapping from current `vectorStatus`-style booleans toward job-backed status

## Out Of Scope

- full distributed queue infrastructure
- scheduler or cron-driven batch indexing
- final production worker topology

## Implementation Notes

- keep the initial implementation simple; one durable job table plus synchronous execution wrapped as tracked jobs is acceptable for the spike
- ensure jobs can represent both source-level and item-level work
- job states should at least include `queued`, `running`, `succeeded`, `failed`, and `stale`
- the UI should not need to understand backend internals beyond status, progress, and retry affordance

## Technical Questions

1. Which operations must become jobs in Sprint 1, and which can stay inline temporarily?
2. How should failed embedding work interact with retrieval eligibility?
3. What is the minimum job payload needed to support later observability and eval work?

## Verification Path

- upload a file and confirm ingest, derive, and embed statuses can be inspected separately
- force a failure path and confirm the failure is visible and retryable
- refresh the app and confirm job history remains queryable

## Evidence To Capture

- proposed job schema and state transitions
- example UI states for pending, failed, and retried work
- recommendation on whether a separate worker process is needed in a later wave