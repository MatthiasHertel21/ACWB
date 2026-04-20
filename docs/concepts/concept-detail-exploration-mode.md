# Concept Detail: Exploration Mode

Status: active
Scope: workbench

## Purpose

This document defines Exploration Mode as the low-friction entry space in Workbench for open-ended thinking before users commit to structured work.

It is the source of truth for:
- the interaction principle of exploration before structure
- the boundary between exploratory work and governed or structured work
- the transition model from exploration into use cases, concepts, deliverables, and promotion candidates
- the behavioral guardrails that keep exploration low-friction and reversible

This document is not the source of truth for cross-product execution contracts, reusable capability governance, or delivery artifact schemas. Those remain delegated to other concepts.

## Out of Scope

- AgentCenter capability lifecycle
- policy and risk model details beyond the exploration boundary
- final deliverable schemas
- promotion approval workflow details
- role definitions for users operating in Exploration Mode — the Prompt-to-Structure Curator and related hybrid roles are defined in [concept-detail-human-ai-teaming.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-human-ai-teaming.md)

## Source of Truth For

- Exploration Mode interaction model in Workbench
- exploration-specific transition affordances
- low-governance guardrails for ideation flows

## Depends On

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)

## Related Artifacts

- [usecase-uc2-exploration-mode.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc2-exploration-mode.md)
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Core Definition

Exploration Mode is a low-friction, assistant-first interaction space in Workbench that feels stateless at entry but can evolve into a stateful work context when the user decides to structure it.

Its purpose is to let users think, test hypotheses, change direction, and work with unfinished material without project setup, artifact setup, or governance pressure at the point of ideation.

The core rule is:

**Exploration should feel like chat, but it must not end as disposable chat.**

## Interaction Principle

Exploration Mode is the default surface for starting work when the user does not yet know the right structure.

The user should not have to start by creating a project, a delivery-ready artifact, or another formal artifact. The interface should center the dialogue with optional supporting layers rather than mandatory work objects.

Expected visible layers:
- primary dialogue surface
- optional context stack or context view
- optional interesting fragments
- optional emerging pattern hints

These secondary layers must stay visible enough to be discoverable but passive enough to avoid structural pressure.

Exploration should also support inline assistance at the point of work rather than only through one central chat turn. The assistant may operate on a selected fragment, an emerging artifact section, or another scoped piece of visible work when the interaction stays local, reversible, and non-disruptive.

## Background System Behavior

While the user is thinking, the system may observe signals such as:
- repeated concepts
- potential categories
- decision statements
- reusable fragments
- emerging use-case or concept patterns

The system may detect and retain these signals, but it must not force them into formal artifacts.

Permitted system behavior:
- passive thought tracking
- fragment detection
- pattern hint generation
- soft prompts for optional structuring
- ghost suggestions for likely next steps or lightweight structure
- inline rewrite, summarize, extract, or improve actions on explicit user selection

Forbidden default behavior:
- automatic structured artifact creation
- automatic promotion candidate creation
- automatic learning transfer
- implicit AgentCenter invocation

## Transition Model

Exploration does not automatically become structure. Transitions are explicit and user-initiated.

The primary transitions are:

1. Highlight to extract
User selects a fragment and turns it into a structured seed such as a use case, concept note, or reusable fragment.

2. Pattern hint to draft
The system may suggest that a recurring pattern could be structured, but the user decides whether to ignore or accept that transition.

3. Exploration to structured artifact
The user may request a structured output. The system then proposes a target structure and extracts relevant content into a formal artifact.

When the user asks for an answer, brief, summary, or draft that is clearly heading toward durable work, the default transition should prefer answer-first artifact behavior: return a useful answer immediately, but materialize it as an editable draft artifact rather than disposable chat text.

4. Exploration to promotion candidate
The user may explicitly mark reusable work as a candidate for governed reuse across projects. This transition must require an explicit user action and a separate confirmation step before a Promotion Candidate is created.

Each transition must be reversible at the interaction level. Suggestions can be ignored, drafts can be discarded, and exploratory material must not become binding by accident.

Thought streams must remain isolated by default. They may inform the live conversation, but they must not silently become governed reusable input.

Within Workbench, thought streams may still persist across sessions and later continue as the main chat of a Project or as a secondary project thread when the user decides to structure the work. This continuity is a Workbench-local state transition, not a governed cross-product transfer.

## Data Model Implication

Exploration should not directly create structured artifacts.

The primary exploration object should be a lightweight thought stream with optional fragments and optional pattern hints.

Recommended object roles:
- `thought stream`: ordered exploratory interaction state
- `fragment`: a user-selected or system-detected excerpt that may later be reused
- `pattern hint`: a non-binding structural observation

Formal work objects such as artifacts, use cases, concepts, or promotion candidates should only arise through explicit transitions.

The baseline thought-stream object may carry lightweight continuity state such as rolling summaries, pinned fragments, or open questions when those improve ongoing thinking. These aids remain subordinate to the thought stream and do not turn it into a reusable governed object.

When multimodal input is available, the thought stream may also incorporate files, screenshots, voice notes, or sketches as bounded exploratory inputs. These should enter the same exploration model rather than creating separate interaction modes.

## Governance Boundary

Exploration Mode is a low-governance zone inside Workbench.

Default rules:
- no AgentCenter call by default
- no policy-driven execution routing unless the user explicitly requests governed capability
- no automatic cost or optimization logic that changes the interaction contract
- no automatic learning effect on reusable assets
- no automatic Promotion Candidate creation from exploratory material

Hard safety, privacy, and enterprise boundary controls still apply. Low-governance does not mean unbounded behavior.

## Guardrails

The following guardrails are mandatory.

1. No hidden structure obligation.
The system must not quietly convert exploratory work into mandatory project structure.

2. No automatic promotion.
Reusable pattern detection may create hints, but promotion remains user-controlled and governance-controlled.

Promotion Candidate creation from a thought stream must require explicit user action and a separate confirmation step.

3. No implicit AgentCenter leak.
Exploration must remain clearly distinct from governed capability invocation.

Thought streams, fragments, and pattern hints must not be transferred into AgentCenter through hidden sync, background learning, or automatic promotion pathways.

4. Reversibility first.
Exploratory suggestions, fragments, and draft transitions must be ignorable, deletable, or discardable.

5. Isolated thinking first.
Exploration may provide a temporary assistant thinking surface, but this surface must remain operationally isolated until the user explicitly converts material into a governed transfer path.

6. Suggestions must stay ambient.
Exploration should prefer ghost suggestions, faded structural affordances, and context-local actions over noisy prompt lists or repetitive interruption patterns.

## Product Role In The System

Exploration Mode is one of the key reasons Workbench is not just another governed enterprise console.

It is the bridge between unstructured ideation and structured enterprise execution:
- chat-like at entry
- stateful when useful
- structured on demand
- governed only when needed

This makes Exploration Mode a Workbench-native interaction principle, not just another use case.

The intended feeling is:
- answer-first rather than workflow-first
- artifact-ready rather than disposable
- suggestion-led rather than prompt-heavy
- multimodal when useful, but still one coherent exploration surface

## Open Questions

- How persistent should a thought stream be across sessions by default?
- Which passive side panels should be visible in wave one without creating visual pressure?
- Which explicit transition actions must exist in the first usable slice: extract, draft, deliverable, promotion candidate, or all of them?