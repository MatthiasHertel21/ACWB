# Concept Add: Intent Routing And Tool Invocation

Status: draft
Scope: cross-product
Source of Truth For: intent classes for bounded automation, routing stages, tool invocation contract, freshness handling, user-control rules for external access
Out of Scope: final vendor choice for tool-calling models, final weather provider selection, full AgentCenter capability catalog, final UI pixel specification
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-human-ai-teaming.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-human-ai-teaming.md)
- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md)
- [concept-detail-transition-and-invocation-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-transition-and-invocation-model.md)
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
Related Artifacts:
- [usecase-uc3-governed-capability-invocation.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc3-governed-capability-invocation.md)
- [best-practices.md](/home/ga/fb1/agentcenter/docs/reference/best-practices.md)
- [spike-sprint-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-03-external-evidence-and-hardening.md)
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## 1. Purpose

This document defines how the system should recognize user intent, decide whether local context is sufficient, and invoke bounded tools or governed capabilities when fresh or structured external action is required.

The goal is not to make Workbench silently autonomous. The goal is to make live-source and tool-augmented behavior predictable, reviewable, and policy-bounded.

## 2. Core Thesis

Intent recognition and tool invocation should be treated as a routing problem, not as a prompt trick.

The system should first determine what kind of task the user is attempting, then decide whether:
- local grounded answering is sufficient
- local answering needs explicit external evidence
- a bounded local tool should run
- a governed AgentCenter capability should be invoked
- clarification or refusal is required

This means function calling is only one stage inside a larger routing architecture.

## 3. Problem Statement

The current explicit web-search flow is correct for exploration because it keeps external evidence visible and user-controlled.

It is not sufficient for requests such as:
- `What is the weather in Berlin today?`
- `Check whether this regulation changed this week.`
- `Compare the latest pricing from the official site.`

In these cases, the user intent implies freshness or live verification. If the system answers only from local project context, the result will often be wrong or evasive.

The system therefore needs a first-class way to detect freshness-sensitive intent and route it through the right retrieval or execution path.

## 4. Design Principles

1. Intent routing must prefer explicitness over hidden autonomy.
2. Freshness-sensitive tasks must not be answered as if local context were sufficient.
3. Deterministic policy and capability checks should run before model-driven planning.
4. Tool invocation must use typed contracts, not free-form text protocols.
5. External evidence should remain ephemeral by default until the user attaches or promotes it.
6. The system should expose whether an answer is local-only, live-source-assisted, or capability-executed.
7. Workbench should keep lightweight autonomy; regulated or high-impact execution should escalate to AgentCenter.

## 5. Intent Classes

The router should normalize user requests into a small set of operational intent classes.

Recommended baseline classes:
- `local-answer`: answer from current project context only
- `local-analysis`: analyze current project context only
- `live-fact-query`: requires fresh or currently valid external information
- `live-verification`: verify a statement against current external sources
- `bounded-tool-task`: use a local bounded tool such as search, fetch, extract, transform, or summarize
- `governed-capability-task`: requires policy-bound or enterprise-governed execution in AgentCenter
- `clarification-required`: request is underspecified or ambiguous in a way that blocks safe routing
- `disallowed`: request conflicts with policy or allowed capabilities

The taxonomy should stay small. A compact set of stable classes is more useful than a large tree of fragile micro-intents.

## 6. Routing Decision Model

Routing should happen in four decision layers.

### 6.1 Policy and mode pre-check

Before any model planning, the system should evaluate hard constraints such as:
- current product mode
- network availability
- allowed tool families
- tenant or policy restrictions
- whether automatic external access is allowed in the current surface

If a hard constraint blocks execution, the system should not ask the model to improvise around it.

### 6.2 Deterministic signal pass

A lightweight deterministic pass should look for strong routing signals such as:
- explicit freshness markers: `today`, `current`, `latest`, `this week`, `right now`
- domain markers: `weather`, `stock price`, `exchange rate`, `opening hours`, `official site`
- explicit action verbs: `check`, `verify`, `look up`, `search`, `compare live`
- user requests for governed actions or enterprise systems

This layer should bias routing strongly but should not be the only decision mechanism.

### 6.3 Model planner pass

If deterministic signals do not decide the route fully, a planner model should produce a structured routing decision.

The planner should not answer the user question directly. It should only produce a machine-readable decision about:
- inferred intent class
- freshness requirement
- confidence
- whether local context is sufficient
- whether a tool is needed
- whether user confirmation is required
- whether escalation to AgentCenter is required

### 6.4 Execution controller

A non-LLM controller should validate the planner output against policy, tool schemas, rate limits, and known system state before any invocation happens.

The execution controller is the final authority for whether a tool call is allowed.

## 7. Function Calling Architecture

The system should adopt a planner-controller-tool pattern.

### 7.1 Recommended stages

1. receive user turn
2. resolve current local context and session state
3. run policy and mode pre-check
4. run deterministic signal pass
5. run planner model only if still needed
6. validate plan in execution controller
7. execute zero or more bounded tool calls
8. normalize tool outputs into a response envelope
9. synthesize the final user-facing answer with visible provenance

