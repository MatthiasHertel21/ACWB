# Concept Add: Capability Concierge Routing

Status: draft
Scope: agentcenter
Source of Truth For: governed capability selection logic inside AgentCenter, ambiguity handling in capability recommendation, recommendation and alternative rules for governed execution, routing trade-off order between policy, fit, quality, latency, and cost
Out of Scope: Workbench intent recognition, screen-level invocation UX, final capability registry schema, final scoring formulas, final API field specification
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-add-system-object-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-system-object-model.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)
- [concept-detail-transition-and-invocation-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-transition-and-invocation-model.md)
- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)
Related Artifacts:
- [usecase-uc3-governed-capability-invocation.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc3-governed-capability-invocation.md)
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## 1. Purpose

This document defines how AgentCenter selects a governed capability after Workbench has already determined that governed execution is appropriate.

Its purpose is to operationalize the Capability Concierge as a governed selector rather than leaving selection behavior implicit, feature-local, or politically negotiable later.

This concept closes the gap between:
- Workbench-side intent and invocation preparation
- cross-product execution contracts
- AgentCenter-side governed execution selection

## 2. Core Thesis

Capability selection inside AgentCenter should be a bounded governance decision with explicit trade-off order, not an opaque ranking trick.

The Capability Concierge must select or reject governed execution in a way that is:
- deterministic where policy requires determinism
- explainable where trust requires explanation
- conservative where ambiguity is material
- flexible enough to choose among legitimate governed options without exposing ordinary users to agent-management burden

## 3. Position In The System

The system should distinguish three different routing questions.

1. Workbench intent routing
This decides whether the user request can stay local, needs a bounded tool path, or should escalate toward governed execution.

2. Workbench invocation behavior
This decides whether the product stays silent, suggests, prepares, blocks, or invokes after explicit user action.

3. AgentCenter capability routing
This decides which governed capability, if any, should execute once a valid governed request reaches AgentCenter.

This document is only about the third question.

## 4. Inputs And Outputs

### 4.1 Primary input

The primary input to the Capability Concierge is an Execution Envelope.

The envelope is expected to provide enough structured information for evaluation of:
- intended outcome
- task class
- risk and policy framing
- context basis quality
- output expectations
- traceability requirements
- cost sensitivity where relevant

### 4.2 Primary outputs

The Capability Concierge must produce one of the following governed outcomes:
- selected capability
- governed block
- clarification-required response
- approval-required escalation
- no-suitable-capability response

When a capability is selected, the output should also preserve enough rationale for later inspection.

## 5. Capability Registry Assumptions

The Capability Concierge operates over a governed capability registry.

Each eligible Capability should expose at least the following selection-relevant properties:
- capability purpose and task coverage
- allowed input and output classes
- policy eligibility and entitlement requirements
- maturity level and autonomy rights
- supported domainpacks or domain fit zones
- cost profile
- latency profile
- expected quality profile or confidence history where allowed
- required approval mode
- current availability state

The selector must not infer core capability metadata from prompt text alone.

## 6. Selection Order

Selection should follow a strict stage order.

### 6.1 Hard policy gates

First, eliminate any Capability that is not allowed because of:
- policy prohibition
- tenant restriction
- missing entitlement
- risk-class mismatch
- required approval path not available
- unsupported output type
- unavailable execution state

No later scoring or ranking may resurrect a Capability removed by hard policy.

### 6.2 Capability fit gates

Among still-eligible candidates, evaluate whether the Capability is actually fit for the requested governed task.

Fit should consider at least:
- task and outcome match
- domain fit
- required data or context class fit
- traceability and audit fit
- interaction mode fit such as single-shot generation, revision, evaluation, or workflow execution

Capabilities that are nominally allowed but not substantively fit should be removed before ranking.

### 6.3 Governance adequacy check

Before ranking, the system should confirm that the remaining options are adequate for the governance posture of the request.

This means checking whether each remaining option satisfies the required level of:
- explainability
- auditability
- HITL support
- reversibility expectations where relevant
- maturity level for the requested action class

This step matters because two Capabilities may both be allowed and domain-fit, while only one satisfies the governance needs of the concrete operation.

### 6.4 Trade-off ranking

Only after the first three stages may the system rank viable alternatives.

Ranking may consider:
- expected quality
- latency
- cost
- domain specialization strength
- current operational reliability
- recent bounded performance evidence where policy allows

This ranking is an optimization step among legitimate candidates, not a substitute for governance or fit.

## 7. Trade-Off Doctrine

The Capability Concierge must not optimize all dimensions equally.

The default decision order is:

1. policy legality
2. governance adequacy
3. task and domain fit
4. expected quality
5. latency
6. cost

This does not mean cost is unimportant. It means low cost is not a valid reason to pick a materially weaker or less governable path.

### 7.1 Cost-sensitive exception

If the Execution Envelope explicitly marks the request as cost-sensitive and multiple candidates remain materially equivalent in governance and quality, cost may decide the recommendation.

### 7.2 Latency-sensitive exception

