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

### 4.1 Minimum control matrix

Risk classes must map to explicit minimum controls rather than only general expectations.

| Risk class | HITL minimum | Explainability minimum | Audit minimum | Learning and promotion minimum |
|---|---|---|---|---|
| low-risk bounded execution | no per-action approval required when policy and maturity allow; human review remains allowed | capability used, primary reason, major context classes, fallback or block reason when relevant | trace identifier, capability identifier, execution outcome, policy gate result, timestamp, actor or service identity | only bounded low-risk learning rights allowed by maturity and asset class |
| medium-risk execution | explicit checkpoint required before durable external effect, durable reusable change, or materially consequential execution outcome | low-risk minimum plus policy or approval rule, selected alternative rationale when materially relevant | low-risk minimum plus approval or review record reference, effective risk class, context-basis reference, result-package reference | no live adaptation without explicit owner-approved learning path |
| high-risk or governance-sensitive execution | explicit approval required before execution or before any durable effect becomes operative | medium-risk minimum plus richer inspection path for governing rule, major evidence basis, and blocking or escalation reason | medium-risk minimum plus approval identity, decision rationale, lineage reference, and stronger retention expectations | no automatic promotion or automatic behavioral change |
| disallowed execution | no execution permitted | explicit denial reason category and, when useful, permitted next step | denial record with policy basis, attempted action class, actor or service identity, timestamp | no learning or promotion effect |

This matrix defines the minimum floor. Domains may add stricter controls, but they must not weaken these baselines.

### 4.2 Agent Maturity Levels

Agent maturity levels define the autonomy rights, learning rights, and promotion rights granted to a governed agent based on trust level and operational track record.

| Level | Name | Autonomy | Learning Rights | Promotion Rights |
|---|---|---|---|---|
| L1 | Supervised | every action requires explicit approval | none | none |
| L2 | Assisted | bounded execution; escalates on uncertainty | none | none |
| L3 | Governed | autonomous within policy; periodic review | low-risk learning envelope permitted | low-risk asset classes, owner-configurable |
| L4 | Trusted | fully autonomous within policy | material changes submitted as proposals | owner-configurable automatic promotion |

Wave-one delivery target: L1 and L2 must be functional at wave-one start. L3 is the target completion state for wave one. L4 is planned for wave two.

### 4.3 Separation of governance dimensions

The system must keep the following dimensions distinct even when they interact.

- `action risk`: the risk class of the concrete execution being attempted
- `asset risk`: the risk profile of the asset class being created, revised, learned from, or promoted
- `agent maturity`: the autonomy and learning rights granted to the executing Capability
- `promotion right`: whether a resulting reusable change may be promoted automatically, by owner configuration, or only by explicit review

These dimensions must not collapse into one composite score.

Examples:
- a mature Capability may still be blocked from a high-risk action
- a low-risk execution may still produce a high-risk asset change
- an agent with bounded learning rights may still have no automatic promotion rights
- promotion eligibility must not be inferred only from execution success

## 5. Human-in-the-Loop

Human-in-the-loop controls belong in Workbench from the user perspective, but their policy authority comes from AgentCenter.

HITL can be triggered by:
- explicit policy rules
- risk-class thresholds
- agent-requested escalation within allowed boundaries

Agents may request escalation. They do not define governance policy.

### 5.1 Mandatory versus configurable HITL triggers

The following triggers should be mandatory in wave one:
- any high-risk or governance-sensitive execution
- any action requiring explicit approval by policy or entitlement model
- any governed request where required approval path is unavailable or unresolved
- any durable reusable change outside low-risk bounded learning rights
- any materially ambiguous governed outcome that would otherwise create a durable effect

The following triggers may remain configurable within policy limits:
- medium-risk review before finalization of a durable output
- extra review for domain-sensitive asset classes
- periodic sampling review for L3 governed execution
- owner-configured review for low-risk promotion-eligible asset classes

## 6. Auditability and Explainability

The system must make policy-relevant behavior reviewable.

That includes:
- execution decisions
- capability selection decisions
- policy denials and escalations
- learning and promotion actions
- cost and quota decisions

Explainability does not require exposing full internal detail to every user. It requires that a suitable explanation path exists where governance, cost, or trust demands it.

### 6.1 Explainability levels

The platform should distinguish three explainability levels.

1. Default user level
Expose only what an ordinary user needs to understand the outcome:
- whether governed capability was used
- the minimal reason for use, denial, or escalation
- the next sensible action when blocked

2. Inspection level
Expose the compact explainability snapshot needed for trust and review:
- selected capability or denial class
- policy or approval rule involved
- material context and data classes used
- materially different alternatives when relevant

3. Governance level
Expose the richer trace needed for audit, approval, or investigation:
- effective risk class
- approval and review references
- execution lineage references
- policy basis and blocking rationale

Wave one should require at least:
- default user level for all governed outcomes
- inspection level for medium-risk and above
- governance level whenever approval, denial, or high-risk execution is involved

### 6.2 Minimum audit fields

The audit trail for a governed action should preserve at least:
- trace identifier
- action class
- effective risk class
- selected capability or denial outcome
- actor or service identity
- timestamp
- policy gate result
- approval or review reference when applicable
- context-basis or context-package reference when applicable
- result-package or durable-effect reference when execution occurred

These are minimum fields, not a complete audit schema.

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