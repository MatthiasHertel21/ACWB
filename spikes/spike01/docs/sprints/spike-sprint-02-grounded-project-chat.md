# Spike Sprint 02: Grounded Project Chat

Status: draft
Scope: workbench

## Purpose

Add context controls and grounded chat on top of the project-context foundation.

## Spike Step

[Step 01: Project Context Core](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-01-project-context-core.md)

## Hypotheses

1. Include and priority controls are enough for a first useful context policy.
2. Users need to see which sources influenced a chat answer.
3. Grounded chat can be delivered without the complexity of a full resolver implementation.

## In Scope

- include and priority controls
- chat surface inside the project
- local grounding logic for selected items
- visible answer basis

## Out of Scope

- claims
- artifact generation
- shared contexts and cross-project context selection

## Planned Tickets

- [spike-ticket-04-include-and-priority-controls.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-04-include-and-priority-controls.md)
- [spike-ticket-05-project-chat-surface.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-05-project-chat-surface.md)
- [spike-ticket-06-chat-grounding-and-source-basis.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-06-chat-grounding-and-source-basis.md)

## Demo Or Review Path

Run the same chat prompt with different included items and priorities, then inspect whether the answer basis feels understandable and useful.

## Success Criteria

- the user can intentionally control what enters the local chat context
- answer basis is visible enough to support trust and debugging
- grounded chat is useful enough to justify continuing to step 2

## Failure Signals

- users cannot predict why an answer changed
- the local context controls feel too weak or too obscure
- grounded chat value is not materially higher than a plain chat box

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard