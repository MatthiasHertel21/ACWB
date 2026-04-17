# Usecase UC2: Exploration Mode

Status: draft
Scope: workbench

## Purpose

This use case defines the low-friction exploration space in Workbench that supports open-ended thinking before users commit to structured work.

## Goal

User explores ideas, hypotheses, and fragments without structural or governance pressure.

## Actors

- Enterprise Employee
- Analyst
- Power User

## Preconditions

- Workbench is available.
- User intentionally works in Exploration Mode or equivalent low-structure interaction space.

## Trigger

User begins open-ended ideation, hypothesis testing, or exploratory thinking.

## Main Flow

1. User enters Exploration Mode and starts open-ended interaction with the assistant.
2. Assistant supports exploration, questioning, reframing, and comparison without forcing structure.
3. System passively detects patterns, fragments, and structural signals.
4. User may explicitly convert parts of the exploration into structured artifacts, deliverables, use cases, or promotion candidates.

## Variants and Failure Cases

- User keeps the interaction entirely exploratory and never converts anything.
- User converts one fragment into a structured deliverable or use case.
- User explicitly invokes AgentCenter for a governed step.
- System surfaces pattern hints too aggressively and creates friction.

## Acceptance Criteria

- Exploration can happen without premature structural pressure.
- The system does not automatically promote or transfer learning from exploratory work.
- AgentCenter is only invoked explicitly.
- Users can intentionally transition from exploration into structured work.

## Test Data

- open-ended ideation prompts
- ambiguous or partial hypotheses
- fragmentary notes or exploratory threads

## Manual Verification

1. Start an exploratory conversation with no predefined deliverable.
2. Verify that the assistant helps exploration without enforcing structure.
3. Verify that structural suggestions remain passive and non-intrusive.
4. Convert part of the exploration into a structured artifact.
5. Verify that no automatic promotion or learning transfer occurs.

## Automation Path

- interaction-mode tests for low-structure behavior
- tests for explicit conversion from exploration into structured work
- tests that automatic promotion and learning transfer do not occur from exploration by default

## Related Concepts

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- How visible should the transition affordances from exploration to structured work be in wave one?