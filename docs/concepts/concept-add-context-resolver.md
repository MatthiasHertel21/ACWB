# Concept Add: Context Resolver

Status: draft
Scope: cross-product
Source of Truth For: context request contract, context package contract, selection policy, ranking signals, representation choice, consumer-specific defaults
Out of Scope: project and shared context domain model, claim extraction pipeline, graph database selection, embedding vendor choice, final prompt template wording
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-human-ai-teaming.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-human-ai-teaming.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
Related Artifacts:
- [concept-add-claim-processing.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-processing.md)
- [usecase-uc14-claim-aware-answer-explanation.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc14-claim-aware-answer-explanation.md)
- [usecase-uc15-claim-contradiction-and-tension-handling.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc15-claim-contradiction-and-tension-handling.md)
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## 1. Purpose

This document defines how the system resolves effective working context for a concrete AI operation.

The goal is not generic retrieval. The goal is a controlled, explainable mechanism that turns the user-facing project and shared-context model into an operative context package for chat, agent execution, or artifact work.

## 2. Core Thesis

The Context Resolver is the policy and assembly layer between the domain model and model prompting.

It should not start from all indexed data and search blindly. It should start from the eligible user-controlled working space, narrow that space according to the current task, and only then perform ranking, representation choice, and prompt assembly.

The Context Resolver is therefore not equivalent to vector search. Retrieval is one tool inside the resolver, not the resolver itself.

## 3. Resolver Responsibilities

The Context Resolver is responsible for:
- receiving a Context Request
- determining the eligible context pool
- applying request-specific selection rules
- weighting and ranking eligible material
- choosing the right representation for each selected object
- assembling a Context Package
- preserving legible selection rationale

The Context Resolver is not responsible for defining the project model or for replacing source truth with fully abstracted knowledge graphs.

## 4. Context Consumers

The resolver serves three baseline consumers:
- Project Chat
- Agent
- Artifact Worker

These are different operational consumers, but they should use one shared resolver contract.

## 5. Context Request

Every consumer should issue a Context Request with at least the following fields:
- consumer type
- project reference
- intent
- target
- allowed sources
- depth
- budget
- traceability requirement

Optional later fields may include:
- preferred output mode
- strictness level
- freshness preference
- conflict sensitivity

The request contract should stay compact. Complexity should live in resolver policy, not in bloated request payloads.

### 5.1 Minimal request schema

The minimal request schema should be explicit enough to drive deterministic resolution behavior without turning into a low-level retrieval API.

Recommended minimum fields:
- `consumer_type`: `project-chat | agent | artifact-worker`
- `project_ref`: the project in which the operation is executed
- `intent`: `ask | analyze | summarize | draft | revise | evaluate | compare`
- `target_type`: `conversation | project | item | goal | artifact`
- `target_ref`: optional object reference when the target is specific
- `allowed_sources`: subset of `project_items | shared_contexts | goals | artifacts`
- `depth`: `overview | focused | deep`
- `budget`: `small | medium | large`
- `traceability`: `low | normal | high`

This schema is intentionally narrow. It captures what the resolver needs to know without forcing the caller to micro-manage retrieval mechanics.

### 5.2 Request semantics

The resolver should interpret the request fields in a stable way.

- `consumer_type` defines the operational profile, not the UI surface.
- `intent` defines the work being attempted, not only the output format.
- `target_type` and `target_ref` define the center of gravity for ranking.
- `allowed_sources` defines the hard source boundary for the request.
- `depth` controls how much abstraction versus detail is preferred.
- `budget` constrains context volume and retrieval breadth.
- `traceability` controls how much selection rationale and replay information must be preserved.

### 5.3 Invalid request handling

The resolver should reject or normalize malformed requests early.

Examples:
- `artifact-worker` with no artifact target for a revision task should be rejected.
- `target_ref` pointing to an object outside the project should be rejected.
- `allowed_sources` that exclude all eligible sources should return an empty but explicit package, not silent fallback behavior.
- unsupported `intent` values should be normalized only when the mapping is obvious; otherwise the request should fail fast.

## 6. Eligible Context Pool

The resolver should first determine what is eligible before it decides what is useful.

The baseline eligible pool consists of:
- included Project Items
- attached Shared Contexts
- active Goals
- optionally relevant Artifacts when the task involves continuity or revision

This is a hard boundary. Material outside the eligible pool should not silently enter a context package.

When the workspace model supports them, attached live sources and explicit linked-project references may enter the eligible pool as project-scoped evidence. They do not change the resolver contract into open-ended global retrieval; they remain bounded by explicit user-visible scope.

## 7. Selection Flow

The resolver should operate in five stages.

### 7.1 Eligibility

Build the candidate set from the bounded working space defined by the project model.

### 7.2 Task narrowing

Reduce that candidate set based on:
- consumer type
- intent
- target
- budget
- traceability requirement

### 7.3 Weighting and ranking

