# Spike Ticket 20: Focus And Scope Signaling

Status: draft
Scope: workbench

## Purpose

Make it explicit which sources are in scope for the chat and which single object, if any, is currently in focus.

## Related Spike Step

[step-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-05-project-centric-workspace.md)

## Related Sprint

[spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

## User Or Reviewer Outcome

When a user clicks a context item, a finding, a chat, or a linked project, the workspace clearly shows what is globally in scope and what is locally focused before the next chat turn is sent.

## In Scope

- scope summary near the chat
- focus badge or chip near the chat
- selection behavior from Context, Findings, Chats, and Linked Projects tabs
- resolver request enrichment with explicit focus where applicable
- visible clearing of focus

## Out Of Scope

- advanced multi-focus composition
- formal weighting UI for every scope source
- automatic focus switching from model output

## Implementation Notes

- scope and focus are different states and should not be merged into one label
- focus should bias the chat, not silently replace all other eligible scope
- linked project scope should be visibly distinguishable from local project scope

## Verification Path

- click a file and confirm the chat shows a focused object
- switch to another chat and confirm the active thread is explicit
- attach another project's context and confirm the scope summary changes visibly
- clear focus and confirm the chat returns to project-wide scope behavior

## Evidence To Capture

- whether users understand the difference between scope and focus
- whether explicit chips reduce confusion about why the chat answered a certain way
- cases where focus bias is still too implicit or too weak