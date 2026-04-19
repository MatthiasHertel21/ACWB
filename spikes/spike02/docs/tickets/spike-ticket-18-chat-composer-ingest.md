# Spike Ticket 18: Chat Composer Ingest

Status: draft
Scope: workbench

## Purpose

Make the main project chat composer the primary ingestion surface for files and pasted text so incoming material becomes Project Context rather than a one-off message-only payload.

## Related Spike Step

[step-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-05-project-centric-workspace.md)

## Related Sprint

[spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

## User Or Reviewer Outcome

A user can drag a file into the chat composer or paste substantive text into the composer, confirm the pending attachment, and see the material become part of the project's Context.

## In Scope

- drag-and-drop file support in the composer
- file picker fallback from the composer
- pasted text promotion into project context
- pending attachment preview before send
- successful ingest creates a new project context item
- context item becomes available to the current project chat scope

## Out Of Scope

- multi-file batch management UX
- direct binary preview in the composer
- background upload retry queue

## Implementation Notes

- reuse the existing `/ingest/file` pipeline rather than introducing a second ingest path
- keep file and pasted-text provenance visible after promotion into Context
- the composer should make clear that these inputs become project-level context objects

## Verification Path

- upload a file from the composer and confirm it appears in Context
- paste a large note into the composer and confirm it can be promoted into Context
- confirm the chat can answer from the newly added context item
- confirm cancellation removes the pending composer attachment cleanly

## Evidence To Capture

- whether chat-centered ingest feels more natural than a separate add-source panel
- whether users understand that uploaded material becomes Project Context
- friction points in drag, paste, confirm, and send flow