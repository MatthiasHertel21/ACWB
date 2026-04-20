# Use Case UC20: Meeting Capture to Structured Project Update

Status: draft
Scope: workbench

## Purpose

Define how meeting-derived material should move from capture into structured project work without remaining an isolated note artifact.

## Goal

Allow a user to turn meeting output into updated project context, candidate tasks, and durable work artifacts with traceable origin.

## Actors

- knowledge worker
- project lead
- Workbench assistant

## Preconditions

- a Project exists
- meeting-derived material is available as capture input, transcript-like material, or user notes
- the user has permission to update project-local work objects

## Trigger

The user adds meeting output to a Project and wants the system to convert it into structured project state.

## Main Flow

1. The user attaches or imports meeting-derived material into a Project.
2. Workbench creates or updates Context Items representing the bounded meeting evidence.
3. The assistant proposes structured updates such as extracted follow-ups, candidate Goals, task-like outputs, or Artifact drafts.
4. The user reviews the proposed updates.
5. Accepted updates are written into the relevant project-local objects.
6. The meeting-derived Context Items remain linked as traceable basis.

## Variants and Failure Cases

- extraction quality is weak; the user keeps the meeting material only as Context Items without structured updates
- ambiguity or contradiction is detected in the meeting output; the system preserves it and may suggest review rather than forcing normalization
- some proposed outputs are durable enough to become Artifacts while others remain transient or pending

## Acceptance Criteria

- meeting material can enter a Project as traceable Context Items
- the system can propose structured project updates from that material
- the user can selectively accept, reject, or defer proposed updates
- accepted outputs preserve links to the meeting-derived basis

## Test Data

- one meeting transcript or note set
- one project with existing Goals or Artifacts
- one capture containing follow-ups and unresolved ambiguity

## Manual Verification

1. Add meeting material to a Project.
2. Confirm that project-local Context Items are created or updated.
3. Confirm that the assistant proposes structured updates.
4. Accept a subset and verify that trace links to the source material remain visible.

## Automation Path

- extraction-path tests for candidate follow-ups and structured outputs
- state-transition coverage for selective acceptance and deferral
- provenance checks for source-to-output trace links

## Related Concepts

- [concept-add-system-object-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-system-object-model.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-add-ambiguity-conflict-and-exception-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-ambiguity-conflict-and-exception-model.md)

## Related Features

- meeting capture intake
- structured project update suggestions
- Artifact drafting from captured work

## Related Delivery Artifacts

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- Which accepted meeting outputs should become Review Tasks rather than immediate project updates?
- How much structure should wave one generate automatically versus only suggest?