If the request is explicitly latency-sensitive and the governance and quality delta is small, latency may decide the recommendation.

### 7.3 Governance-sensitive exception

If one option provides materially stronger auditability, explainability, or approval discipline for a governance-sensitive request, that option should outrank a faster or cheaper alternative.

## 8. Ambiguity Handling

The Capability Concierge must treat ambiguity as a first-class operating condition.

### 8.1 Ambiguity classes

At minimum, the system should distinguish:
- input ambiguity: the request is not specific enough to choose safely
- capability ambiguity: multiple capabilities remain plausible with no clear dominant option
- policy ambiguity: policy interpretation or approval path is not sufficiently resolved
- evidence ambiguity: the provided context basis is too weak or inconsistent for safe governed execution

### 8.2 Required behavior

When ambiguity is material, the system must not silently guess.

Allowed outcomes are:
- request clarification
- surface one recommendation and mark alternatives as inspection-available
- require approval or expert review
- decline execution because no safe governed path can be justified

### 8.3 Weak ambiguity

If one candidate is clearly dominant and the remaining ambiguity has low material impact, the system may recommend that candidate while preserving alternative inspection data.

### 8.4 Strong ambiguity

If the choice between candidates would materially affect governance, quality, cost, or output semantics, the system should not collapse the ambiguity silently.

It should either:
- expose alternatives through the invocation transparency model
- or request a clarifying choice before execution

## 9. Recommendation And Alternatives Model

The Capability Concierge should usually produce one recommended capability, not a visible catalog.

This recommendation must be accompanied by enough rationale for Workbench to explain, at minimum:
- why this capability was recommended
- why governed execution is appropriate
- whether materially different alternatives exist

### 9.1 Default rule

Recommend one capability and hide alternatives behind optional inspection.

### 9.2 Mandatory alternative exposure

Alternatives should be surfaced to Workbench when:
- there is no clearly dominant option
- the top options differ materially in governance, cost, latency, or output quality
- one option requires approval or review and another does not
- the user is already in an inspection-oriented or power-user flow

### 9.3 No-false-precision rule

If ranking confidence is low, the system must not pretend the top recommendation is precise. It should mark the recommendation as conditional or ambiguous.

## 10. Clarification And Escalation Rules

The Capability Concierge may require clarification when:
- the intended output class is unclear
- the task could be handled by materially different governed paths
- the provided context basis is insufficient for a safe choice
- the user request appears to combine incompatible governed actions

The Capability Concierge may require approval or escalation when:
- risk class demands explicit human checkpoint
- maturity level of available candidates is insufficient for autonomous execution
- policy allows execution only under elevated review
- ambiguity cannot be resolved within bounded selector logic

Clarification and escalation must remain explicit governed outcomes, not hidden retries.

## 11. Explainability Minimum

Every governed selection should preserve a compact explainability snapshot.

Minimum fields should include:
- selected outcome type
- selected capability when one exists
- primary selection reason
- disqualifying gate if no capability was eligible
- whether materially different alternatives existed
- whether approval or clarification was required

Higher-risk requests may require richer selection rationale, but this minimum should exist for all governed routing outcomes.

## 12. Learning Boundaries

The Capability Concierge may use bounded operational evidence such as validated reliability or quality indicators where policy allows.

It must not:
- learn implicitly from raw Workbench operational state
- create durable routing preferences from execution envelopes alone
- alter governance thresholds through hidden adaptation
- use post-hoc success signals as an unreviewed shortcut around policy or approval logic

Any durable routing improvement must flow through the governed learning model.

## 13. Failure Outcomes

The Capability Concierge must be able to fail legibly.

Required failure classes:
- no eligible capability
- eligible but no adequate capability
- clarification required
- approval required
- service unavailable
- policy denied

These failures should be preserved as governed outcomes, not flattened into a generic invocation error.

## 14. Wave-One Recommendation

Wave one should keep the selector intentionally narrow.

Recommended baseline:
- deterministic hard policy gates
- compact governed capability registry
- explicit fit evaluation fields
- one recommended capability plus optional alternatives
- clarification-required and approval-required outcomes
- compact explainability snapshot for every governed selection

Wave one should not depend on:
- opaque adaptive routing
- large-scale learned ranking
- hidden per-user personalization
- automatic policy reinterpretation
- soft confidence heuristics without explicit bounded semantics

## 15. Consequences For Adjacent Concepts

1. Cross-Product Interaction should treat capability selection as a governed selector contract, not just an internal implementation detail.
2. Transition and Invocation should consume this concept's outcomes when deciding whether alternatives, clarification, or escalation must be visible.
3. Governance should attach approval and audit minimums to these routing outcomes.
4. System Object Model should treat Capability, Review Task, Approval Record, and Execution Lineage Record as the stable objects around selection behavior.

## 16. Open Questions

- Which minimum capability metadata fields are mandatory for wave-one fit evaluation?
- Which ambiguity classes should always force clarification instead of a conditional recommendation?
- What evidence is strong enough to inform ranking without becoming hidden learning?
- Which governed requests in wave one require alternative exposure by default?