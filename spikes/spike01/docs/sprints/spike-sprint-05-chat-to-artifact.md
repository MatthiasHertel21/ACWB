# Spike Sprint 05: Chat To Artifact

Status: draft
Scope: workbench

## Purpose

Test whether durable artifacts can be generated and revised from chat plus selected context with enough traceability to support trust.

## Spike Step

[Step 03: Chat-to-Artifact Generation](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-03-chat-to-artifact-generation.md)

## Hypotheses

1. Users receive meaningful value from generating a structured artifact directly from chat.
2. Artifact basis and traceability improve confidence in generated drafts.
3. Claim-assisted structuring may help, but must remain optional at this stage.

## In Scope

- one or two artifact types
- initial artifact generation from chat and selected context
- artifact basis display
- follow-up revision through chat instructions

## Out of Scope

- approval workflows
- reusable asset promotion
- multi-artifact orchestration

## Entry Conditions

This sprint may not start until the following is resolved:

- **Artifact type decision**: The team must have named the one or two concrete artifact types
  for T13 (for example, "Concept Note" and "Decision Record").
  Without this, T13 has no measurable exit criterion.
  Record the decision as a finding or as a comment on T13 before kick-off.

## Planned Tickets

- [spike-ticket-13-artifact-generation-from-chat.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-13-artifact-generation-from-chat.md)
- [spike-ticket-14-artifact-basis-and-traceability.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-14-artifact-basis-and-traceability.md)
- [spike-ticket-15-artifact-revision-via-chat.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-15-artifact-revision-via-chat.md)

## Demo Or Review Path

Generate an artifact from a realistic chat session, inspect the basis, and revise it through further chat instructions.

## Success Criteria

- the first artifact draft is useful enough to continue editing rather than restart manually
- artifact basis is visible enough to support revision confidence
- the team can judge whether this capability belongs in the MVP core

## Failure Signals

- artifact generation is too generic or too disconnected from the project context
- traceability is too weak to build trust
- revision through chat is not materially better than direct editing

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard