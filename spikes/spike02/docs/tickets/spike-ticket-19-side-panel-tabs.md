# Spike Ticket 19: Side Panel Tabs

Status: draft
Scope: workbench

## Purpose

Replace the current multi-surface spike layout with a single side panel that uses tabs for the secondary project objects.

## Related Spike Step

[step-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-05-project-centric-workspace.md)

## Related Sprint

[spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

## User Or Reviewer Outcome

The project detail screen keeps one dominant main pane while the secondary panel can switch between Context, Findings, Drafts, Chats, and Linked Projects.

## In Scope

- side-panel tab strip
- tab content surfaces for Context, Findings, Drafts, Chats, and Linked Projects
- card or list representation per tab
- active-tab persistence within the current project session

## Out Of Scope

- final virtualization for very large lists
- keyboard shortcut system for tab switching
- mobile-specific drawer variant

## Implementation Notes

- keep the tab set project-local; do not introduce app-global tabs for these objects
- tabs should preserve small amounts of local UI state where helpful, such as search input or selected row
- minimize duplicate component logic by adapting the existing Context, Claim, Draft, and Chat surfaces where possible

## Verification Path

- switch across all five tabs and confirm the main pane remains stable
- verify each tab shows the correct project-local objects
- confirm the active tab persists while interacting with the main chat
- confirm the UI is less cluttered than the current multi-panel layout

## Evidence To Capture

- whether the tab set lowers visual complexity
- which tab names still create confusion
- whether any object type needs stronger preview treatment inside the tab content