Rank the remaining candidates using explicit signals such as:
- priority
- recency
- source authority
- source type
- consistency
- human validation
- consumer fit
- target fit

### 7.4 Representation choice

For each selected object, decide whether to use:
- full text
- abstract
- chunk-level evidence
- artifact state summary

### 7.5 Package assembly

Assemble a structured Context Package rather than returning raw retrieval results.

## 8. Ranking Signals

The resolver should favor explainable signals over opaque scoring.

Baseline ranking signals:
- `priority`: user-specified low, normal, high
- `recency`: newer evidence or sources may outrank older ones where appropriate
- `source authority`: not all sources should carry the same weight
- `consistency`: isolated contradictory material should be treated carefully
- `human validation`: user-confirmed material should outrank unconfirmed material
- `consumer fit`: the same source may be more useful for an Artifact Worker than for Project Chat
- `target fit`: context close to the current object of work should outrank generic background context

The resolver may compute internal scores, but the system should preserve human-readable reasons for why material was included.

## 9. Representation Choice

The resolver should not treat all selected material as one uniform text blob.

Baseline representation rules:
- Goals usually enter as full text because they are short and directive.
- Small, high-priority Project Items may enter as full text.
- Large Project Items usually enter through chunk-level evidence.
- Large Shared Contexts should usually enter through an abstract first, with supporting excerpts only when needed.
- Existing Artifacts should usually enter through a current-state summary plus focused excerpts.

This means the resolver chooses not only which objects matter, but also which form of those objects is fit for the current task.

## 10. Context Package

The resolver output should be a Context Package with clear sections, not a list of arbitrary snippets.

The package should be able to include:
- active Goals
- Shared Context summaries
- selected Project Items
- selected chunks
- current Artifact state when relevant
- execution guardrails
- selection rationale

If the current workspace scope includes them, the project evidence layer may also contain attached live-source evidence and explicitly linked-project evidence, but these should remain visibly distinguished from reusable Shared Context material.

The package is the effective context basis for one operation.

### 10.1 Minimal package schema

The package should be a structured object with typed sections.

Recommended minimum fields:
- `request_echo`: normalized copy of the effective request
- `package_profile`: `overview | focused | deep`
- `active_goals`: selected project goals
- `shared_context_layer`: summaries and supporting excerpts from active Shared Contexts
- `project_evidence_layer`: selected Project Items and chunks
- `claim_evidence_layer`: optional claim summaries, contradictions, topic summaries, or other structured claim-derived evidence
- `artifact_continuity_layer`: current artifact state and focused excerpts when relevant
- `guardrails`: execution constraints or reminders derived from context and task
- `selection_rationale`: human-readable explanation of major inclusion and omission decisions
- `basis_mode`: `logical-current | historical-snapshot`
- `basis_record`: effective source references, content hashes, or snapshot references used for the operation
- `trace_record_ref`: optional reference for audit, replay, or later inspection

This package schema should remain stable across consumers even if some sections are empty.

When no Claim Network is available, `claim_evidence_layer` remains empty. When a Claim Network is available, it acts as an additional typed evidence layer rather than replacing source-based sections.

### 10.1 Replay semantics

The system should distinguish clearly between two replay modes.

- `logical-current`: replay the same request logic against the current project and Shared Context basis
- `historical-snapshot`: replay against the effective basis that was actually used when the original package was assembled

This distinction matters because Shared Contexts are live-referenced and may change after an operation.

The same issue applies to linked-project references and attached live-source evidence. Durable operations should preserve enough basis information to distinguish current logical scope from the exact evidence actually used.

For ordinary chat and lightweight exploratory use, logical-current replay is often sufficient.

For artifact creation, artifact revision, or other durable operations with high traceability requirements, the system should preserve enough basis information to support historical-snapshot replay, or at minimum a precise reconstruction of the effective source basis.

### 10.2 Package quality criteria

The resolver should not optimize only for relevance. A good package should be:
- bounded: it respects budget and source boundaries
- legible: the user can understand why it was assembled this way
- fit for task: it matches the current consumer and intent
- non-redundant: it avoids repeated evidence unless repetition itself is informative
- continuity-aware: it preserves enough state for iterative work when required
- replay-aware: it preserves enough basis information for the required replay mode

### 10.3 Omission handling

Omitted material matters in high-trust workflows.

The package should therefore be able to preserve a compact omission record such as:
- omitted because of budget
- omitted because of low fit
- omitted because superseded by more recent evidence
- omitted because source category was disallowed

This omission record does not need to be part of the model prompt, but it should exist for inspection in high-traceability flows.

## 11. Consumer Defaults

### 11.1 Project Chat

Project Chat should default to:
- lighter context packages
- overview depth first
- fast adaptation to the latest user turn
- selective follow-up loading when needed

Recommended default request profile:
- `intent`: inferred from latest turn when possible
- `target_type`: `conversation`
- `allowed_sources`: `project_items | shared_contexts | goals`
- `depth`: `overview`
- `budget`: `medium`
- `traceability`: `normal`

