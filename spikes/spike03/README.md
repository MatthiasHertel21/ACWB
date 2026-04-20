# Spike 03: Workbench Product-Grade Knowledge Backbone

Status: draft
Scope: workbench

## Purpose

This directory isolates the next experimental delivery stream for moving the current Workbench prototype toward a product-grade ingest, retrieval, vectorization, and evidence backbone, while also validating a claim layer that depends on that foundation.

## Structure

- `docs/` holds spike-specific planning, hypotheses, and findings.
- implementation is planned with `spikes/spike01/app/` as the integration surface while progressively replacing spike-local assumptions with product-oriented modules and contracts.
- the current backbone target is described in [docs/target-architecture-workspace-store-and-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/target-architecture-workspace-store-and-jobs.md).

## Boundary Rules

1. Normative concepts remain in `docs/concepts/`.
2. Spike-specific shortcuts, heuristics, and instrumentation stay local to this spike.
3. Only validated outcomes should later move into delivery planning or normative concepts.
4. Claim-layer hardening is in scope, but only as a dependent layer on top of ingest and retrieval hardening.
5. Graph-first interaction is out of scope unless the retrieval backbone and local claim neighborhoods prove insufficient.

## Current Focus

Spike 03 explores whether the current prototype can move from a local spike into a product-oriented knowledge backbone and claim-capable workspace through two coupled tracks:

Foundation track:

1. Knowledge Source and Ingest Backbone
2. Multi-Format Normalization and Provenance
3. Retrieval, Vector Lifecycle, and Resolver Productization
4. Evaluation, Operations, and Release Readiness

Claim track:

5. Claim Generation Quality
6. Claim Evaluation and Review Signals
7. Claim Linking, Explanation, and Artifact Traceability