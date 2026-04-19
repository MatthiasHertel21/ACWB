# Spike Planning

Status: draft
Scope: workbench

## Purpose

This document is the local planning index for Spike 02: Exploration Context Resolver.

It keeps experimental planning artifacts separate from the main delivery path in `docs/delivery/`.

## Planning Areas

- [steps/README.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/README.md)
- [sprints/README.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/README.md)
- [tickets/README.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/README.md)

## Rules

1. Spike sprints and tickets remain local to this spike.
2. Confirmed MVP work moves later into the regular planning structure.
3. Findings must capture what was learned, not just what was built.
4. Resolver behavior must remain legible and bounded by user-controlled scope.
5. Exploration Mode must not gain hidden project structure or hidden external context.

## App-Tree Decision

Spike02 builds additively inside `spikes/spike01/app/`. No parallel app tree is created.

Rationale: Spike02 extends and selectively supersedes Spike01 behaviors; a new tree would duplicate all infrastructure for no additional learning.

Consequence: the localStorage key migrates from `spike01:project-state` to `spike02:project-state` to avoid silent state corruption when old and new code coexist on the same machine.

## Current Spike Steps

1. [Thought Stream Core](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-01-thought-stream-core.md)
2. [Context Forms And Resolver](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-02-context-forms-and-resolver.md)
3. [External Evidence And Hardening](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-03-external-evidence-and-hardening.md)
4. [File Ingest And Embeddings](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-04-file-ingest-and-embeddings.md)
5. [Project-Centric Workspace](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-05-project-centric-workspace.md)

## Current Baseline For Spike03

The current Spike02 baseline is no longer only a resolver and ingest experiment.

It now also includes:

- one main project chat
- a project-centric workspace shell
- side-panel tabs for Context, Findings, Drafts, Chats, and Linked Projects
- explicit focus and scope signaling
- explicit attach versus ephemeral handling for external evidence

Spike03 should treat these as the current validated user-facing baseline unless a later planning decision explicitly replaces them.