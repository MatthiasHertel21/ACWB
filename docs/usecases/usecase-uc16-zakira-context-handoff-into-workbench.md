# Usecase UC16: Zakira Context Handoff Into Workbench

Status: draft
Scope: cross-product

## Purpose

This use case defines how Zakira hands a bounded personal-context package into Workbench when that context becomes materially relevant to operational work.

## Goal

User can move from personal day-flow guidance in Zakira into structured work in Workbench without losing relevant context.

## Actors

- Enterprise Employee
- Analyst
- Specialist

## Preconditions

- Zakira is available as an optional integrated product.
- Zakira has assembled structured personal context from sources such as mail, calendar, files, notes, or user feedback.
- Part of that context is relevant to a Workbench project, artifact, work session, or upcoming operational task.

## Trigger

Zakira detects that a currently relevant activity or context package should be handed into Workbench for structured operational work.

## Main Flow

1. Zakira detects a work-relevant activity, open loop, or preparation need.
2. Zakira assembles a bounded shared-context snapshot.
3. Zakira sends the shared-context snapshot to Workbench through an explicit contract.
4. Workbench shows the context in a project, work session, or context-ingestion flow.
5. User confirms, refines, or ignores the handoff.
6. Workbench attaches the accepted context to the relevant operational surface.
7. User continues the work in structured Workbench mode.

## Variants and Failure Cases

- Zakira context is useful but not specific enough, so Workbench asks a clarifying question.
- Shared context is too personal or too broad, so Workbench accepts only a reduced subset.
- No relevant project exists yet, so Workbench offers a lightweight intake or project-selection step.
- Zakira is unavailable, so Workbench continues without optional context enrichment.

## Acceptance Criteria

- Zakira can send a bounded work-relevant context package to Workbench.
- Workbench does not require full Zakira workspace sync to use the handoff.
- User can continue structured work with preserved relevant context.
- Personal context that is not operationally relevant remains outside Workbench.

## Test Data

- one upcoming customer meeting with related mail thread
- one project reference already known to Workbench
- one context package containing participants, last status, and open points

## Manual Verification

1. Prepare a Zakira scenario with a meeting or follow-up that is relevant to a Workbench project.
2. Trigger a handoff from Zakira into Workbench.
3. Verify that Workbench receives a bounded context package rather than a full personal-state dump.
4. Verify that the context can be attached to the correct project or work session.
5. Verify that unrelated personal context does not appear in Workbench.

## Automation Path

- contract tests for shared-context snapshot ingestion
- filtering tests for minimum necessary context transfer
- Workbench attachment tests for project and work-session surfaces

## Related Concepts

- [concept-add-optional-zakira-integration.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-optional-zakira-integration.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- What is the smallest useful shared-context snapshot for the first Zakira-to-Workbench slice?
- Should Workbench always require user confirmation before attaching Zakira context to a project surface?