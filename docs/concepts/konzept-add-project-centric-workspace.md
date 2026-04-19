# Konzept Add: Project-Centric Workspace

Status: draft
Scope: workbench
Source of Truth For: project-centric user-facing workspace model, main chat model, side-panel tab model, focus and scope behavior, draft opening and revision-thread behavior
Out of Scope: final storage backend, final permission backend, detailed mobile layout, final artifact editor implementation, final cross-product AgentCenter escalation UX
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-human-ai-teaming.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-human-ai-teaming.md)
- [konzept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/konzept-add-project-and-shared-context-model.md)
- [konzept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/konzept-add-context-resolver.md)
- [konzept-add-intent-routing-and-tool-invocation.md](/home/ga/fb1/agentcenter/docs/concepts/konzept-add-intent-routing-and-tool-invocation.md)
Related Artifacts:
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## 1. Purpose

This document defines the next user-facing workspace model for Workbench.

The goal is to replace the spike-oriented multi-mode UI with a project-centric structure in which users work primarily through a project and its main chat.

## 2. Core Thesis

The primary user object is the Project.

The primary workspace inside a Project is the main Project Chat.

Context, Findings, Drafts, Chats, and Linked Projects are secondary project objects that support work around the chat rather than competing with it as peer top-level modes.

## 3. Design Principles

1. The user should enter through Projects, not technical workflow steps.
2. Every Project should have one primary chat as the default working surface.
3. Additional chats should remain available, but secondary.
4. Files, pasted text, web attachments, and promoted excerpts should become Project Context objects rather than temporary message-only inputs.
5. Cross-project context access must be explicit and visible.
6. The chat should always expose its current scope and optional active focus.
7. Drafts are working outputs and therefore need a main-pane opening mode rather than only a side-panel card representation.

## 4. Domain Model

### 4.1 Project

A Project is the main operational workspace.

A Project contains:
- a primary Project Chat
- zero or more secondary Chats
- Context items
- Findings derived from Project Context
- Drafts
- explicitly linked project contexts from other Projects

The Project remains the durable container. The Chat is the default operating surface inside that container, not the container itself.

### 4.2 Chat

A Chat is always attached to one Project.

Baseline chat roles:
- `main`: the default project chat
- `side-thread`: optional secondary project chat
- `draft-thread`: optional draft-specific revision thread

This keeps the user experience project-centric without collapsing Project and Chat into one technical object.

### 4.3 Context item

A Context item is the common project-local source object.

Baseline origins include:
- uploaded file
- pasted text
- attached live source
- promoted chat excerpt
- linked item reference from another project

All of these should behave as Context items in daily use even if their provenance differs.

### 4.4 Finding

A Finding is a reviewable structured statement derived from project context.

The current spike uses `claim` as the internal model term. The user-facing surface may instead use `Finding` or `Reviewed Finding` if that language is easier to understand.

### 4.5 Draft

A Draft is a project-bound working output created from chat and context.

A Draft may have:
- basis information
- version history
- an optional dedicated revision thread

Drafts are not merely source items. They are editable work products.

## 5. Workspace Layout Model

The Project view should use one main working surface and one secondary side panel.

### 5.1 Main surface

The main surface defaults to the primary Project Chat.

It may switch into Draft mode when a Draft is opened.

Baseline main-surface modes:
- `project-chat`
- `draft-open`

Later modes such as `draft-edit` may be added, but the spike should begin with these two.

### 5.2 Side panel

The side panel should use tabs for secondary project objects.

Baseline tabs:
- `Context`
- `Findings`
- `Drafts`
- `Chats`
- `Linked Projects`

These tabs are secondary navigation inside one Project. They are not global product modes.

## 6. Scope And Focus Model

The chat should distinguish between `scope` and `focus`.

### 6.1 Scope

Scope is the effective context pool currently available to the chat.

It may include:
- included context items from the current project
- accepted findings from the current project
- explicitly linked project context from other projects
- attached live sources

### 6.2 Focus

Focus is the currently emphasized object chosen by the user.

Examples:
- one file
- one pasted note
- one secondary chat
- one linked project

Changing focus should not silently replace the full project scope. It should bias the chat and make the current target explicit.

### 6.3 Visible scope state

The workspace should show a compact scope status line near the chat, for example:
- `12 sources in scope`
- `4 accepted findings`
- `Linked: Product Strategy Project`
- `Focused on: Customer brief v2`

This is necessary to keep the chat legible and trustworthy as more context sources become attachable.

## 7. Input Behavior

The project chat should be the main ingestion surface.

### 7.1 File upload in chat

Dragging or selecting a file from the chat composer should:
1. create a pending attachment preview in the composer
2. upload and ingest the file
3. convert it into a Project Context item
4. make it eligible for chat scope

The file should not remain only a one-off message attachment.

### 7.2 Paste in chat

Pasting substantive text into the chat should allow promotion into Project Context.

The spike may begin with a simple rule such as:
- pasted text sent through the composer becomes a new Project Context item when explicitly confirmed

## 8. Side-Panel Behavior

### 8.1 Context tab

Shows project-local context items and live-source attachments.

Selecting a context item should set chat focus to that item.

### 8.2 Findings tab

Shows extracted findings with review state.

Selecting a finding should focus the chat on that finding and its evidence.

### 8.3 Drafts tab

Shows draft cards or rows.

Selecting a Draft should open it in the main pane.

### 8.4 Chats tab

Shows the primary project chat and any secondary chats.

Selecting a chat should switch the active chat and optionally set focus to that thread.

### 8.5 Linked Projects tab

Shows other projects whose context can be explicitly attached.

Toggling a linked project should add or remove its eligible context from the current chat scope and surface that state visibly.

## 9. Draft Opening And Revision

Drafts should open in the main pane rather than only showing in side-panel cards.

Recommended baseline behavior:
- selecting a Draft opens a read-oriented Draft view in the main pane
- the Draft view shows basis notes and current sections
- the Draft may expose a dedicated revision thread
- the user may return to Project Chat without losing the current Draft state

This keeps the Project Chat primary while still giving Drafts enough space to be read and revised as real outputs.

## 10. Recommended Delivery Sequence

The recommended implementation order is:

1. project cards and project-centric shell
2. main chat plus tabbed side panel
3. file and paste ingestion through the chat composer
4. scope and focus signaling
5. chats and linked-project tabs
6. draft opening in the main pane
7. draft revision thread

## 11. Recommendation

Adopt the project-centric workspace as the next structural slice.

Do not continue growing the spike as a set of parallel technical modes. The next iteration should treat the current spike capabilities as project objects arranged around one main chat and one tabbed side panel.