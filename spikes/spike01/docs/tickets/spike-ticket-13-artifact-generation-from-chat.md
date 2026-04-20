# Spike Ticket 13: Artifact Generation From Chat

Status: draft
Scope: workbench

## Purpose

Generate the first durable artifact draft from chat plus selected project context.

## Related Spike Step

[Step 03: Chat-to-Artifact Generation](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-03-chat-to-artifact-generation.md)

## Related Sprint

[Spike Sprint 05: Chat To Artifact](/home/ga/fb1/agentcenter/spikes/spike01/docs/sprints/spike-sprint-05-chat-to-artifact.md)

## User Or Reviewer Outcome

A reviewer can create one or two artifact types directly from a project chat session.

## Related Strategy

- [spike-llm-strategy.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/spike-llm-strategy.md)

## In Scope

- one or two artifact templates or structures
- initial artifact draft generation
- use of selected project context

## Out of Scope

- complex artifact lifecycle
- final production editing experience
- cross-product promotion

## Implementation Notes

- choose artifact types with strong review value
- start only after the concrete artifact types are named as required by Step 03 and Sprint 05 entry conditions
- keep generation structure explicit
- route generation through the LiteLLM spike path, not through provider-specific branches
- if generation fails because of provider setup or prompt quality, surface the failure clearly for review instead of hiding it behind fallback text
- avoid overcommitting to a final artifact schema

## Verification Path

- conduct a realistic project chat
- generate an artifact
- verify generation works through the configured LiteLLM-backed path for the selected artifact type
- review whether the first draft is materially useful

## Evidence To Capture

- screenshot or UI walkthrough
- observed strengths
- observed confusion or failure
- recommendation for keep, refine, or drop