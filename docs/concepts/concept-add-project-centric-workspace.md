# Concept Add: Project-Centric Workspace

Status: draft
Scope: workbench
Source of Truth For: project-centric user-facing workspace model, main chat model, side-panel tab model, focus and scope behavior, draft opening and revision-thread behavior
Out of Scope: final storage backend, final permission backend, detailed mobile layout, final artifact editor implementation, final cross-product AgentCenter escalation UX
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-human-ai-teaming.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-human-ai-teaming.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
- [concept-add-intent-routing-and-tool-invocation.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-intent-routing-and-tool-invocation.md)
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
8. Chat continuity state should remain lightweight, project-bound, and Workbench-local rather than becoming hidden reusable knowledge.
9. Context should feel like a visible stack, not like hidden message attachments.
10. Secondary surfaces are alternate views on the same project objects, not separate product modes.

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

Chats may preserve lightweight continuity state such as rolling summaries, pinned fragments, or open questions when that state improves iterative work inside the Project. This continuity stays inside Workbench and must not be treated as an implicit governed transfer or reusable asset by itself.

### 4.3 Context item

A Context item is the common project-local source object.

Baseline origins include:
- uploaded file
- pasted text
- voice note or meeting capture
- screenshot or sketch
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

When the assistant produces a meaningful answer, summary, use-case draft, or other durable output, Workbench should prefer creating or updating a Draft instead of leaving the result as chat-only content.

For creation and revision, a Draft should preserve not only visible basis notes but also the effective operation basis strongly enough to support later inspection or replay for high-traceability tasks.

## 5. Workspace Layout Model

The Project view should use one main working surface and one secondary side panel.

This layout should make it obvious that Chat, Context, Findings, Drafts, and Linked Projects are coordinated views on one Project state. The user should not experience them as separate navigation modes with separate mental models.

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

The visible scope state should behave like a context stack. Users should be able to understand what is currently active, what was added deliberately, and what is only suggested as potentially relevant.

## 7. Input Behavior

The project chat should be the main ingestion surface.

The same surface should support multimodal intake without fragmenting the experience into separate tools.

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

### 7.3 Meeting continuation

Meeting-derived material should enter as project context that can immediately continue into work.

Recommended baseline behavior:
- a transcript, note capture, or voice summary becomes a Context item
- extracted action items or decisions may become Findings or draft seeds
- the main Project Chat can continue directly from that basis without a separate import workflow

## 8. Side-Panel Behavior

### 8.1 Context tab

Shows project-local context items and live-source attachments.

Selecting a context item should set chat focus to that item.

Context-local assistant actions such as summarize, extract pattern, or turn into use case should be available on explicit selection rather than requiring the user to restate the request in chat.

### 8.2 Findings tab

Shows extracted findings with review state.

Selecting a finding should focus the chat on that finding and its evidence.

### 8.3 Drafts tab

Shows draft cards or rows.

Selecting a Draft should open it in the main pane.

Drafts should support lightweight inline assistant actions on sections or selections so refinement happens where the user is already working.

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

The Draft view should also allow ambient assistant suggestions for next sections, missing evidence, or refinement opportunities without turning the editor into a prompt marketplace.

For durable draft operations, the baseline should also preserve a basis record for the effective context package rather than relying only on human-readable trace chips.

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

This means the right answer for navigation is not another top-level concept mode. It is a clearer project-centric workspace where exploration, context review, draft editing, and linked evidence remain views on the same underlying objects.