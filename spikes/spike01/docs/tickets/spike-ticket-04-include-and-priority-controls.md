# Spike Ticket 04: Include And Priority Controls

Status: draft
Scope: workbench

## Purpose

Add the first context-selection controls that determine what should influence grounded chat.

## Related Spike Step

[Step 01: Project Context Core](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-01-project-context-core.md)

## Related Sprint

[Spike Sprint 02: Grounded Project Chat](/home/ga/fb1/agentcenter/spikes/spike01/docs/sprints/spike-sprint-02-grounded-project-chat.md)

## User Or Reviewer Outcome

A reviewer can intentionally include, exclude, and prioritize project items before asking the chat for help.

## In Scope

- include toggle
- low, normal, and high priority
- visible control state on cards

## Out of Scope

- complex ranking logic
- automated policy routing
- resolver-grade configuration

## Implementation Notes

- keep controls immediately understandable
- prefer explicitness over hidden automation
- make state changes visible on the card surface

## Verification Path

- change include and priority on multiple items
- confirm state persists locally
- verify the chat context basis reflects the chosen state

## Evidence To Capture

- screenshot or UI walkthrough
- observed strengths
- observed confusion or failure
- recommendation for keep, refine, or drop