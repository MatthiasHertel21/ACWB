# Spike Ticket 22: Linked Project Context

Status: draft
Scope: workbench

## Purpose

Allow a project chat to access context from other projects only through explicit attachment controls in a dedicated Linked Projects tab.

## Related Spike Step

[step-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-05-project-centric-workspace.md)

## Related Sprint

[spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

## User Or Reviewer Outcome

A user can attach another project's context to the current project chat explicitly, see that linked scope in the workspace, and remove it again without ambiguity.

## In Scope

- Linked Projects side-panel tab
- explicit attach and detach controls for project context
- linked-project scope reflected near the chat
- resolver eligibility rules for linked project context
- clear visual distinction between local and linked context

## Out Of Scope

- permission backend beyond local spike assumptions
- automatic recommendation engine for project linking
- write access from one project into another project's context

## Implementation Notes

- begin with whole-project context linking rather than item-level selective link flows
- linking should be read-oriented and reversible
- linked project context should behave like an explicit attached context package, not like hidden global search

## Verification Path

- attach a second project's context and confirm the scope summary changes
- ask the chat a question that depends on the linked project's material
- detach the linked project and confirm the chat no longer uses that material
- confirm the current project's local context remains clearly distinguishable from linked context

## Evidence To Capture

- whether whole-project linking is understandable enough for the spike
- whether users trust the explicit attach and detach model
- whether linked project context needs stronger preview or filtering in follow-up work