# Spike Sprint 04: Evaluation, Observability, And Release Gates

Status: draft
Scope: workbench

## Purpose

Establish measurable quality and operational release gates so the backbone can be promoted on evidence rather than demo confidence.

## Spike Step

- [step-04-evaluation-operations-and-release-readiness.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-04-evaluation-operations-and-release-readiness.md)

## Hypotheses

1. Productizing RAG requires explicit retrieval evaluation and operational metrics, not only manual walkthroughs.
2. Contract tests should cover ingest, derive, embed, resolve, and trace surfaces directly.
3. Retry policy and release gates should be defined before later layers depend on the backbone.

## In Scope

- contract and regression tests
- retrieval eval corpus and scoring criteria
- observability events and minimum metrics
- retry semantics and release gates

## Out Of Scope

- full security certification
- long-term analytics roadmap
- enterprise operations dashboards

## Planned Tickets

- T10 Contract Test Suite
- T11 Retrieval Eval Corpus And Quality Gates
- T12 Observability, Retry, And Release Gates

## Success Criteria

- the spike has executable regression coverage for critical ingest and retrieval paths
- retrieval quality is measured against an explicit evaluation set
- promotion toward MVP is gated by defined operational and quality thresholds

## Failure Signals

- regressions are still discovered mainly through ad hoc manual demos
- no explicit threshold exists for retrieval quality or failure rate
- operations remain blind to extraction, indexing, or resolver failures