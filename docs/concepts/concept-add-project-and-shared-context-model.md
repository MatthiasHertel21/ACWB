# Concept Add: Project and Shared Context Model

Status: draft
Scope: workbench
Source of Truth For: project-local working model, shared context model, project item semantics, context consumer baseline
Out of Scope: concrete UI implementation, storage schema, embedding vendor choice, chunk-size tuning, permission backend implementation, detailed context resolver behavior, claim extraction and merge logic
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-human-ai-teaming.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-human-ai-teaming.md)
- [concept-detail-architecture-and-technology-baseline.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-architecture-and-technology-baseline.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)
- [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)
Related Artifacts:
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

Follow-up Concepts:
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
- [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md)

## 1. Purpose

This document defines the baseline working model for how a user organizes context in Workbench and how the AI system consumes that context during chat, agent execution, and artifact work.

The design goal is practical control. The user must be able to assemble a bounded working space for a concrete project, attach reusable context groups across projects, and understand why a given artifact or AI response was produced from a particular context basis.

## 2. Core Thesis

The system needs two distinct but connected context layers.

The first layer is project-local and operational. It contains the concrete materials, goals, and artifacts that belong to one workstream.

The second layer is reusable and cross-project. It contains larger context groups such as customer regulations, internal policies, legal norms, or person and skill profiles that should be attachable across multiple projects.

These two layers must remain distinct in the domain model, but the AI must be able to consume them through one common context resolution path.

## 3. Design Principles

1. The working model must start from real user objects, not from retrieval primitives.
2. Files and pasted material should behave similarly in daily use, even if their provenance differs.
3. Relevance control must be explicit and user-driven before it becomes algorithmic.
4. Shared Contexts are reusable reference packages, not copies hidden inside projects.
5. Goals are project-local by design.
6. Artifact creation and revision must remain traceable to their effective context basis.
7. Retrieval and prompt assembly must operate on top of the domain model, not replace it.
8. Explicit linked-project access is a valid operational bridge before reusable Shared Contexts exist.

## 4. Domain Model

### 4.1 Project

A Project is the local working container for one concrete initiative, problem, or delivery stream.

A Project contains:
- Project Items
- Goals
- Artifacts
- attached Shared Contexts
- optionally explicit linked project context references

A Project is not a reusable context package with a goal attached. It is an operational workspace in which work is performed, artifacts evolve, and context is selectively activated.

Explicit linked-project access is a separate operational mechanism from Shared Contexts. It is useful when a user needs bounded cross-project continuity before a stable reusable Shared Context has been curated. It must remain visible, reversible, and project-scoped rather than silently collapsing into reusable shared knowledge.

### 4.2 Project Item

A Project Item is the common operational object for local input material.

Project Items may originate from:
- files added to the project
- clipboard-based pasted material such as text, images, tables, or other structured clipboard payloads
- attached live-source material retained as project-local evidence
- promoted excerpts from chats or drafts when the user chooses to keep them as durable working context

Project Items should be handled through one shared interaction model even when their origin differs. The UI may show source-specific affordances, but the working semantics stay aligned.

Minimum project item attributes:
- title
- type
- provenance
- included
- priority: low, normal, high
- source authority base
- human validation status
- last changed

The `included` attribute controls whether the item is eligible for AI working context. The `priority` attribute influences how strongly it should be considered within that eligible pool.

The trust-related fields are intentionally lightweight base signals. They may be set when an item is created and adjusted later through use and review. They do not replace resolver-level or claim-level trust logic, but they provide a stable baseline for it.

### 4.3 Goals

Goals are explicitly project-local. They define direction, success criteria, or constraints for one project and are not modeled as reusable cross-project objects in the baseline.

Goals should stay compact, legible, and directly usable in prompting or artifact revision.

### 4.4 Artifacts

Artifacts are the durable outputs created or revised by the AI system and the human together.

Artifacts are not ordinary source items. They represent work results with their own lifecycle and should preserve traceability to:
- active Goals
- included Project Items that materially informed the result
- attached Shared Contexts that were in force during creation or revision
- explicit linked project references or attached live sources that materially informed the result

### 4.5 Shared Context

A Shared Context is a reusable, larger context package that can be attached across multiple projects.

Typical examples include:
- customer regulations
- internal policies
- legal norms
- writing conventions
- employee or collaborator profiles with skills and preferences

Baseline Shared Context rules:
- private by default
- owned by one user initially
- shareable explicitly with permissions
- live-referenced by projects
- attached as a whole or not attached at all

Projects always use the current version of an attached Shared Context.

This keeps the model simple and reduces duplication, but it requires visibility into when an attached Shared Context changed.

### 4.6 Linked Project Context Reference

A Linked Project Context Reference is an explicit pointer from one Project to eligible context in another Project.

It is not the same as a Shared Context:
- it is operational rather than reusable by default
- it is attached explicitly by the current user in the current Project
- it may be removed without affecting the source Project
- it should surface visibly in scope and basis explanations

This mechanism is a practical bridge for early Workbench slices. If a linked project pattern becomes broadly reusable, it should later be promoted into a proper Shared Context rather than remain an informal cross-project dependency.

## 5. Ownership and Sharing

Shared Contexts start as personal assets. The owner may share them selectively.

The permission model is intentionally simple at first but should be ready for at least the following rights:
- view
- use
- edit
- share

The key domain rule is that sharing is explicit. Shared Contexts do not become global by default.

## 6. Activation and Priority Control

The baseline model separates two kinds of control.

### 6.1 Inclusion control

`included` is non-destructive. It means the object remains part of the project but is either eligible or not eligible for AI working context.

