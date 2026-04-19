# Step 05: Project-Centric Workspace

Status: draft
Scope: workbench

## Purpose

This step tests whether the spike can be restructured from a feature-first workflow demo into a project-centric workspace with one main chat, one tabbed side panel, and explicit focus and scope behavior.

## Depends On

- [step-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-02-context-forms-and-resolver.md)
- [step-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-03-external-evidence-and-hardening.md)
- [step-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-04-file-ingest-and-embeddings.md)
- [concept-add-project-centric-workspace.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-centric-workspace.md)

## Questions To Answer

1. Is a project-centric shell more legible for users than the current spike-step UI?
2. Can one main chat support context work, finding review, and draft creation without losing clarity?
3. Does a tabbed side panel scale cleanly across Context, Findings, Drafts, Chats, and Linked Projects?
4. Can focus and cross-project scope remain visible enough to preserve trust?
5. Does opening Drafts in the main pane produce a more usable working model than side-panel-only representation?

## In Scope

- project card overview and project selection
- project-centric detail shell
- one main project chat
- side-panel tabs: Context, Findings, Drafts, Chats, Linked Projects
- focus state and scope signaling
- file and paste ingestion through the chat composer
- opening a Draft in the main pane
- optional draft-specific revision thread baseline

## Out Of Scope

- full direct rich-text editing for drafts
- multi-user collaboration
- production-grade permissions for linked projects
- global search across all projects
- final mobile navigation design

## Primary Sprints

- [spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)