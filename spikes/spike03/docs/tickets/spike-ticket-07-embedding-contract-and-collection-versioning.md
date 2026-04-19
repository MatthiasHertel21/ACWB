# Spike Ticket T07: Embedding Contract And Collection Versioning

Status: draft
Scope: workbench

## Purpose

Define the product-grade contract that governs embeddings, vector collections, and compatibility checks so model changes, dimension drift, and preprocessing changes cannot silently corrupt retrieval.

This ticket stays on planning level. It clarifies what the later implementation in Spike03 must enforce.

## Depends On

- [step-03-retrieval-vector-lifecycle-and-resolver-productization.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-retrieval-vector-lifecycle-and-resolver-productization.md)
- [spike-sprint-03-vector-lifecycle-and-retrieval-hardening.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-03-vector-lifecycle-and-retrieval-hardening.md)
- [target-architecture-workspace-store-and-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/target-architecture-workspace-store-and-jobs.md)
- [api-and-data-model-workspace-sources-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/api-and-data-model-workspace-sources-jobs.md)
- [spike-ticket-01-durable-project-item-store.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-01-durable-project-item-store.md)
- [spike-ticket-02-ingest-job-and-status-model.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-02-ingest-job-and-status-model.md)
- [spike-ticket-03-source-refresh-and-purge-semantics.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-03-source-refresh-and-purge-semantics.md)

## Problem

The current spike already showed the core failure mode: vector state can drift away from the active embedding model and still look superficially usable until indexing or retrieval breaks.

That is not a Chroma-specific issue. Any product-grade retrieval layer needs an explicit contract that answers:

1. which model produced this vector
2. which dimension it has
3. which preprocessing and chunking rules were applied
4. which collection is allowed to contain it
5. when existing vectors must be considered stale or incompatible

## Planning Questions

1. What fields define an `EmbeddingContract` strongly enough to prevent silent compatibility drift?
2. Should collection identity be derived, explicit, or both?
3. How should the system behave when a contract changes while older vectors still exist?
4. Which checks must run at write time, query time, and refresh time?
5. How should contract mismatch appear in job state, retrieval trace, and operator visibility?

## Proposed Contract Shape

Minimum `EmbeddingContract` fields:

- `contract_id`
- `provider`
- `model_id`
- `dimension`
- `preprocessing_version`
- `chunking_strategy_version`
- `distance_metric`
- `created_at`
- `status` with at least `active`, `deprecated`, `retired`

Recommended derived `collection_key` inputs:

- model id
- dimension
- preprocessing version
- chunking strategy version

Design rule:

- one vector collection may only contain vectors from one embedding contract

## Planned Semantics

### Write Semantics

- embedding jobs must resolve the active contract before they start
- the target collection must be selected from that contract
- if a collection already exists under that key but reports incompatible metadata, the job must fail loudly

### Query Semantics

- retrieval must resolve the contract that matches the eligible derived forms
- query embeddings must never be run against a collection with another contract
- if no compatible active contract exists, retrieval should fall back according to explicit resolver policy rather than implicit best effort

### Refresh Semantics

- changing model id, dimension, preprocessing version, or chunking strategy version creates a new contract
- the prior contract becomes `deprecated` until re-embedding coverage reaches the threshold defined by T08
- stale vectors stay inspectable for trace history but are excluded from active retrieval unless an explicit operator override exists

### Failure Semantics

- mismatch must produce a failed job, not silent collection reuse
- mismatch reason should be visible in job details and later in observability work
- retrieval traces should record contract id and collection key so later explanation can distinguish ranking quality from contract mismatch

## Dependencies And Sequence

- T01 provides durable records to reference sources, revisions, and derived forms
- T02 provides the job model in which contract checks can fail or retry cleanly
- T03 defines when vectors become stale because sources changed
- T07 must be defined before T08 and T09 are finalized, because both rely on contract identity

## Evidence To Produce

- a contract table with required and optional fields
- a collection-key rule that is deterministic and inspectable
- a state transition proposal for `active`, `deprecated`, and `retired`
- mismatch scenarios with expected job and retrieval behavior
- an explicit handoff into T08 re-embedding planning

## Acceptance Criteria

This ticket is complete when Spike03 planning can answer all of the following without ambiguity:

1. how a new embedding contract is created
2. how a vector collection is bound to exactly one contract
3. how incompatible vectors are prevented from entering an active collection
4. how contract changes make older vectors stale but still traceable
5. how later implementation can expose contract identity to retrieval traces and operations

## Not In Scope

- implementation of a final vector vendor abstraction
- ranking experiments beyond contract safety
- background migration tooling beyond planning assumptions