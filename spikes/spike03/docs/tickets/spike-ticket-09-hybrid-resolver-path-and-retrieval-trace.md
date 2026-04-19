# Spike Ticket T09: Hybrid Resolver Path And Retrieval Trace

Status: draft
Scope: workbench

## Purpose

Define the planning model for a stronger resolver path that combines policy filters, representation choice, and hybrid ranking while staying inspectable enough for answer explanation and claim review.

## Depends On

- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
- [step-03-retrieval-vector-lifecycle-and-resolver-productization.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-retrieval-vector-lifecycle-and-resolver-productization.md)
- [spike-ticket-07-embedding-contract-and-collection-versioning.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-07-embedding-contract-and-collection-versioning.md)
- [spike-ticket-08-re-embedding-and-index-refresh.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-08-re-embedding-and-index-refresh.md)
- [spike-ticket-c03-evidence-excerpt-quality-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-c03-evidence-excerpt-quality-and-provenance.md)

## Problem

The current spike path can choose chunks by heuristics or embedding similarity, but it does not yet define a product-grade way to combine scope policy, source quality, representation type, and ranking evidence into one inspectable retrieval trace.

## Planning Questions

1. Which policy filters must run before any similarity or ranking step?
2. When should the resolver prefer source, abstract, chunk, or structured slice representations?
3. Which signals are allowed in hybrid ranking without making the result opaque?
4. Which retrieval trace fields are required for later answer explanation and claim review?
5. How should explicit attach behavior constrain automatic retrieval expansion?

## Proposed Resolver Stages

1. scope eligibility
2. source and attachment policy filters
3. representation selection
4. candidate retrieval
5. hybrid ranking inside the eligible pool
6. package assembly with rationale and trace

Design rule:

- similarity never expands beyond the policy-eligible pool

## Allowed Ranking Inputs

Planned ranking inputs may include:

- lexical match on title and body
- embedding similarity under the active contract
- representation fitness such as abstract versus chunk versus table slice
- source freshness and non-stale lifecycle state
- extraction quality flags and provenance completeness

Planned ranking inputs should exclude:

- opaque learned scores without explanation fields
- ranking based on sources outside explicit workspace scope
- implicit expansion from unattached external evidence

## Proposed Retrieval Trace Shape

Minimum trace fields:

- `trace_id`
- `project_id`
- `query_hint`
- `resolution_mode`
- `policy_scope`
- `eligible_source_ids`
- `selected_representation_types`
- `embedding_contract_id` when used
- `vector_collection_key` when used
- `candidate_count`
- `selected_entry_ids`
- `selection_reasons`
- `stale_exclusions`
- `quality_warnings`
- `created_at`

## Interaction With Claim Review

The retrieval trace must support later claim work by making visible:

- which evidence slices were eligible but excluded
- whether a selected excerpt came from abstract, chunk, or structured slice
- whether stale or superseded material was present but intentionally excluded
- whether the claim review path relied on explicit attached evidence or broader workspace retrieval

## Evidence To Produce

- a staged resolver flow description
- an allowed ranking signal list
- a retrieval trace schema proposal
- worked examples for chat answer packaging and claim review packaging

## Acceptance Criteria

This ticket is complete when the planning can answer:

1. how policy-first retrieval is preserved
2. how hybrid ranking stays bounded and inspectable
3. which trace fields later explanation and claim features can depend on
4. how explicit attach behavior stays visible and enforceable

## Not In Scope

- final ranking weight tuning
- multi-hop reasoning orchestration
- graph-first retrieval navigation