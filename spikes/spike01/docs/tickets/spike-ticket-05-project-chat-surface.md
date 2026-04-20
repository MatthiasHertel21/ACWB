# Spike Ticket 05: Project Chat Surface

Status: draft
Scope: workbench

## Purpose

Create the chat surface that uses the local project as its working context.

## Related Spike Step

[Step 01: Project Context Core](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-01-project-context-core.md)

## Related Sprint

[Spike Sprint 02: Grounded Project Chat](/home/ga/fb1/agentcenter/spikes/spike01/docs/sprints/spike-sprint-02-grounded-project-chat.md)

## User Or Reviewer Outcome

A reviewer can ask questions within the project and receive answers that are clearly tied to the current project context.

## Related Strategy

- [spike-llm-strategy.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/spike-llm-strategy.md)

## In Scope

- chat UI
- prompt input and response area
- local integration with selected project context

## Out of Scope

- multi-conversation management
- streaming optimization
- AgentCenter invocation

## Implementation Notes

- start with one conversation thread per project
- keep the chat near the card surface
- use the spike LiteLLM path rather than provider-specific UI logic
- prove at least one configured provider end-to-end before widening provider coverage
- if the configured provider is unavailable or misconfigured, show a visible, reviewable failure state instead of silently degrading
- optimize for inspectability of context use

## Verification Path

- ask questions about ingested project material
- verify one configured LiteLLM provider returns a response through the spike server
- verify the chat remains within the project scope
- verify misconfiguration or provider unavailability is visible to the reviewer
- inspect how the response is presented alongside context cues

## Evidence To Capture

- screenshot or UI walkthrough
- observed strengths
- observed confusion or failure
- recommendation for keep, refine, or drop