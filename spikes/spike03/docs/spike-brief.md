# Spike Brief: Spike 03 - Workbench Product-Grade Knowledge Backbone

Status: draft
Scope: workbench

## Purpose

This spike tests whether the current Workbench spike can be moved from a local prototype into a product-oriented knowledge backbone with durable ingest, multi-format normalization, reliable vectorization, explainable retrieval, and operational hardening, while also validating a bounded claim layer that depends on that stronger foundation.

Spike03 explicitly continues Spike02 rather than replacing it. That means the current Thought Stream model, explicit external evidence handling, file ingest flow, resolver contracts, and project-centric workspace are treated as the baseline product surface to harden.

## Depends On

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [spike02/docs/spike-brief.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/spike-brief.md)
- [target-architecture-workspace-store-and-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/target-architecture-workspace-store-and-jobs.md)
- [api-and-data-model-workspace-sources-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/api-and-data-model-workspace-sources-jobs.md)
- [entity-relationship-diagram-workspace-sources-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/entity-relationship-diagram-workspace-sources-jobs.md)
- [foundation-sequencing-plan.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/foundation-sequencing-plan.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
- [concept-add-project-centric-workspace.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-centric-workspace.md)
- [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md)

## Goals

1. Replace spike-local state and ad hoc indexing with a durable source, derived-form, and vector lifecycle.
2. Validate format-aware ingest for PDF, DOCX, XLSX, images, and web content with legible provenance.
3. Validate a product-grade retrieval path that keeps policy and scope ahead of similarity while remaining explainable.
4. Validate operational hardening: async jobs, reindexing, observability, failure handling, and evaluation.
5. Establish the prerequisite backbone on which claim processing and traceability can safely depend.
6. Validate a bounded claim layer for review, explanation, and artifact basis on top of the hardened backbone.
7. Preserve and harden the Spike02 workspace behaviors that already proved useful instead of unintentionally regressing them during productization.

## Step Model

Spike03 has two coupled tracks:

- Foundation track: productize ingest, normalization, retrieval, and operations.
- Claim track: layer claim processing, review, and explanation on top of the hardened backbone.

### Step 1: Knowledge Source And Ingest Backbone

Detailed plan:
- [step-01-knowledge-source-and-ingest-backbone.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-knowledge-source-and-ingest-backbone.md)

In scope:
- durable source records and project item persistence
- ingest jobs and status tracking
- derived-form lifecycle for abstracts, chunks, and vector readiness
- deletion, refresh, and re-ingest semantics

Out of scope:
- full enterprise connector set
- final storage vendor choice for all deployment tiers
- claim evaluation semantics

### Step 2: Multi-Format Normalization And Provenance

Detailed plan:
- [step-02-multi-format-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-multi-format-normalization-and-provenance.md)

In scope:
- format-aware extraction for PDF, DOCX, XLSX, images, and HTML
- locators and provenance metadata at source and chunk level
- table-aware and section-aware normalization
- extraction quality signals and fallback handling

Out of scope:
- OCR perfection for all scans
- full vision-first document understanding
- connector-specific permission backends

### Step 3: Retrieval, Vector Lifecycle, And Resolver Productization

Detailed plan:
- [step-03-retrieval-vector-lifecycle-and-resolver-productization.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-retrieval-vector-lifecycle-and-resolver-productization.md)

In scope:
- vector collection contracts and embedding-model versioning
- re-embedding and index refresh behavior
- hybrid retrieval and representation choice inside the resolver
- retrieval trace capture for chat and artifact operations

Out of scope:
- graph-wide knowledge fusion
- final ranking science for every consumer
- autonomous background learning

### Step 4: Evaluation, Operations, And Release Readiness

Detailed plan:
- [step-04-evaluation-operations-and-release-readiness.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-04-evaluation-operations-and-release-readiness.md)

In scope:
- contract tests and retrieval eval sets
- ingest and embedding observability
- failure-mode handling and retry design
- release gates for promoting the backbone toward MVP

Out of scope:
- full security certification
- multi-region deployment architecture
- organization-wide analytics dashboards

### Claim Step A: Claim Generation Quality

Detailed plan:
- [step-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-claim-generation-quality.md)

In scope:
- multi-stage claim extraction
- ambiguity handling
- standalone claim decomposition
- improved evidence excerpt capture based on hardened provenance

Out of scope:
- durable truth arbitration
- cross-project claim federation
- claim extraction on top of non-durable or opaque retrieval inputs

### Claim Step B: Claim Evaluation And Review Signals

Detailed plan:
- [step-02-claim-evaluation-and-review-signals.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-claim-evaluation-and-review-signals.md)

In scope:
- claim usability reasons
- review prompts and recheck states
- contradiction or tension hint quality
- temporal and supersession signals

Out of scope:
- formal governance workflow
- automated final truth labels
- heavy scoring dashboards

### Claim Step C: Claim Linking, Explanation, And Artifact Traceability

Detailed plan:
- [step-03-claim-linking-explanation-and-artifact-traceability.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-claim-linking-explanation-and-artifact-traceability.md)

In scope:
- local relation suggestions
- answer-to-claim explanation paths
- claim-based artifact basis
- compact neighborhood views

Out of scope:
- graph-first navigation mode
- rich ontology authoring
- multi-user claim collaboration semantics

## Exit Criteria

The spike is successful when it produces enough evidence to decide:

1. whether the current prototype can support a durable ingest and retrieval backbone without hidden spike assumptions
2. whether multi-format inputs can be normalized into trustworthy, inspectable retrieval material
3. whether vectorization can remain stable across model changes, retries, and source refreshes
4. whether the resolver can stay policy-driven and explainable while using stronger ranking methods
5. whether the operational overhead of product-grade RAG is justified by better answer quality and traceability
6. whether the resulting backbone is strong enough to support claim-processing work in the same spike
7. whether claim generation and review quality materially improve once they rely on the hardened backbone
8. whether claim-based explanation and artifact basis add enough user trust to justify MVP scope

## Follow-Up Decision

After the spike, each step should be classified as one of:
- promote toward MVP
- keep experimental and refine
- discard