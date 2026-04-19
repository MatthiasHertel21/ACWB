# Spike Planning

Status: draft
Scope: workbench

## Purpose

This document is the local planning index for Spike 03: Workbench Product-Grade Knowledge Backbone.

Spike03 is not a reset. It continues Spike02 and should treat the current Spike02 interaction model, retrieval surfaces, and workspace shell as the starting baseline to harden and productize.

It keeps experimental planning artifacts separate from the main delivery path in `docs/delivery/`.

Spike03 may prepare the technical and product basis for Workbench V01, but Workbench V01 itself must not be planned or governed as a spike artifact. Once a bounded V01 cut is defined, its wave and sprint planning belongs in `docs/delivery/`.

## Planning Areas

- [target-architecture-workspace-store-and-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/target-architecture-workspace-store-and-jobs.md)
- [api-and-data-model-workspace-sources-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/api-and-data-model-workspace-sources-jobs.md)
- [entity-relationship-diagram-workspace-sources-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/entity-relationship-diagram-workspace-sources-jobs.md)
- [foundation-sequencing-plan.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/foundation-sequencing-plan.md)
- [steps/README.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/README.md)
- [sprints/README.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/README.md)
- [tickets/README.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/README.md)

## Rules

1. Spike sprints and tickets remain local to this spike.
2. Confirmed MVP work moves later into the regular planning structure.
3. Workbench V01 is a product cut, not a spike milestone.
4. A transition sprint may still be prepared from Spike03, but the resulting V01 scope, wave ownership, and sprint structure must live in `docs/delivery/`.
5. Findings must capture what was learned, not just what was built.
6. Retrieval must remain policy-driven and inspectable before it becomes similarity-driven.
7. Format handling must preserve provenance, locators, and failure visibility.
8. Claim work is in scope, but only as a dependent layer on top of the hardened backbone.
9. The spike should avoid letting claim-quality work hide unresolved ingest or retrieval weaknesses.
10. Spike02 user-facing gains such as Thought Streams, explicit external evidence handling, and the project-centric workspace must be carried forward unless there is a documented reason to replace them.

## App-Tree Decision

Spike03 continues with `spikes/spike01/app/` as the integration surface, and specifically continues the Spike02 surface already built there. Productizing work must introduce explicit backend seams for persistence, ingest jobs, retrieval traces, and vector lifecycle management without discarding the validated Spike02 UX model by accident.

Rationale: the existing standalone Workbench app already contains the relevant chat, context, and retrieval surfaces. A second app tree would duplicate UI and flow logic, but continuing in one tree is only acceptable if spike-local state and monolithic server logic are progressively replaced with product-oriented modules and contracts.

The current target state for that replacement is described in [target-architecture-workspace-store-and-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/target-architecture-workspace-store-and-jobs.md).

This app-tree decision does not mean that Workbench V01 remains in spike planning. It only means Spike03 implementation may continue in the current integration surface until the bounded V01 product cut is ready to move into the regular delivery structure.

## Current Spike Structure

The structure below is only the experimental planning shape of Spike03. It is not the future home of Workbench V01.

Foundation track:

1. [Knowledge Source And Ingest Backbone](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-knowledge-source-and-ingest-backbone.md)
2. [Multi-Format Normalization And Provenance](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-multi-format-normalization-and-provenance.md)
3. [Retrieval, Vector Lifecycle, And Resolver Productization](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-retrieval-vector-lifecycle-and-resolver-productization.md)
4. [Evaluation, Operations, And Release Readiness](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-04-evaluation-operations-and-release-readiness.md)

Dependent claim track:

5. [Claim Generation Quality](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-claim-generation-quality.md)
6. [Claim Evaluation And Review Signals](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-claim-evaluation-and-review-signals.md)
7. [Claim Linking, Explanation, And Artifact Traceability](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-claim-linking-explanation-and-artifact-traceability.md)

## Implementation Readiness Baseline

Spike03 is implementation-ready only as a bounded foundation cut, not as the full spike executed in parallel.

The approved start cut is Sprint 01 plus its direct seams into the current Spike02 workspace surface.

That means implementation may start now under the following explicit rules:

1. the current Spike02 project-centric workspace remains the fixed UI baseline during Sprint 01
2. explicit attach versus ephemeral external evidence behavior remains unchanged for users during Sprint 01
3. `WorkspaceClaim` and `WorkspaceArtifact` persistence are deferred until after the source and job backbone is stable
4. web search session state remains transitional in Sprint 01; only explicitly attached external evidence becomes durable source state
5. attaching external evidence always creates a fresh `SourceRevision` snapshot, even when the source URI is already known

The concrete Sprint 01 implementation scope is therefore:

- durable `Project` and `ProjectWorkspace` records
- durable `ThoughtStream` identity and retrieval of current project chat state
- durable `SourceRecord`, `SourceRevision`, and `SourceAttachment` records
- explicit job records for ingest, derive, embed, refresh, and purge
- frontend migration away from localStorage-only source truth while keeping the current shell, tabs, focus behavior, and attach affordances stable

The concrete Sprint 01 non-goals are:

- full persistence migration for claims and artifacts
- redesign of the project-centric workspace shell
- hidden persistence of ephemeral web search result sets
- broad retrieval or claim-quality expansion before the source backbone is stable

## Transition To Product Structure

Once Spike03 has produced a stable Workbench V01 cut, the planning handoff should be:

1. define Workbench V01 scope in the product delivery structure
2. place Wave 01 planning under `docs/delivery/`
3. place V01 sprint planning under `docs/delivery/`
4. leave spike-only investigations, shortcuts, and unresolved experiments inside `spikes/spike03/`

The spike may therefore end with a transition sprint, but Workbench V01 itself should be carried forward as product planning rather than as a continuing spike.