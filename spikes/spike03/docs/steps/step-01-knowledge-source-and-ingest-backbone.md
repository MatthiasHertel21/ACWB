# Step 01: Knowledge Source And Ingest Backbone

Status: draft
Scope: workbench

## Purpose

This step moves the current prototype from frontend-local project context toward a durable server-side source model with explicit ingest and derived-form lifecycle, while preserving the Spike02 project-centric workspace and Thought Stream model as first-class product surfaces.

## Depends On

- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [step-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-01-thought-stream-core.md)
- [step-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-04-file-ingest-and-embeddings.md)
- [step-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-05-project-centric-workspace.md)

## Questions To Answer

1. What durable source model is needed so Project Items, derived forms, and vector state stop living only in local frontend state?
2. Which ingest operations should be synchronous API calls versus background jobs?
3. How should refresh, delete, and purge semantics affect abstracts, chunks, and embeddings?
4. Which minimum metadata is required to support traceability and later permissions?
5. Which Spike02 workspace objects must become durable server-side records besides Project Items, such as Thought Streams and attached evidence?

## In Scope

- server-side Project Item persistence
- durable persistence boundaries for Thought Streams and attached evidence references
- source metadata and ingest status model
- explicit derive and embed job states
- refresh and purge semantics
- migration path away from localStorage-only source truth
- preserving the current Spike02 project-centric shell, main chat, side-panel tabs, and focus behavior while backend truth moves server-side

## Out Of Scope

- full connector platform
- final production database choice for every deployment tier
- claim-layer review semantics
- full durable migration of `WorkspaceClaim` and `WorkspaceArtifact`
- hidden persistence of ephemeral web search sessions before explicit attach

## Primary Sprint

- [spike-sprint-01-durable-ingest-and-source-lifecycle.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-durable-ingest-and-source-lifecycle.md)