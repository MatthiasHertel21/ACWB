# Concept Add: Ambiguity, Conflict, and Exception Model

Status: draft
Scope: cross-product
Source of Truth For: system-wide handling of ambiguity, contradictions, unresolved tension, exceptional operating states, and explicit escalation outcomes across Workbench and AgentCenter
Out of Scope: detailed screen copy, claim-specific extraction internals, final exception code taxonomy, final workflow engine behavior
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-add-system-object-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-system-object-model.md)
- [concept-detail-transition-and-invocation-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-transition-and-invocation-model.md)
- [concept-add-capability-concierge-routing.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-capability-concierge-routing.md)
- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)
- [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md)
- [concept-add-claim-processing.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-processing.md)
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
Related Artifacts:
- [usecase-uc13-claim-review-workspace.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc13-claim-review-workspace.md)
- [usecase-uc14-claim-aware-answer-explanation.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc14-claim-aware-answer-explanation.md)
- [usecase-uc15-claim-contradiction-and-tension-handling.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc15-claim-contradiction-and-tension-handling.md)
- [usecase-uc19-cross-source-research-synthesis.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc19-cross-source-research-synthesis.md)
- [usecase-uc20-meeting-capture-to-structured-project-update.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc20-meeting-capture-to-structured-project-update.md)
- [usecase-uc21-automation-escalation-from-lightweight-flow-to-governed-execution.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc21-automation-escalation-from-lightweight-flow-to-governed-execution.md)
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## 1. Purpose

This document defines how the system should behave when it encounters ambiguity, contradiction, unresolved tension, or exceptional operating conditions.

Its purpose is to prevent each subsystem from inventing its own local uncertainty behavior.

Without a common model, the system drifts toward inconsistent outcomes such as:
- silent guessing in one flow and hard blocking in another
- contradictory review semantics across surfaces
- policy denials mixed with evidence conflicts and runtime failures
- exceptions treated as hidden implementation details instead of user-relevant operating states

## 2. Core Thesis

Ambiguity, conflict, and exception are not edge cases. They are normal operating conditions in enterprise knowledge work.

The system should therefore:
- preserve ambiguity when it is materially unresolved
- distinguish contradiction from mere tension or change over time
- separate governance exceptions from evidence conflicts and runtime failures
- prefer explicit review, clarification, or bounded degradation over false certainty

The goal is not to eliminate messy reality. The goal is to keep it legible, bounded, and governable.

## 3. Position In The System

This concept provides shared operating semantics used by:
- claim generation and claim review
- context resolution
- Workbench invocation behavior
- AgentCenter capability routing
- governance review and approval behavior
- learning and promotion evaluation

It does not replace those concepts. It defines the common categories and response patterns they should reuse.

## 4. Core Distinctions

The system should distinguish four different conditions.

### 4.1 Ambiguity

Ambiguity exists when the system cannot determine one safe interpretation, route, or structured output with sufficient justification.

Examples:
- a request is underspecified
- a reference is unclear
- two capabilities remain plausible
- evidence basis is too weak to support one durable claim

### 4.2 Conflict

Conflict exists when two or more relevant signals materially disagree within overlapping scope, time, or authority assumptions.

Examples:
- two accepted claims contradict each other
- an active decision conflicts with a newer requirement note
- a policy rule and a requested action are incompatible

### 4.3 Tension

Tension exists when signals pull in different directions but do not yet justify a hard contradiction classification.

Examples:
- an old high-authority source and a new low-authority source diverge
- an assumption is weakened by new evidence but not invalidated
- two capability options trade off quality and cost without one clearly dominating

Tension should stay explicit instead of being flattened prematurely into contradiction or resolved silently.

### 4.4 Exception

Exception exists when the normal path cannot proceed because of operational, governance, entitlement, or system-state constraints.

Examples:
- policy denial
- approval path unavailable
- required service unavailable
- entitlement missing
- execution timeout or quota exhaustion

Exception is not the same as ambiguity or evidence conflict. It is a blocked or degraded operating condition.

## 5. Shared Classification Model

Every subsystem that encounters one of these conditions should classify it along the following dimensions where relevant:
- condition type: `ambiguity | conflict | tension | exception`
- source layer: `input | evidence | claim | routing | governance | execution | learning | promotion`
- severity: `low | medium | high | blocking`
- temporal status: `transient | active | persistent`
- required response: `continue | annotate | clarify | review | escalate | block | degrade`

Not every flow needs every field exposed to users, but the system should reason with a shared shape.

## 6. Ambiguity Model

### 6.1 Ambiguity classes

At minimum, the system should recognize:
- referential ambiguity
- temporal ambiguity
- scope ambiguity
- intent ambiguity
- evidence ambiguity
- capability ambiguity
- policy ambiguity

### 6.2 Default rule

Material ambiguity must not be silently collapsed.

Allowed default responses are:
- ask for clarification
- continue with explicit uncertainty annotation
- create a review task
- degrade to a narrower safe path
- block durable output creation when traceability or trust would otherwise be compromised

### 6.3 Durable-output rule

The threshold for ambiguity tolerance should be lower when the system is about to:
- create or revise an Artifact
- produce a durable Claim or relation
- invoke a governed Capability
- submit a Learning Event or Promotion Candidate

In these paths, unresolved ambiguity should usually trigger review, clarification, or blocking rather than silent best-guess behavior.

