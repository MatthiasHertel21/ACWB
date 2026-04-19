# Spike Sprint 05: Project-Centric Workspace

Status: draft
Scope: workbench

## Purpose

Reframe the spike as a project-centric workspace with one main chat and a tabbed side panel for supporting project objects.

## Spike Step

[step-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-05-project-centric-workspace.md)

## Hypotheses

1. Users understand a project-centric shell more quickly than the current step-oriented spike UI.
2. One main chat plus a tabbed side panel is sufficient for context work, finding review, and draft creation without requiring parallel chat surfaces.
3. Explicit focus and scope signaling can preserve trust even when linked project context and focused objects affect chat behavior.
4. Draft opening in the main pane will feel more natural than keeping drafts only as side-panel summaries.

## In Scope

- project card overview and project detail shell
- main project chat and secondary chat list
- side-panel tabs for Context, Findings, Drafts, Chats, Linked Projects
- file and paste ingestion through the main chat composer
- focus selection behavior from side-panel objects
- draft opening flow in the main pane
- draft-thread baseline for revision

## Out Of Scope

- full text editor for direct draft editing
- final production routing and persistence model
- background sync between projects
- automatic cross-project linking

## Planned Tickets

- [T17 Project Shell And Main Chat](#t17-project-shell-and-main-chat)
- [T18 Chat Composer Ingest](#t18-chat-composer-ingest)
- [T19 Side Panel Tabs](#t19-side-panel-tabs)
- [T20 Focus And Scope Signaling](#t20-focus-and-scope-signaling)
- [T21 Draft Opening And Revision Thread](#t21-draft-opening-and-revision-thread)
- [T22 Linked Project Context](#t22-linked-project-context)

## Demo Or Review Path

Open a project from a card overview, upload or paste new source material into the main chat, switch between side-panel tabs, focus the chat on one source or one secondary chat, attach another project's context explicitly, and open a draft in the main pane with its own revision thread.

## Success Criteria

- project entry and project detail are understandable without spike-step explanation
- one main chat remains workable across all project operations
- side-panel tabs reduce visible clutter without hiding critical state
- linked project context and focused objects remain explicit in the chat UI
- draft opening and revision feel like output work, not like reading another context card

## Failure Signals

- users still need spike-step explanation to understand the UI
- focus behavior changes chat output without clear visible indication
- linked project context feels implicit or unsafe
- opening drafts in the main pane creates mode confusion instead of clarity

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard

## Ticket Anchors

### T17 Project Shell And Main Chat

Introduce a project-card overview and a project detail shell centered on one main chat.

### T18 Chat Composer Ingest

Let the main chat composer add files and pasted text into Project Context.

### T19 Side Panel Tabs

Replace the current multi-surface spike layout with one tabbed side panel for Context, Findings, Drafts, Chats, and Linked Projects.

### T20 Focus And Scope Signaling

Add explicit focus state and scope chips so the user can see what currently shapes the chat.

### T21 Draft Opening And Revision Thread

Open a selected Draft in the main pane and support a draft-specific revision thread.

### T22 Linked Project Context

Allow explicit attachment of another project's context into the current project chat scope.