This is intentionally different from deletion. Users need a way to keep material in the project without letting it continuously influence AI work.

### 6.2 Priority control

Priority is a simple ordinal signal:
- low
- normal
- high

Priority does not replace selection logic. It acts as a weight inside the already eligible context pool.

## 7. Visualization Model

The same domain model should support multiple views.

### 7.1 Card view as default

Card view is the primary operational view for Projects and Shared Contexts.

It is best suited for day-to-day work because it keeps the objects legible, supports direct actions, and does not require the user to think in hierarchy or graph structure first.

The default Project view should foreground:
- attached Shared Contexts
- included Project Items
- Goals
- recent or active Artifacts

### 7.2 List or directory view as management mode

List view is the inventory and maintenance mode.

It is useful for:
- scanning larger sets
- sorting and filtering
- batch include or priority actions
- structured maintenance

This view should reflect real containment only. Attached Shared Contexts should appear as linked references, not as if they were physically stored inside the project.

### 7.3 Graph view as inspection mode

Graph view is a secondary inspection mode for relationships.

It is useful for understanding:
- which Shared Contexts affect a Project
- which Project Items informed an Artifact
- how Goals, Artifacts, and context packages relate

It should be focus-driven rather than global. The graph is an explanatory surface, not the default navigation model.

## 8. AI-Ready Representations

The domain model must not be equated with the retrieval representation.

Each Project Item and each item inside a Shared Context should be capable of producing multiple AI-usable representations:
- source
- normalized content
- abstract
- chunks
- retrieval metadata

The source object remains the truth. Chunks and embeddings are derived operational forms.

The retrieval metadata layer should include stable baseline trust signals where available, such as source authority base, human validation status, provenance, and source type. Resolver-level confidence remains derived on top of this baseline.

This allows the system to choose between full text, abstract, or chunk-level evidence depending on task type, budget, and consumer profile.

## 9. Context Consumers

The system has three baseline context consumers.

### 9.1 Project Chat

The Project Chat is interactive, iterative, and conversational. It typically needs lighter, more adaptive context and should prefer starting from overview-level context before loading more detail.

### 9.2 Agent

An Agent from AgentCenter consumes context in a more task-driven way. It is less conversational and should receive a more deliberate and explicitly scoped context basis for its assignment.

### 9.3 Artifact Worker

The Artifact Worker is the execution mode that creates, revises, compares, or evaluates Artifacts. It requires the strictest context discipline and the strongest traceability because it changes durable work outputs.

## 10. Context Request and Resolver Baseline

All three context consumers should use one common context resolution contract.

The system should therefore define a Context Request that includes at least:
- consumer type
- project reference
- intent
- target
- allowed sources
- depth
- budget
- traceability requirement

This request is resolved into a Context Package rather than a loose list of documents.

The Context Package should be able to contain:
- active Goals
- Shared Context summaries
- selected Project Items
- selected chunks
- current Artifact state when relevant
- selection rationale

This keeps the context logic unified while still allowing different defaults for chat, agent execution, and artifact work.

The detailed request contract, selection policy, ranking logic, and package assembly behavior are defined in [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md).

## 11. Retrieval and Prompting Baseline

Retrieval should be policy-driven before it becomes similarity-driven.

The selection sequence should be:
1. determine the eligible pool from included Project Items, attached Shared Contexts, project-local Goals, and optionally relevant Artifacts
2. narrow by consumer type, intent, target, and budget
3. weight by priority and other metadata
4. choose the right representation for each selected object: full text, abstract, or chunks
5. assemble a layered prompt package

This means that attaching a Shared Context to a Project does not imply injecting all of its content into every prompt. It means the Shared Context is in force and eligible for selective use.

This document only defines the baseline retrieval stance. Detailed resolution flow and later structured-knowledge integration are defined in [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md) and [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md).

### 11.1 Representation heuristics

Baseline heuristics:
- Goals usually enter as full text because they are short and directive.
- Small, high-priority items may enter as full text.
- Large Shared Contexts should usually enter through abstracts first.
- Large source materials should usually enter through chunk retrieval.
- Existing Artifacts should usually enter as current-state summary plus focused excerpts.

### 11.2 Prompt package layers

A good prompt package should be layered:
- task frame
- relevant Goals
- active Shared Context layer
- project evidence layer
- current Artifact continuity layer when needed
- execution guardrails

## 12. Traceability

The system should preserve at least the effective basis of an Artifact operation.

For artifact creation or revision, the user should be able to understand:
- which Goals were active
- which Project Items were considered materially relevant
- which Shared Contexts were attached and in force
- which linked project references or live sources were materially in scope
- which context package was actually resolved for the operation

This traceability does not require exposing every retrieval score. It does require preserving the operative context basis in a legible way.

## 13. Consequences for Product Design

1. Workbench needs a first-class project model rather than only a chat-plus-files interaction pattern.
2. Clipboard-based inputs should be modeled as durable working items rather than disposable chat residue.
3. Shared Contexts should become a first-class reusable asset type.
4. Inclusion and priority should be explicit user controls before any fully automatic relevance policy is introduced.
5. Artifact work should be handled as a specialized context consumer with higher traceability expectations.
6. Retrieval, chunking, and embeddings should remain subordinate to the user-facing context model.

## 14. Open Questions

1. Should Shared Contexts be allowed to reference other Shared Contexts in a restricted, acyclic way in a later phase?
2. What is the minimum metadata set needed to make retrieval trustworthy without overloading the user?
3. When should the system automatically refresh abstracts, chunks, and embeddings after source changes?
4. Which artifact types need stronger context-basis inspection than others?
5. Which Project and Shared Context views should support bulk operations in wave one?