### 7.2 Why this pattern is preferred

This pattern is stronger than direct model-to-tool autonomy because it:
- keeps policy enforcement outside the model
- makes failures inspectable by stage
- reduces accidental tool misuse
- makes testing easier through plan fixtures and controller tests
- allows Workbench and AgentCenter to share routing principles while using different execution backends

## 8. Tool Contract Model

Tool invocation should rely on a static registry of typed tool contracts.

Each tool entry should define at least:
- `tool_name`
- `purpose`
- `input_schema`
- `output_schema`
- `side_effect_level`: `none | local-state | external-write`
- `freshness_profile`: `local | near-live | live`
- `requires_confirmation`
- `allowed_modes`
- `timeout_budget`
- `retry_policy`

The planner must select only from this registry. It must not invent tool names or payload fields.

### 8.1 Plan schema

The planner output should be a typed plan object rather than free text.

Recommended minimum fields:
- `intent_class`
- `reason`
- `freshness_required`: boolean
- `local_context_sufficient`: boolean
- `confidence`
- `requires_user_confirmation`: boolean
- `tool_calls`: ordered list of proposed calls
- `fallback_mode`: `answer-local | ask-clarification | deny | escalate`

### 8.2 Execution rules

The controller should enforce at least these rules:
- reject unknown tools
- reject malformed payloads
- cap the number of tool calls per turn
- cap total wall-clock execution budget
- block external-write tools without explicit confirmation
- block governed-capability tasks from local-only execution
- record tool-call traces for replay and diagnosis

## 9. Freshness And Weather Handling

Weather is a canonical live-fact query and should be treated as such.

The system should not rely on general chat behavior for weather-style prompts. It should route them explicitly.

Recommended policy:
- prefer a dedicated weather provider contract over generic web search
- if no domain-specific provider exists yet, use a bounded live-source fallback such as search plus fetch
- label the answer as externally sourced and time-sensitive
- do not persist fetched weather content automatically into durable project context

The same principle applies to other freshness-sensitive domains such as market data, breaking news, current regulations, and current website state.

## 10. User Control Model

Automatic external access should not be all-or-nothing.

The system should support three control modes:
- `manual`: user explicitly searches or invokes the tool
- `suggested`: system detects likely need for live evidence and proposes the tool path before executing
- `auto-bounded`: system may run a low-risk read-only tool automatically within configured limits

Workbench should begin with `suggested` as the default for external live access. This preserves user trust and makes the routing decision visible.

AgentCenter may support stronger automation when policy, entitlement, and audit requirements are satisfied.

## 11. UX Implications

The UI should expose routing state explicitly.

Recommended baseline signals:
- `Local answer only`
- `Live source suggested`
- `Live source used`
- `Governed capability invoked`

For suggestion mode, the user should see a short preflight message such as:

`This request likely needs current external information. Search live sources before answering?`

If the user accepts, the resulting evidence should be visible and inspectable before or alongside the answer.

## 12. Failure Handling

Failure behavior should stay bounded and legible.

Recommended rules:
- if required live access is unavailable, say so explicitly
- if the planner is uncertain, ask a clarification question instead of guessing
- if tool output is weak or contradictory, show the limitation rather than fabricating certainty
- if all tool calls fail, do not silently fall back to stale local answers for freshness-sensitive tasks

## 13. Observability And Test Strategy

The routing stack should be testable at four layers:
- intent classification fixtures
- planner output schema tests
- execution-controller policy tests
- end-to-end flow tests for representative prompts

Representative prompts should include:
- `What is the weather in Berlin today?`
- `Verify whether our cited regulation changed this week.`
- `Summarize the attached PDF.`
- `Use the governed reimbursement workflow for this request.`

The logs should preserve at least:
- detected intent class
- whether freshness was required
- whether a tool was suggested or auto-run
- executed tool names
- failure reason or block reason

## 14. Delivery Phasing

The recommended delivery path is incremental.

### Phase 1

Add routing detection and suggestion mode for live-source queries in Workbench.

Scope:
- deterministic freshness heuristics
- planner schema for `local-answer` vs `live-fact-query`
- user-visible suggestion banner
- bounded search-plus-fetch execution path

### Phase 2

Add a formal planner-controller-tool registry with typed contracts and richer replay logs.

Scope:
- static tool registry
- controller validation layer
- plan traces
- stronger automated tests

### Phase 3

Add domain-specific read-only tools where generic web search is too weak.

Scope:
- weather provider abstraction
- official-site fetch patterns
- source trust scoring for live verification

### Phase 4

Connect governed routing paths from Workbench into AgentCenter.

Scope:
- execution envelope for governed capability invocation
- policy-bound escalation
- cross-product traceability

## 15. Recommendation

Adopt intent-aware routing as a first-class architectural layer.

Do not implement `automatic web search` as an isolated UX patch. It should be introduced through a planner-controller-tool architecture with explicit user-control modes, typed tool contracts, and clear freshness handling.