When the user has explicitly attached live sources or linked-project context, Project Chat may include them within the same bounded request path instead of bypassing resolver policy.

### 11.2 Agent

Agent execution should default to:
- more deliberate scoping
- broader evidence base than chat when justified
- stronger use of task intent and target
- explicit guardrails and source basis

Recommended default request profile:
- `intent`: explicit from assignment
- `target_type`: `project | item | artifact`
- `allowed_sources`: `project_items | shared_contexts | goals | artifacts`
- `depth`: `focused`
- `budget`: `large`
- `traceability`: `normal`

### 11.3 Artifact Worker

Artifact work should default to:
- focused context packages
- high traceability
- stronger continuity with current artifact state
- conservative inclusion of only materially relevant evidence

Recommended default request profile:
- `intent`: `draft | revise | evaluate | compare`
- `target_type`: `artifact`
- `allowed_sources`: `project_items | shared_contexts | goals | artifacts`
- `depth`: `focused`
- `budget`: `medium`
- `traceability`: `high`

## 12. Example Resolution Flows

The following examples illustrate how the same resolver behaves differently for each consumer without changing the underlying contract.

### 12.1 Project Chat asks a broad question

Example request shape:
- consumer type: `project-chat`
- intent: `ask`
- target type: `conversation`
- allowed sources: `project_items | shared_contexts | goals`
- depth: `overview`
- budget: `medium`

Expected resolution behavior:
- include active Goals as full text
- include short Shared Context summaries, not full policy bodies
- include only a small set of highly relevant Project Items
- prefer abstract-level context first and defer chunk loading until the conversation narrows

### 12.2 Agent prepares a structured analysis

Example request shape:
- consumer type: `agent`
- intent: `analyze`
- target type: `project`
- allowed sources: `project_items | shared_contexts | goals | artifacts`
- depth: `focused`
- budget: `large`

Expected resolution behavior:
- include active Goals
- include summaries from all attached Shared Contexts that fit the task
- retrieve broader evidence from Project Items using chunks where needed
- include prior Artifacts only when they help continuity or prevent duplication
- produce stronger guardrails and source-basis rationale than Project Chat

### 12.3 Artifact Worker revises an artifact draft

Example request shape:
- consumer type: `artifact-worker`
- intent: `revise`
- target type: `artifact`
- target ref: current artifact draft
- allowed sources: `project_items | shared_contexts | goals | artifacts`
- depth: `focused`
- budget: `medium`
- traceability: `high`

Expected resolution behavior:
- include active Goals directly
- include current artifact state summary and focused excerpts
- include only materially relevant Project Items and supporting chunks
- include Shared Context abstracts plus only the most relevant supporting excerpts
- preserve a richer selection rationale and replayable trace record

If linked-project or live-source evidence materially affects the revision, the trace record should preserve that fact explicitly rather than flattening everything into generic project evidence.

## 13. Traceability and Confidence

The resolver should preserve a legible explanation of why a context package looks the way it does.

At minimum, the system should be able to explain:
- which context sources were eligible
- which ones were selected
- which ones were omitted because of budget or low fit
- which ranking signals materially influenced inclusion

Where replay is required, the system should also be able to explain whether the record supports logical-current replay only or historical-snapshot replay.

Confidence should not be presented as a magic score. It should be backed by reasons such as:
- supported by multiple sources
- supported by high-authority sources
- recently updated
- manually confirmed
- currently contradicted by other evidence

## 14. Relationship to Claim Network

The Context Resolver must work in baseline form without a Claim Network.

Later, it may consume structured claims, conflicts, or topic summaries as an additional evidence layer. That is an extension, not a prerequisite. The detailed claim model is defined in [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md), and the operational generation, evaluation, and linking contract is defined in [concept-add-claim-processing.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-processing.md).

This extension path is directly relevant for the resolver-facing behavior in [usecase-uc14-claim-aware-answer-explanation.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc14-claim-aware-answer-explanation.md) and [usecase-uc15-claim-contradiction-and-tension-handling.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc15-claim-contradiction-and-tension-handling.md).

## 15. Consequences for Product Design

1. Retrieval should be a bounded operation inside user-controlled scope.
2. The system needs a first-class Context Request and Context Package abstraction.
3. The resolver should favor explainable ranking over hidden relevance magic.
4. Different AI consumers should share one resolver while keeping different defaults.
5. Prompt assembly should be layered and typed rather than flat and undifferentiated.

## 16. Open Questions

1. Which ranking signals should be user-visible in wave one, and which should remain internal?
2. How aggressively should the resolver expose omitted but near-threshold material for inspection?
3. Which budgets should be fixed by consumer type, and which should be task-specific overrides?
4. When should the resolver escalate from abstract-level inclusion to chunk-level evidence for Shared Contexts?
5. Which operations require a persistently stored Context Package for later audit and replay?