# Concept Detail: Transition and Invocation Model

Status: draft
Scope: cross-product
Source of Truth For: invocation classes, transition logic between suggestion and governed execution, user-control model for invocation, transparency rules for governed capability use, failure and degradation behavior at the moment of invocation
Out of Scope: detailed screen design, copywriting, policy semantics, execution envelope field schema, learning envelope content schema, capability routing algorithms, sprint-level implementation planning
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)
- [concept-detail-human-ai-teaming.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-human-ai-teaming.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)
Related Artifacts:
- [usecase-uc1-workbench-operational-knowledge-work.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc1-workbench-operational-knowledge-work.md)
- [usecase-uc2-exploration-mode.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc2-exploration-mode.md)
- [usecase-uc3-governed-capability-invocation.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc3-governed-capability-invocation.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## 1. Purpose

This document defines how the system moves from detected opportunity to visible user-facing action and, when needed, to governed capability invocation.

Its purpose is to close the operational gap between Exploration Mode, cross-product contracts, and the Human-AI Teaming model. It defines how the assistant may suggest, prepare, or request governed capability use without reintroducing agent UX, hidden automation, or governance leakage into the Workbench experience.

## 2. Core Thesis

The system must not force a trade-off between low-friction work and governed execution at the moment of use.

That balance is only possible if the transition from AI recognition to user-facing action is defined as a first-class model rather than left to per-feature implementation.

The assistant may prepare the next sensible step. It must not silently push the user across the boundary from exploration to structure or from Workbench work into governed AgentCenter execution.

## 3. Position In The System

This concept sits between three existing layers:
- Exploration Mode, which defines how work starts and stays low-friction
- Cross-Product Interaction, which defines the contracts between Workbench and AgentCenter
- Human-AI Teaming, which defines who decides and who acts

This document defines the missing operational behavior between those layers.

It does not define policy semantics, capability internals, or screen layouts. It defines how the system behaves at the moment when it believes a transition or invocation may be useful.

## 4. Invocation Classes

The system must distinguish between the following invocation classes.

### 4.1 Suggestion only

The assistant identifies a potentially useful next step but does not prepare or trigger execution.

Examples:
- a pattern hint in Exploration Mode
- a suggestion to create structure
- a suggestion that a governed capability may help

This class must be ignorable and non-blocking.

### 4.2 Prepared action

The system may prepare an action path so the user can execute it with one explicit confirmation.

Examples:
- a prepared draft transition
- a prepared governed invocation with pre-filled context

Prepared action is the default class for assistant-guided invocation because it preserves speed without becoming hidden automation.

Prepared action must remain typed.

Recommended prepared-action subtypes:
- `lightweight`: local preparation that remains fully inside Workbench and can be executed or dismissed with one explicit action
- `preview-based`: the system shows the intended effect before the user confirms execution
- `confirmation-required`: the system prepares a governed path that requires explicit confirmation before any cross-product execution
- `multi-step preparation`: the system prepares a path but requires additional user choices because capability, policy, or scope is still ambiguous

Any prepared action that crosses the product boundary into AgentCenter must be at least `confirmation-required`.

### 4.3 Explicit governed invocation

Workbench sends an execution request to AgentCenter only after explicit user action or another explicitly defined governed trigger.

This is the only class that crosses the product boundary for runtime execution.

### 4.4 Governed block or escalation

The system may determine that the requested step cannot proceed in the current mode.

Examples:
- governed capability required
- policy approval required
- user not entitled
- allowed cost budget exceeded

This class must explain the block or escalation path without forcing hidden invocation.

## 5. Trigger And Non-Trigger Logic

The system should decide whether to remain silent, suggest, prepare, or require a governed path according to explicit rules.

### 5.0 Trigger strength levels

Trigger evaluation should use explicit strength levels so invocation behavior does not drift across features.

- `weak`: suggestion only is allowed; prepared action is not justified
- `medium`: suggestion is appropriate; prepared action may be justified when the task context is already specific enough
- `strong`: prepared action is the preferred default; suggestion only is still acceptable when ambiguity remains
- `required`: the requested outcome cannot proceed in the current mode without a governed path or explicit escalation

These levels are not user-facing labels. They are system-side behavior classes that determine what the product may surface.

### 5.1 Trigger signals

The system may surface a suggestion or prepared action when one or more of the following are true:
- the task exceeds local drafting or structuring confidence
- a recognizable pattern matches a known governed capability
- domain, policy, or risk conditions indicate that governed execution is the preferred path
- the user asks for a result type strongly associated with governed execution
- the user has already accepted similar invocation patterns in the same work context

The system should not treat all trigger signals equally. Pattern recognition alone is usually weak or medium. Explicit user requests, policy constraints, or domain-sensitive requirements may elevate the trigger to strong or required.

### 5.2 Non-trigger rules

The system must not surface invocation aggressively in the following cases:
- the user is in open-ended Exploration Mode without a clear execution request
- the likely next step is still ambiguity reduction rather than execution
- the only basis for invocation is general optimization, monetization, or system preference
- the invocation would create governance pressure where no governance need is present

### 5.3 Exploration-specific rule

In Exploration Mode, the default behavior is suggestion only.

Prepared action and explicit governed invocation must remain opt-in. Exploration Mode must not drift into a hidden execution launcher.

If Exploration Mode suppression and invocation trigger strength conflict, Exploration Mode suppression wins unless the user expresses clear execution intent or requests a governed outcome explicitly.

### 5.4 Governance-required rule

The system may determine that a governed path is required for a requested action.

This means the system may require governance-aware execution to continue. It does not mean the system may silently trigger that execution.

When a governed path is required, the system should surface either:
- a prepared governed action awaiting explicit confirmation
- or a governed block or escalation path

It must not silently upgrade a suggestion into execution.

## 5.5 Interaction style principles

Invocation behavior should follow a small set of cross-product interaction style principles.

1. Non-interruptive by default.
Suggestions should prefer inline or context-local presentation over disruptive modal interruption.

2. Escalate only on strong signal.
The system should not raise the interaction cost of invocation unless trigger strength or policy need clearly justifies it.

3. No forced modal behavior for low-confidence opportunities.
Weak or exploratory opportunities should not block work.

4. One clear next step beats many competing prompts.
The system should prefer one recommended path over noisy over-presentation.

5. Hidden automation is prohibited.
Speed gains must come from prepared action, not from silent boundary crossing.

## 6. Control And Reversibility Model

Human agency at the moment of transition is mandatory.

### 6.1 Control rules

The user must be able to:
- accept a suggestion
- ignore a suggestion
- decline a prepared action
- continue without governed invocation when policy allows
- choose among eligible alternatives when more than one governed path exists

Prepared action must never remove the user's ability to stay in local Workbench flow when policy still permits that local path.

### 6.2 Reversibility rules

The system must preserve reversibility wherever the operation is still local to Workbench.

This means:
- suggestions must be dismissible
- prepared actions must be cancelable
- structural transitions must not become binding by accident

Governed execution outcomes may create durable effects, but the decision to trigger them must be explicit and reviewable.

## 7. Transparency Model

The system should minimize agent-management burden without collapsing transparency to zero.

### 7.1 Default transparency

For ordinary users, the system should make the following visible when relevant:
- that a governed capability is being used
- that a suggestion came from the assistant
- that a step is blocked, escalated, or review-bound
- the minimal reason why this governed path was recommended

The user should not need to understand agent internals to understand that the system crossed into governed execution.

The default transparency layer should stay capability-oriented rather than agent-oriented. Workbench should explain the useful capability being applied, not force ordinary users into agent selection or configuration language.

### 7.2 Power-user and inspection transparency

The system may expose deeper traces, alternatives, or reasoning in inspection-oriented contexts.

These deeper views must remain optional. They must not be required for normal use.

Recommended optional inspection elements:
- capability summary and trust level
- why this capability was selected instead of local handling or another governed path
- which context and data classes were used
- which policy or approval rule affected execution
- which domainpack or governed guidance materially influenced the result

These elements form an explainability snapshot for the specific invocation. They are request-bound inspection artifacts, not a requirement for day-to-day flow.

## 7.4 Alternatives handling

When multiple governed capabilities are viable, the default behavior should be:
- present one recommended option
- allow the user to inspect alternatives on demand

The system should surface alternatives immediately only when:
- there is no clearly dominant recommendation
- alternatives differ materially in governance, cost, latency, or output quality
- the user has entered an inspection-oriented or power-user mode

The system must avoid both hidden black-box routing where uncertainty is high and unnecessary option overload where one recommendation is clearly sufficient.

### 7.3 Prohibited transparency failure

The system must not create the illusion that work remained purely local when a governed capability actually executed.

The system should also avoid the opposite failure mode: exposing so much routing detail that users feel forced into operational capability management just to continue their work.

## 8. Failure And Degradation Behavior

Failure handling at the moment of invocation is part of the product model, not an implementation detail.

### 8.1 Failure classes

The system must account for at least:
- no suitable governed capability available
- policy denial
- entitlement failure
- human approval required
- timeout or service unavailability
- cost limit reached

### 8.2 Required behavior

When invocation cannot proceed, the system must:
- explain the failure or block in user-meaningful terms
- preserve the local work context
- offer the best available fallback when one exists
- avoid implying that the user did something wrong when the cause is policy or system-side limitation

### 8.3 Degradation principle

Workbench must degrade toward useful local assistance rather than dead-end governance messaging wherever policy permits.

When AgentCenter is unavailable but local handling is still allowed, the system should explicitly indicate that governed capability is unavailable and continue with the strongest permitted local assistance path.

## 8.4 Repetition And Adaptation Rules

The system may adapt invocation behavior within a bounded local scope, but this adaptation must not become hidden cross-boundary learning.

Allowed adaptation patterns:
- session-level adaptation to recently accepted invocation patterns
- reversible local preference patterns inside the current work context
- local suppression of repeatedly declined weak suggestions
- local preference for accepted prepared-action presentation patterns when the user repeatedly chooses the same path

Disallowed adaptation patterns:
- implicit transfer of invocation behavior into AgentCenter reusable knowledge
- durable cross-project behavior change without explicit governed learning path
- invisible escalation of invocation aggressiveness based only on monetization or system optimization goals

Any durable learning from invocation behavior must flow through the explicit learning and governance model, not through hidden assistant adaptation.

## 9. Relationship To Adjacent Concepts

### 9.1 Exploration Mode

Exploration Mode defines the low-governance entry space and its guardrails.

This concept defines how transition and invocation behavior must respect those guardrails.

### 9.2 Cross-Product Interaction

Cross-Product Interaction defines the contracts by which Workbench and AgentCenter communicate.

This concept defines when and how those contracts become visible or actionable in the user flow.

### 9.3 Human-AI Teaming

Human-AI Teaming defines who decides and what remains human.

This concept operationalizes that model at the moment of suggestion, escalation, and governed invocation.

### 9.4 Knowledge Governance And Learning

Knowledge Governance and Learning defines how reusable learning and promotion move across the product boundary.

This concept must not weaken those rules by treating invocation as a hidden learning path.

Invocation behavior may create candidate learning signals, but only through explicit handoff points.

These handoff points should be:
- explicit user review or correction after invocation
- explicit acceptance or rejection patterns that are allowed to become learning-envelope input
- structured post-execution signals that remain bounded, auditable, and policy-classified

Invocation patterns may inform a later Learning Envelope. They must not become reusable learning automatically.

## 10. Consequences For Product Design

1. Invocation behavior must be centrally defined, not feature-local.
2. Assistant-guided prepared action should be the default governed-execution pattern.
3. Exploration Mode must remain suggestion-first and invocation-light.
4. Governance-required execution must remain explicit rather than hidden.
5. Failure and fallback behavior must be designed as first-class experience paths.
6. The system must not need visible agent-management UX to remain transparent and governable.
7. Trigger strength and prepared-action type must be implemented consistently across features.
8. Local adaptation must remain reversible and must not become hidden reusable learning.
9. Transparency should default to capability explanation and optional inspection, not agent-management burden.

## 11. Open Questions

- Which invocation classes are required in wave one versus later waves?
- What is the narrowest acceptable default transparency for governed execution in Workbench?
- Which situations should produce a prepared action versus only a suggestion?
- When should the system expose alternatives instead of a single recommended governed path?
- Which degradation paths are acceptable in standalone Workbench mode when AgentCenter is unavailable?
- Which invocation behavior signals are safe to elevate into a Learning Envelope, and which must remain purely local?