## 7. Conflict And Tension Model

### 7.1 Conflict classification order

Before classifying contradiction, the system should check in this order:

1. temporal mismatch
2. scope mismatch
3. authority mismatch
4. actual overlapping contradiction

This avoids flattening timeline changes or different operating scopes into false contradictions.

### 7.2 Tension-before-contradiction bias

When evidence is mixed and overlapping contradiction is not yet strong enough, the system should classify the condition as tension.

This is especially important for:
- claim processing
- artifact generation from mixed evidence
- capability selection trade-offs
- promotion review of partly reusable material

### 7.3 Review-required conflicts

Conflict should trigger explicit review when it affects:
- requirement or decision statements
- high-authority facts
- governed execution eligibility
- learning or promotion of reusable assets
- explanation paths shown to users as trusted output basis

### 7.4 Allowed outcomes

Allowed system outcomes for conflict and tension are:
- annotate and continue
- create a review task
- expose contradiction or tension in explanation
- block durable promotion or durable relation activation
- ask for human resolution

The system should not destructively resolve conflict without an explicit governing rule or review outcome.

## 8. Exception Model

### 8.1 Exception classes

At minimum, the system should distinguish:
- policy exception
- approval exception
- entitlement exception
- availability exception
- quota or cost exception
- contract or compatibility exception
- data-quality exception

### 8.2 Required behavior

Exceptions must be preserved as explicit operating outcomes.

The system should:
- explain the class of exception in user-meaningful terms when user-visible
- preserve local work state
- offer the strongest permitted fallback when one exists
- avoid disguising blocked execution as weak successful output

### 8.3 Degradation rule

If the system can safely degrade, it should degrade toward bounded usefulness rather than dead-end failure.

Examples:
- governed execution unavailable but local drafting still allowed
- live verification unavailable but local answer can still be provided with explicit limitation
- promotion blocked but a reusable candidate can still be preserved for later review

## 9. Review And Escalation Semantics

Ambiguity, conflict, tension, and exception should not all create the same human checkpoint.

The system should distinguish at least:
- clarification request: user or operator must provide missing information
- review task: human judgment is needed on evidence, interpretation, or outcome quality
- approval task: governance authority is required before continuing
- escalation: responsibility moves to a stronger role or governance surface

These outcomes should map onto the canonical objects in the system object model, especially Review Task and Approval Record.

An `approval task` should therefore be implemented as a Review Task with approval-oriented review kind and stronger authority requirements. Its completion may emit an Approval Record.

## 10. Visibility Rules

The system should expose uncertainty proportionally.

### 10.1 Ordinary user flows

Expose:
- that there is unresolved ambiguity, tension, or a blocked condition when it materially affects the current result
- the shortest useful reason
- the next sensible action

### 10.2 Inspection flows

Expose richer details such as:
- competing evidence
- omitted alternatives
- unresolved conflict records
- authority and timing differences
- exception class and governing rule

### 10.3 Prohibited behavior

The system must not:
- imply certainty where material ambiguity remains
- label tension as contradiction without justification
- flatten a policy denial into a generic execution failure
- silently suppress unresolved conflict from a durable output basis when that conflict materially matters

## 11. Object Implications

The following canonical objects should carry or reference these conditions where relevant:
- Finding or Claim
- Review Task
- Approval Record
- Context Package
- Execution Lineage Record
- Learning Event
- Promotion Candidate

The system does not need one giant universal conflict object in wave one. It does need stable condition semantics that these objects can reference.

## 12. Wave-One Recommendation

Wave one should keep the model explicit but narrow.

Recommended baseline:
- explicit ambiguity flags for claim generation, routing, and context resolution
- contradiction versus tension distinction in claim-aware flows
- explicit exception classes for policy denial, approval required, entitlement failure, and service unavailability
- review-task creation for materially unresolved durable-output situations
- user-visible bounded explanations instead of silent fallback behavior

Wave one should not require:
- full automated conflict resolution
- global truth arbitration
- one universal confidence score
- one global exception engine before the categories are validated

## 13. Consequences For Adjacent Concepts

1. Claim Processing should reuse this model's ambiguity and tension distinctions instead of defining them ad hoc.
2. Claim Network should continue to preserve contradiction and ambiguity explicitly rather than flattening them.
3. Context Resolver should use these categories when explaining omitted, weak, or contradictory evidence.
4. Capability Concierge Routing should map ambiguous and exceptional routing outcomes into this shared model.
5. Transition and Invocation should expose clarification, escalation, and block outcomes using this model's semantics.
6. Governance should attach review and approval consequences to these conditions according to risk class.

The newer candidate use cases sharpen where these semantics matter first:
- cross-source research synthesis needs explicit ambiguity preservation and evidence-basis visibility before durable outputs are created
- meeting capture to structured project update needs ambiguity and contradiction handling before inferred project updates are accepted
- automation escalation needs clear separation between ambiguity, denial, approval-required, and operational failure so escalation remains legible

## 14. Open Questions

- Which ambiguity classes should always block durable Artifact or Claim creation in wave one?
- Should unresolved tension become a first-class review target, or only an annotation until user value is proven?
- Which exception classes need stable cross-product identifiers for audit and analytics in wave one?
- When should the system annotate and continue versus creating an explicit Review Task?