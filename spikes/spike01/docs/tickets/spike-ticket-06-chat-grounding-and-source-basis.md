# Spike Ticket 06: Chat Grounding And Source Basis

Status: draft
Scope: workbench

## Purpose

Expose enough grounding information to explain why a chat answer was produced.

## Related Spike Step

[Step 01: Project Context Core](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-01-project-context-core.md)

## Related Sprint

[Spike Sprint 02: Grounded Project Chat](/home/ga/fb1/agentcenter/spikes/spike01/docs/sprints/spike-sprint-02-grounded-project-chat.md)

## User Or Reviewer Outcome

A reviewer can inspect which project items most directly informed a chat answer.

## In Scope

- answer basis summary
- source references to project items
- lightweight explanation of selected context

## Out of Scope

- full resolver rationale
- claim-aware reasoning
- formal audit trail model

## Implementation Notes

- keep the basis display compact
- avoid pretending to provide full formal explainability
- optimize for user trust and debugging

## Verification Path

- compare answers from different context selections
- inspect whether the basis summary changes coherently
- review whether a user can understand the answer basis without technical training

## Evidence To Capture

- screenshot or UI walkthrough
- observed strengths
- observed confusion or failure
- recommendation for keep, refine, or drop