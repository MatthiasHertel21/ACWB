# Step 04: Evaluation, Operations, And Release Readiness

Status: draft
Scope: workbench

## Purpose

This step adds the evaluation, observability, and operational discipline needed to decide whether the productized backbone is ready to promote toward MVP without regressing the Spike02 workspace and control model.

## Depends On

- [step-03-retrieval-vector-lifecycle-and-resolver-productization.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-retrieval-vector-lifecycle-and-resolver-productization.md)
- [spike-ticket-12-attach-guardrails-and-tests.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-12-attach-guardrails-and-tests.md)

## Questions To Answer

1. Which contract tests and evaluation cases are required to trust retrieval changes?
2. Which operational metrics are required before this backbone can support broader product surfaces?
3. Which retry and failure semantics are acceptable for ingest, extraction, and vector jobs?
4. What release gates should block promotion toward MVP?
5. Which Spike02 guardrails must remain explicitly tested as productization changes the backend beneath them?

## In Scope

- API contract tests for ingest, derive, embed, and resolve
- retrieval evaluation corpus and quality gates
- observability for extraction, indexing, and retrieval
- retry and failure handling strategy
- release gate definition
- regression coverage for Thought Stream, explicit attach, and project-centric workspace control behavior

## Out Of Scope

- full compliance review
- enterprise observability platform rollout
- organization-wide reporting surfaces

## Primary Sprint

- [spike-sprint-04-evaluation-observability-and-release-gates.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-04-evaluation-observability-and-release-gates.md)