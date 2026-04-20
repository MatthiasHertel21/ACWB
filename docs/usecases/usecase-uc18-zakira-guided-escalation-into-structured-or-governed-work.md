# Usecase UC18: Zakira-Guided Escalation Into Structured or Governed Work

Status: draft
Scope: cross-product

## Purpose

This use case defines how Zakira escalates a personal day-flow activity into Workbench structured work and, where needed, onward into governed AgentCenter capability invocation.

## Goal

User can start from a lightweight personal activity in Zakira and reach structured or governed enterprise execution without losing continuity.

## Actors

- Enterprise Employee
- Analyst
- Specialist

## Preconditions

- Zakira is available as an optional integrated product.
- A user-selected activity exceeds simple personal coordination and requires structured work, artifact creation, or governed enterprise capability.
- Workbench and, where relevant, AgentCenter are available.

## Trigger

User selects a Zakira activity that requires deeper operational handling, or Zakira detects that the activity should be escalated beyond personal activity management.

## Main Flow

1. Zakira presents a relevant next activity to the user.
2. User selects the activity.
3. Zakira provides a short briefing and determines that structured or governed work is needed.
4. Zakira hands the activity and context into Workbench.
5. Workbench opens the relevant structured surface such as project, work session, or artifact flow.
6. If governed enterprise capability is needed, Workbench builds an execution envelope and calls AgentCenter.
7. Governed results return to Workbench and remain traceable through the normal cross-product path.
8. Workbench may send a bounded outcome or next-step reference back to Zakira for day-flow continuity.

## Variants and Failure Cases

- Structured work is enough, so no AgentCenter invocation is required.
- Policy blocks the governed step, so Workbench returns a denial, fallback, or human-review requirement.
- Zakira offers the escalation, but the user postpones it and keeps the activity in a non-final state.
- Workbench is available but AgentCenter is not, so the flow continues in standalone Workbench mode.

## Acceptance Criteria

- A Zakira activity can escalate into a Workbench structured-work surface without losing relevant context.
- Governed execution, when required, still follows the normal Workbench-to-AgentCenter contract path unless a distinct Zakira contract is explicitly introduced later.
- User retains one continuity thread across briefing, structured work, and governed execution.
- Zakira can resume day-flow orchestration after the deeper work step.

## Test Data

- one meeting-preparation activity that becomes a Workbench artifact draft
- one customer request that requires governed capability invocation
- one denied governed step with fallback handling

## Manual Verification

1. Select a Zakira activity that requires more than a quick personal action.
2. Verify that Zakira provides a briefing and hands context into Workbench.
3. Verify that Workbench opens the relevant structured work surface.
4. Trigger a governed step when needed and verify that AgentCenter is invoked through the existing governed path.
5. Verify that the outcome can return to Zakira as a next-step or continuity signal.

## Automation Path

- integration tests for Zakira-to-Workbench escalation
- continuity tests for preserving selected context across the handoff
- cross-product execution tests for governed escalation via Workbench

## Related Concepts

- [concept-add-optional-zakira-integration.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-optional-zakira-integration.md)
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- Should the first implementation require all governed Zakira escalations to route through Workbench?
- What minimal continuity payload should return from Workbench to Zakira after structured or governed execution?