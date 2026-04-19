# Spike Ticket 01: Durable Project Item Store

Status: draft
Scope: workbench

## Purpose

Replace frontend-local source truth for project items with a durable server-side store that can also anchor later derived forms, retrieval traces, Thought Streams, and attached evidence references.

## Related Step

- [step-01-knowledge-source-and-ingest-backbone.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-knowledge-source-and-ingest-backbone.md)

## Related Sprint

- [spike-sprint-01-durable-ingest-and-source-lifecycle.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-durable-ingest-and-source-lifecycle.md)

## Baseline Gap

Current workspace truth still lives primarily in browser localStorage via [useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts), while the server does not own project items or workspace state.

## User Or Reviewer Outcome

A project item created from pasted text, uploaded file, or attached evidence becomes a durable backend record that survives browser reset and can be referenced by later derive, embed, chat, and claim flows.

## In Scope

- server-side project and project-item record model
- durable storage for item source text and item metadata
- persistence boundary for attached evidence references
- minimal read and write API for project items
- frontend migration path away from localStorage-only truth for items

## Out Of Scope

- full multi-user permissions
- background derive or embed jobs
- claim semantics

## Implementation Notes

- keep the current Spike02 workspace shell and item interaction model intact at the UI level
- separate source records from derived forms; do not store abstracts and chunks as the primary item truth
- source metadata should at least support `type`, `provenance`, `mimeType`, `fileName`, `createdAt`, `updatedAt`
- attached web results should become durable references, not only transient UI session entries

## Technical Questions

1. What is the minimum durable model needed for `Project`, `ProjectItem`, and `SourceRef`?
2. How should active and inactive project workspaces be loaded without regressing the current multi-project shell?
3. Which current `useProject.ts` mutations must become server-backed first to unlock later tickets?

## Verification Path

- create a new project item from pasted text
- reload the browser and confirm the item still exists
- create a file-backed item and confirm its metadata survives reload
- attach a web result and confirm the durable item or reference remains present after restart

## Evidence To Capture

- API shape for project and item persistence
- migration notes for replacing localStorage-only item truth
- list of remaining workspace objects that still require durability after this ticket