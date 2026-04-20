# Spike Ticket 02: Project Item Ingestion Files And Clipboard

Status: draft
Scope: workbench

## Purpose

Implement a unified ingestion path for file and clipboard material into project items.

## Related Spike Step

[Step 01: Project Context Core](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-01-project-context-core.md)

## Related Sprint

[Spike Sprint 01: Project Context Foundation](/home/ga/fb1/agentcenter/spikes/spike01/docs/sprints/spike-sprint-01-project-context-foundation.md)

## User Or Reviewer Outcome

A reviewer can add both files and pasted content into one project and see them represented as one coherent item model.

## In Scope

- file ingestion
- clipboard text ingestion
- normalized item creation

## Out of Scope

- all clipboard media types
- remote storage
- background processing pipelines

## Implementation Notes

- capture provenance clearly
- keep normalization rules explainable
- start with the most common input types first

## Verification Path

- ingest at least one file and one clipboard item
- compare their visible item representation
- verify provenance remains visible

## Evidence To Capture

- screenshot or UI walkthrough
- observed strengths
- observed confusion or failure
- recommendation for keep, refine, or drop