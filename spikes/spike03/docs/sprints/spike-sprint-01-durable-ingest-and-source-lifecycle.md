# Spike Sprint 01: Durable Ingest And Source Lifecycle

Status: draft
Scope: workbench

## Purpose

Replace frontend-local source truth and inline best-effort ingest with a durable source and job lifecycle.

## Spike Step

- [step-01-knowledge-source-and-ingest-backbone.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-knowledge-source-and-ingest-backbone.md)

## Hypotheses

1. Productizing ingest starts with making Project Items and derived forms durable server-side objects.
2. Ingest and vector preparation need explicit job states instead of synchronous fire-and-forget UI flows.
3. Refresh and purge semantics must be defined before later traceability layers can be trusted.

## In Scope

- persistent source record model
- persistent project and Thought Stream identity needed by the current project-centric workspace
- ingest and derive job state machine
- vector readiness and failure state model
- source refresh and purge semantics
- explicit attach-to-source promotion for external evidence

## Out Of Scope

- final connector ecosystem
- advanced retrieval ranking
- claim review semantics
- durable persistence for `WorkspaceClaim` and `WorkspaceArtifact`
- hidden persistence of ephemeral web search sessions

## Planned Tickets

- T01 Durable Project Item Store
- T02 Ingest Job And Status Model
- T03 Source Refresh And Purge Semantics

## Success Criteria

- project items no longer depend on localStorage as the only source of truth
- current project chat or Thought Stream identity survives reload on backend-owned records
- ingest and derive states are queryable and recoverable
- refresh and delete behavior is explicit for chunks and embeddings
- explicit attach of external evidence creates durable source state without making ephemeral search implicitly persistent

## Failure Signals

- source truth remains split between client-only and server-only state
- jobs cannot be resumed or inspected after failure
- refresh behavior can silently leave stale derived forms in place