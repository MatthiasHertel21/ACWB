# Step 02: Context Forms And Resolver

Status: draft
Scope: workbench

## Purpose

This step tests whether chat and artifact work should consume a resolver-produced Context Package rather than a flat prompt appendix.

## Depends On

- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)

## Questions To Answer

1. Are source, abstract, and chunk representations enough for a first useful slice?
2. Can a minimal resolver remain explainable while still improving prompt quality?
3. When should the resolver escalate from abstract-level context to chunk-level evidence?

## In Scope

- derived context forms for Project Items
- Context Request and Context Package schemas
- policy-driven resolver selection
- visible rationale and grounding

## Out Of Scope

- final vector database choice
- opaque ranking heuristics
- replacement of source truth with graph abstractions

## Primary Sprints

- [spike-sprint-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-02-context-forms-and-resolver.md)