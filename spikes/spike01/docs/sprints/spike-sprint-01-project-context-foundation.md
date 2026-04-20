# Spike Sprint 01: Project Context Foundation

Status: draft
Scope: workbench

## Purpose

Establish the local project model, unified item ingestion, and the first visible project-context surface.

## Spike Step

[Step 01: Project Context Core](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-01-project-context-core.md)

## Hypotheses

1. A local project plus project-item model can remain simple enough for fast daily use.
2. Files and clipboard material can be normalized into one workable item type.
3. The first visible project surface should be cards, not folders or graph.

## In Scope

- project shell and project metadata
- file and clipboard ingestion flow
- normalized project-item model
- initial card list or grid surface

## Out of Scope

- grounded chat
- claim functions
- artifact generation

## Planned Tickets

- [spike-ticket-01-project-shell-and-local-state.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-01-project-shell-and-local-state.md)
- [spike-ticket-02-project-item-ingestion-files-and-clipboard.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-02-project-item-ingestion-files-and-clipboard.md)
- [spike-ticket-03-project-item-cards-surface.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-03-project-item-cards-surface.md)

## Demo Or Review Path

Create a project, ingest a mix of file and clipboard items, and review whether the item cards feel coherent and understandable.

## Success Criteria

- a local project can be created and reopened in a simple way
- file and clipboard ingestion produce one coherent item model
- cards are sufficient to inspect titles, provenance, and item type

## Failure Signals

- file and clipboard items need visibly different handling models
- project setup introduces too much friction
- cards do not provide enough legibility for mixed inputs

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard