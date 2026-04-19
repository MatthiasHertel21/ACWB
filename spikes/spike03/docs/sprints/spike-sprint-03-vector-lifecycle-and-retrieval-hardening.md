# Spike Sprint 03: Vector Lifecycle And Retrieval Hardening

Status: draft
Scope: workbench

## Purpose

Stabilize the vector and resolver path so model drift, stale embeddings, and opaque ranking stop being hidden operational risks, while keeping the current polished Workbench UI and control model intact.

This sprint is a foundation migration underneath the existing surface, not a redesign of the Workbench shell.

## Spike Step

- [step-03-retrieval-vector-lifecycle-and-resolver-productization.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-retrieval-vector-lifecycle-and-resolver-productization.md)

## Hypotheses

1. Embedding contract versioning is required to avoid corrupted collections and runtime mismatches.
2. Re-embedding and stale-index handling are mandatory once sources or models can change.
3. A hybrid resolver path can improve quality without abandoning policy-first explainability.
4. The first product-grade value of Step 03 comes from hardening retrieval beneath the current UI, not from changing the visible interaction model.

## In Scope

- embedding contract metadata
- collection versioning and compatibility checks
- re-embedding and stale-index refresh behavior
- hybrid retrieval and resolver trace storage
- preserving the current project-centric shell, Thought Stream controls, focus handling, and explicit attach behavior while switching retrieval internals to the hardened path
- producing a stable retrieval substrate that can later feed a dedicated transition sprint which hands Workbench V01 planning into the product delivery structure

## Out Of Scope

- graph-wide knowledge fusion
- advanced multi-query orchestration
- implicit background learning
- redesign of the current Workbench UI, navigation, or panel structure
- claim-scope expansion beyond what is required to keep existing explanation and artifact basis surfaces coherent

## Planned Tickets

- T07 Embedding Contract And Collection Versioning
- T08 Re-Embedding And Index Refresh
- T09 Hybrid Resolver Path And Retrieval Trace

## Success Criteria

- vector collections cannot silently mix incompatible dimensions or models
- stale embeddings are detectable and recoverable
- resolver output stores enough rationale and basis to support later explanation features
- the current Workbench UI can continue to operate with no user-facing shell rewrite while using the hardened retrieval path
- Sprint 03 leaves a clean technical seam for a later transition sprint that ends Spike03 planning ownership and moves Workbench V01 into `docs/delivery/`

## Failure Signals

- model changes can still corrupt the index or crash retrieval
- refresh logic leaves stale vectors in active use
- hybrid ranking becomes less explainable than the current heuristic baseline
- retrieval hardening forces ad hoc UI regressions or shell-level interaction changes just to make the backend work