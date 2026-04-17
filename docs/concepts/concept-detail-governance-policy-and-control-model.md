# Concept Detail: Governance, Policy, and Control Model

## 1. Purpose

This document defines how governed AI behavior is controlled across AgentCenter and Workbench.

This document is the source of truth for:
- policy ownership and enforcement model
- risk classes and control logic
- human-in-the-loop design boundary
- auditability, explainability, and compliance expectations
- cost and governance control model

## 2. Governance Split

Governance is intentionally split.

- AgentCenter defines policy, approved model behavior, cost envelopes, and reusable capability control.
- Workbench owns the user-facing review, escalation, and human intervention experience.

This split keeps governance authoritative while preserving a coherent operational user experience.

## 3. Policy-First Control Model

The control model is policy-first.

Hard policy rules are deterministic and auditable. Scoring, heuristics, or adaptive ranking may only operate after hard policy gates are satisfied. Nothing probabilistic may override a policy prohibition.

## 4. Risk Classes

The platform should classify governed actions by risk class.

At minimum, the model must distinguish:
- low-risk bounded execution
- medium-risk execution with stronger review expectations
- high-risk or governance-sensitive execution requiring explicit control points
- disallowed execution

Risk class influences:
- permitted autonomy
- human checkpoint requirements
- evidence requirements
- logging depth
- promotion and learning allowance

### 4.1 Agent Maturity Levels

Agent maturity levels define the autonomy rights, learning rights, and promotion rights granted to a governed agent based on trust level and operational track record.

| Level | Name | Autonomy | Learning Rights | Promotion Rights |
|---|---|---|---|---|
| L1 | Supervised | every action requires explicit approval | none | none |
| L2 | Assisted | bounded execution; escalates on uncertainty | none | none |
| L3 | Governed | autonomous within policy; periodic review | low-risk learning envelope permitted | low-risk asset classes, owner-configurable |
| L4 | Trusted | fully autonomous within policy | material changes submitted as proposals | owner-configurable automatic promotion |

Wave-one delivery target: L1 and L2 must be functional at wave-one start. L3 is the target completion state for wave one. L4 is planned for wave two.

## 5. Human-in-the-Loop

Human-in-the-loop controls belong in Workbench from the user perspective, but their policy authority comes from AgentCenter.

HITL can be triggered by:
- explicit policy rules
- risk-class thresholds
- agent-requested escalation within allowed boundaries

Agents may request escalation. They do not define governance policy.

## 6. Auditability and Explainability

The system must make policy-relevant behavior reviewable.

That includes:
- execution decisions
- capability selection decisions
- policy denials and escalations
- learning and promotion actions
- cost and quota decisions

Explainability does not require exposing full internal detail to every user. It requires that a suitable explanation path exists where governance, cost, or trust demands it.

## 7. Privacy and Boundary Protection

Privacy control is part of governance, not a secondary concern. Workbench context must remain protected by default. AgentCenter must receive only bounded, justified, and auditable information through approved interfaces.

## 8. Cost and Commercial Control

AgentCenter owns the commercial and quota truth. Workbench must expose meaningful user-facing consequences of cost or quota control. Cost control is not optional UX decoration; it is part of governed execution.

## 9. Compliance Posture

The target system should support enterprise compliance through:
- identity federation
- audit trails
- bounded learning
- approval semantics
- policy enforcement
- tenant and workspace separation

## 10. Open Questions

- Which risk-class model is concrete enough for wave-one implementation? → resolved: four-level maturity model (L1–L4) defined in section 4.1. L1 and L2 are wave-one mandatory; L3 is the wave-one completion target.
- Which HITL triggers must be mandatory versus configurable?
- Which policy explanations should be mandatory in default user experience versus expert layers?