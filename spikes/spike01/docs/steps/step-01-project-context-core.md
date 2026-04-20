# Step 01: Project Context Core

Status: draft
Scope: workbench

## Purpose

Validate the standalone Workbench core built around a local project context, unified input handling, card-based item visibility, and grounded project chat.

## Why This Step Exists

This step tests whether the basic Workbench working model is useful before claim functions or artifact generation are added.

It should answer whether the project-context-first interaction model is strong enough to serve as the base for the later spike steps.

## Depends On

- [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [spike-brief.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/spike-brief.md)

## Hypotheses

1. Users can understand a project-local context model without needing broader governance structure.
2. Files and clipboard material can behave as one coherent item model in daily use.
3. Cards plus chat provide a workable base surface for early Workbench value.
4. Simple include and priority controls are enough for an initial grounded chat experience.

## In Scope

- local project container
- file ingestion into project items
- clipboard ingestion into project items
- card-based display of project items
- include and priority controls
- chat grounded in selected or included project items
- basic visibility into which items informed the chat response

## Out of Scope

- AgentCenter integration
- shared contexts across projects
- promotion and learning envelopes
- claim extraction or claim review
- artifact generation
- graph as a required surface

## Planned User Experience

The user can create or open a local project, add files or pasted material, inspect them as cards, choose what should influence the chat, and work with an assistant that is clearly grounded in the selected project context.

## Technical Focus

- local project and project-item model
- unified ingestion path for files and clipboard content
- item metadata for include and priority
- chat context assembly for the local project scope
- lightweight traceability of chat grounding

## Suggested Sprint Split

1. Ingestion and project-item model
2. Cards and context controls
3. Grounded chat and response basis

## Exit Criteria

This step is successful when:

1. a user can assemble a project from mixed local inputs
2. chat responses can be grounded in explicit project context
3. the card-based surface feels usable enough to continue into step 2
4. the team can name the main friction points in the project-context model

## Follow-Up Decision

After this step, decide whether:
- the project-context core is strong enough to carry claim features
- the item model needs revision before claim work starts
- any part of the cards-plus-chat model should be dropped or simplified