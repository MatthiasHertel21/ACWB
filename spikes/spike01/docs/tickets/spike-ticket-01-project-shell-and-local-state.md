# Spike Ticket 01: Project Shell And Local State

Status: draft
Scope: workbench

## Purpose

Implement the local project shell and state model that all later spike steps depend on.

## Related Spike Step

[Step 01: Project Context Core](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-01-project-context-core.md)

## Related Sprint

[Spike Sprint 01: Project Context Foundation](/home/ga/fb1/agentcenter/spikes/spike01/docs/sprints/spike-sprint-01-project-context-foundation.md)

## User Or Reviewer Outcome

A reviewer can create a project, see basic project metadata, and persist enough local state to continue working within the same project.

## In Scope

- local project identity and metadata
- minimal local persistence approach
- project open and load behavior for the spike

## Out of Scope

- syncing
- multi-user state
- production-grade persistence architecture

## Implementation Notes

- keep the project schema small
- explicitly define the spike-local `Project` and `ProjectItem` data model as part of this ticket
- ensure the persisted shape is sufficient for T02, T03, and T05 without introducing production contract assumptions
- prefer fixture-friendly local persistence
- avoid creating stable product contracts too early

## Verification Path

- create a project
- reload the spike surface
- confirm the project reopens with expected local state
- confirm the defined project and item fields are sufficient for ingestion, cards, and grounded chat follow-up work

## Evidence To Capture

- screenshot or UI walkthrough
- observed strengths
- observed confusion or failure
- recommendation for keep, refine, or drop