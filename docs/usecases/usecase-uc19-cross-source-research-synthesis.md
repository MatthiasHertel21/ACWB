# Use Case UC19: Cross-Source Research Synthesis

Status: draft
Scope: workbench

## Purpose

Define how Workbench should support one bounded research act that combines project context, external retrieval, and structured synthesis without fragmenting the user flow into disconnected search and drafting surfaces.

## Goal

Allow a user to assemble a cited, inspectable synthesis from mixed project and external sources inside one Project and one Work Session.

## Actors

- knowledge worker
- analyst
- researcher
- Workbench assistant

## Preconditions

- a Project exists
- at least one Work Session exists or is created on demand
- project-local Context Items may already exist
- external retrieval is permitted for the current request or a safe fallback path exists

## Trigger

The user asks a research question that requires combining project-local context with live external information or multiple bounded sources.

## Main Flow

1. The user asks a research question inside a Project Work Session.
2. Workbench identifies the request as a bounded synthesis task rather than ordinary chat.
3. Workbench assembles a Context Package from relevant project-local Context Items, Work Session continuity state, and any explicit user-selected material.
4. Workbench performs or requests permitted external retrieval when needed.
5. The assistant produces a primary synthesis answer or draft brief.
6. The system preserves source provenance and shows the supporting basis in an inspectable form.
7. The user may refine the synthesis, save it as an Artifact, or continue the Work Session.

## Variants and Failure Cases

- external retrieval is denied, unavailable, or degraded; Workbench continues with project-local basis only and labels the limitation
- the source basis is ambiguous or contradictory; the system preserves uncertainty and may suggest clarification or review rather than forcing certainty
- the result is useful as a durable output; the user promotes it into an Artifact instead of leaving it as transient chat output

## Acceptance Criteria

- one research request can combine project-local and external source basis in one flow
- provenance remains inspectable for the resulting synthesis
- the result may remain transient or become an Artifact without duplicating work
- ambiguity and contradiction are preserved explicitly when materially relevant

## Test Data

- one project with several Context Items
- one research question requiring both local and external basis
- one ambiguous or conflicting source set

## Manual Verification

1. Open a Project and ask a bounded research question.
2. Confirm that the answer reflects both project context and external retrieval when permitted.
3. Confirm that the supporting source basis is inspectable.
4. Confirm that the result can be turned into an Artifact without losing provenance.

## Automation Path

- integration coverage for Context Package assembly
- retrieval-path tests for local-only, mixed-source, and denied-source cases
- acceptance coverage for provenance rendering and Artifact creation handoff

## Related Concepts

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-add-system-object-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-system-object-model.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)

## Related Features

- research and synthesis surfaces
- answer explanation
- Artifact creation from Work Session

## Related Delivery Artifacts

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- Which research operations require persisted Context Packages in wave one?
- Which provenance views are sufficient for ordinary work versus audit-sensitive work?