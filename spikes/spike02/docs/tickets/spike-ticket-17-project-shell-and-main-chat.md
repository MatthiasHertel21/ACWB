# Spike Ticket 17: Project Shell And Main Chat

Status: draft
Scope: workbench

## Purpose

Introduce a project-card overview and a project detail shell in which each project opens into one primary chat-centered workspace.

## Related Spike Step

[step-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-05-project-centric-workspace.md)

## Related Sprint

[spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

## User Or Reviewer Outcome

A reviewer lands on a project overview, selects one project card, and sees a project detail screen centered on the primary project chat rather than the current spike-step workflow.

## In Scope

- project overview screen with project cards
- project selection into a detail shell
- one primary chat per project as the default main-pane view
- support for zero or more secondary chats in state, even if only one is visible initially
- migration of current spike state into a project-centric shell

## Out Of Scope

- final list-management view for projects
- project creation wizard
- project deletion and archiving flows

## Implementation Notes

- keep Project and Chat as distinct objects in state even though the primary chat is the default project view
- the current spike may start with one seed project instead of full project CRUD
- preserve backward compatibility for current project items, findings, drafts, and chats where feasible

## Verification Path

- open the app and verify the project overview is the first stable entry surface
- select a project and verify the primary chat becomes the default workspace
- confirm existing project data appears under the chosen project
- confirm switching away from the project and back preserves active state

## Evidence To Capture

- whether the project overview reduces first-use confusion
- whether the main chat feels like the obvious working surface
- migration or state-shape issues discovered during shell conversion