# Spike Ticket 21: Draft Opening And Revision Thread

Status: draft
Scope: workbench

## Purpose

Allow Drafts to open in the main pane and support a draft-specific revision thread so Drafts behave like working outputs rather than only as side-panel cards.

## Related Spike Step

[step-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-05-project-centric-workspace.md)

## Related Sprint

[spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

## User Or Reviewer Outcome

A user can click a Draft in the side panel, open it in the main pane, review its basis and sections, and revise it through a dedicated revision thread without losing the broader project context.

## In Scope

- opening a selected Draft in the main pane
- read-oriented draft presentation with basis and sections
- dedicated draft revision thread baseline
- return path from draft mode back to the main project chat
- persistence of the currently open Draft

## Out Of Scope

- full direct text editor for section-level editing
- version compare view
- export or publish flow

## Implementation Notes

- begin with chat-based revision rather than a general direct-edit mode
- keep draft mode clearly distinct from the project chat mode
- preserve traceability from the draft view back to basis context and accepted findings

## Verification Path

- open a Draft from the Drafts tab and confirm it takes over the main pane
- revise the Draft through the revision thread and confirm the output updates
- switch back to the main project chat and confirm no state is lost
- confirm users can still inspect basis information while reviewing the Draft

## Evidence To Capture

- whether opening Drafts in the main pane feels more natural than side-panel-only access
- whether a draft-specific thread is sufficient for first-round editing
- which follow-up needs point toward a direct editor