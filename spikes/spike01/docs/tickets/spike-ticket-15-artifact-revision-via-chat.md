# Spike Ticket 15: Artifact Revision Via Chat

Status: draft
Scope: workbench

## Purpose

Allow a generated artifact to be revised through continued chat instructions.

## Related Spike Step

[Step 03: Chat-to-Artifact Generation](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-03-chat-to-artifact-generation.md)

## Related Sprint

[Spike Sprint 05: Chat To Artifact](/home/ga/fb1/agentcenter/spikes/spike01/docs/sprints/spike-sprint-05-chat-to-artifact.md)

## User Or Reviewer Outcome

A reviewer can refine an artifact draft through follow-up chat instructions and inspect the resulting changes.

## In Scope

- revision from follow-up prompt
- updated artifact draft display
- simple before-and-after comparison support

## Out of Scope

- full version history
- collaborative review workflow
- reusable learning or promotion effects

## Implementation Notes

- keep the revision loop tight and inspectable
- support a limited set of revision intents first
- prioritize evidence of user value over complete editor behavior

## Verification Path

- generate an initial artifact
- request at least one revision through chat
- inspect whether the revised artifact is meaningfully improved

## Evidence To Capture

- screenshot or UI walkthrough
- observed strengths
- observed confusion or failure
- recommendation for keep, refine, or drop