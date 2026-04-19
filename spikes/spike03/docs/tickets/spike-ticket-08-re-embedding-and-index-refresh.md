# Spike Ticket T08: Re-Embedding And Index Refresh

Status: draft
Scope: workbench

## Purpose

Define the planning rules for when embeddings must be refreshed, how stale vectors are detected, and how re-embedding progresses without making active retrieval inconsistent or opaque.

## Depends On

- [step-03-retrieval-vector-lifecycle-and-resolver-productization.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-retrieval-vector-lifecycle-and-resolver-productization.md)
- [spike-ticket-07-embedding-contract-and-collection-versioning.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-07-embedding-contract-and-collection-versioning.md)
- [spike-ticket-03-source-refresh-and-purge-semantics.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-03-source-refresh-and-purge-semantics.md)
- [api-and-data-model-workspace-sources-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/api-and-data-model-workspace-sources-jobs.md)

## Problem

Once source revisions, derivation strategies, or embedding contracts can change, the system needs an explicit refresh model. Otherwise active retrieval can silently mix current and stale vectors, and operators cannot explain why an answer was based on obsolete evidence.

## Planning Questions

1. Which events mark embeddings stale?
2. Which object owns staleness: source revision, derived form set, chunk, or embedding record?
3. How much incomplete re-embedding can the system tolerate before a source becomes retrieval-ineligible?
4. Which jobs are retriable, resumable, or cancelable during refresh?
5. How should partial refresh coverage appear in later retrieval traces and review surfaces?

## Refresh Triggers

Embeddings should become stale when any of the following changes:

- source content changes and creates a new `SourceRevision`
- derivation strategy changes and creates a new `DerivedFormSet`
- embedding contract changes under T07
- purge or delete semantics deactivate the active attachment
- extraction quality falls below the threshold needed for reliable retrieval

## Proposed State Semantics

Minimum lifecycle states for embedding-bearing records:

- `pending`
- `ready`
- `stale`
- `superseded`
- `failed`
- `purged`

Design rule:

- active retrieval may only use records in `ready`

Historical rule:

- `stale` and `superseded` records remain traceable for history but are excluded from active retrieval unless explicit operator fallback policy exists

## Proposed Job Model

Minimum planned jobs:

- `derive_forms`
- `embed_chunks`
- `refresh_source`
- `purge_source`

Expected sequencing:

1. source or contract change is detected
2. active derived form set is marked `stale` or `superseded`
3. new derive or embed jobs are queued
4. retrieval eligibility moves to the new ready set only after completion gates are met

## Coverage Rules

Recommended planning rule for partial coverage:

- a source revision should not be considered fully refreshed until all retrieval-eligible chunks under the active derived form set have ready embeddings for the active contract

Recommended fallback planning rule:

- if refresh is incomplete, the system should prefer non-vector policy-first paths or return reduced coverage rather than silently mixing incompatible sets

## Failure And Retry Semantics

- repeated contract mismatch should fail fast rather than keep retrying the same invalid target
- transient provider or rate-limit failures should remain retryable at the job-attempt level
- refresh failures must preserve the last explainable ready state instead of leaving the source in an ambiguous partially active condition

## Evidence To Produce

- a refresh trigger matrix
- a state transition proposal for embedding-bearing records
- a policy for partial coverage and retrieval eligibility
- examples for source edit, contract rotation, and purge flows

## Acceptance Criteria

This ticket is complete when the planning can answer:

1. when a vector becomes stale
2. which jobs restore a ready state
3. how partial refresh is handled
4. how history remains inspectable without contaminating active retrieval
5. how T09 can consume refresh state in retrieval traces

## Not In Scope

- implementation of background workers
- vendor-specific batching strategies
- full operator dashboard design