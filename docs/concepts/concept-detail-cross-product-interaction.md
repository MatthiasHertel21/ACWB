# Concept Detail: Cross-Product Interaction

## 1. Purpose

This document defines the canonical interaction model between Workbench and AgentCenter.

This document is the source of truth for:
- cross-product interaction boundaries
- execution envelopes and result packages
- learning envelope transfer
- promotion candidate transfer
- interaction contracts and lifecycle expectations between the two products

This document is not the source of truth for policy semantics, knowledge ownership, or infrastructure baseline. Those topics remain defined in the corresponding detail concepts.

## 2. Core Thesis

Workbench and AgentCenter are intentionally separate products. Their value depends on cooperation, but their cooperation must be explicit, bounded, and contract-based.

Workbench starts operational work. AgentCenter governs reusable capability execution. The two products must not collapse into one implicit runtime or one implicit data model.

## 3. Boundary Rule

The interaction boundary follows four rules.

1. Workbench owns operational context, project state, work sessions, artifacts, and derived inspection views such as graphs.
2. AgentCenter owns reusable governed capability, reusable knowledge governance, policy, and promotion.
3. Cross-product interaction only happens through explicit contracts.
4. Ownership does not cross the boundary implicitly.

## 4. Primary Interaction Flow

The primary flow starts in Workbench.

1. A user works through the assistant in an operational context.
2. Workbench determines that governed reusable capability is required.
3. Workbench sends a governed execution request to AgentCenter.
4. AgentCenter evaluates the request through the Capability Concierge.
5. AgentCenter returns a governed result package and any policy, cost, or escalation consequences.
6. Workbench decides how the result enters the visible operational work context.

The interaction flow is therefore asymmetric by design: Workbench initiates operational requests; AgentCenter responds with governed execution outcomes.

## 5. Execution Envelope

The Execution Envelope is the contract by which Workbench requests governed capability execution.

At minimum it should contain:
- user intent or operational objective
- selected context and references
- expected output type
- security and entitlement framing
- cost framing where relevant
- traceability identifiers

The envelope must be explicit enough for AgentCenter to evaluate policy, domain fit, cost, and capability suitability without requiring direct ownership of Workbench work state.

The execution envelope must not behave like hidden workspace sync. It must not include raw Workbench history or full operational state unless explicitly required for the governed task and allowed by policy.

## 6. Capability Selection

AgentCenter evaluates the execution envelope through the Capability Concierge.

The Capability Concierge is a policy gatekeeper and governed selector. It must not independently learn from Workbench operational context, persist Workbench work state as reusable knowledge, or create hidden adaptation pathways from execution envelopes.

Selection follows this order:
1. deterministic policy gates
2. domain and capability fit evaluation
3. model and cost constraints
4. scoring or ranking among still-eligible candidates

Scoring may rank candidates, but it must never override hard policy gates.
The Capability Concierge may evaluate fit and routing, but reusable learning must flow only through the separate Learning Envelope path.

## 7. Result Package

The Result Package is the contract by which AgentCenter returns execution outcomes to Workbench.

It may include:
- execution status
- resulting output or output references
- trace and rationale where required
- policy or HITL outcomes
- cost and usage metadata
- candidate learning signals that require later explicit envelope transfer

Workbench remains responsible for how results appear in projects, work sessions, artifacts, and derived inspection views such as graphs.

## 8. Learning Envelope Transfer

Workbench may later send a Learning Envelope to AgentCenter so reusable learning can occur without transferring operational ownership.

The Learning Envelope is separate from the execution request and separate from the visible result package. It is a governed learning input path, not a hidden sync mechanism.

No reusable learning may be inferred from the execution envelope alone.

## 9. Promotion Candidate Transfer

Workbench may also send Promotion Candidates to AgentCenter.

These transfers are distinct from execution and distinct from learning. Their purpose is reusable asset creation or update, not runtime execution.

Promotion transfers should remain explicit, reviewable, and owner-governed. No implicit product-boundary promotion is allowed.

## 10. Contract Model

The cross-product contract model should include at least the following contract classes:
- capability discovery and invocation
- model policy and allowed-model lookup
- domainpack and output-definition retrieval
- execution status and result events
- learning envelope submission
- promotion candidate submission
- policy, approval, and HITL outcomes
- cost, usage, and quota outcomes

## 11. Versioning and Compatibility

All cross-product contracts must be versioned.

Workbench must tolerate compatible older AgentCenter contract versions. AgentCenter must tolerate controlled standalone defaults on the Workbench side when disconnected. Versioning rules must be explicit at the contract level, not assumed informally.

## 12. Lifecycle Dependency Rule

Workbench depends on AgentCenter only for governed reusable capability depth. AgentCenter does not depend on Workbench for its internal lifecycle.

This supports standalone operation, mixed deployment topologies, and separate release cycles.

## 13. Open Questions

- What is the exact minimal execution envelope for wave-one implementation?
- Which result-package fields are mandatory for all governed execution paths versus only for high-risk flows?
- Which compatibility guarantees should be required between Workbench and AgentCenter release lines?