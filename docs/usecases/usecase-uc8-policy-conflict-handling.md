# Usecase UC8: Policy Conflict Handling

Status: draft
Scope: cross-product

## Purpose

This use case defines what happens when a governed capability invocation request from Workbench conflicts with one or more policy rules in AgentCenter — covering hard denials, partial execution, HITL escalation, and user-facing transparency.

## Goal

A policy conflict is resolved deterministically, with a clear outcome for the user and a complete audit trail — without exposing governance internals unnecessarily and without silently failing or producing unexpected output.

## Actors

- Workbench User (human, initiating the work)
- Capability Concierge (system, enforcing policy)
- AgentCenter Policy Engine (system, evaluating rules)
- AI Operations Steward (human, optional escalation path)

## Preconditions

- User has triggered a governed capability invocation from Workbench.
- AgentCenter is available and the Capability Concierge is evaluating the request.
- A policy rule is active that is relevant to the request.

## Trigger

The Capability Concierge evaluates an incoming execution request and detects one or more policy conditions that conflict with allowing the request to proceed as submitted.

## Main Flow

1. Workbench sends a structured execution request to AgentCenter via the Capability Concierge.
2. The Capability Concierge runs the request through all applicable policy gates.
3. A conflict is detected. The Capability Concierge categorizes the conflict:
   - **Hard denial:** the request violates a non-configurable policy rule. Execution is blocked entirely.
   - **Configurable block:** the request is blocked by an owner-configurable rule. Escalation or override may be possible.
   - **Partial execution:** the request can be partially fulfilled within policy bounds; the remainder is blocked.
4. For hard denial: Workbench receives a structured denial response with a user-facing explanation (no full policy detail exposed). No execution occurs. The denial is logged.
5. For configurable block: the Capability Concierge checks whether HITL escalation is configured. If yes, the request is escalated and the user is informed that execution is awaiting approval. If no HITL is configured, the block is handled as a hard denial.
6. For partial execution: Workbench receives the permitted result and a clear notification that a portion of the request was blocked.
7. All conflict outcomes — denial, escalation, partial result — are written to the audit log with rule reference, request context, and resolution path.

## Variants and Failure Cases

- **Multiple simultaneous conflicts:** all applicable policy rules are evaluated; the most restrictive applicable outcome wins. All conflicts are logged.
- **Policy engine unavailable:** the Capability Concierge treats a timeout or error as a hard denial and notifies the user. Execution does not proceed on policy uncertainty.
- **Conflict on a cross-tenant request:** treated as hard denial. No cross-tenant policy negotiation occurs.
- **User attempts to retry a denied request unchanged:** the system applies the same evaluation; the result is the same. Retry is not a bypass path.

## Acceptance Criteria

1. Every policy conflict produces a deterministic, auditable outcome — no ambiguous or silent states.
2. Hard denials expose a user-facing explanation without revealing full policy internals.
3. Policy engine unavailability is treated as a hard denial — never as a pass.
4. Every conflict outcome is written to the audit log with rule reference and resolution path.
5. Partial execution results are clearly labeled as partial in the response to Workbench.

## Test Data

- An execution request that triggers a hard denial (e.g. disallowed output type for the requesting user).
- An execution request blocked by a configurable rule with HITL configured (expect escalation).
- An execution request blocked by a configurable rule with no HITL configured (expect hard denial).
- A request that is partially permitted (expect permitted result + block notification).
- A request during policy engine unavailability (expect denial, not pass-through).

## Manual Verification

1. Submit a request that triggers a hard denial. Verify the user receives a clear explanation and no partial output is produced.
2. Submit a request that triggers a configurable block with HITL active. Verify the user is informed of the escalation and the request is held.
3. Check the audit log for each scenario. Verify rule reference, request context, and resolution are all present.
4. Verify that the policy engine unavailability path denies execution — not permits it.

## Automation Path

- Policy gate evaluation tests per policy type and conflict category.
- Hard denial path test: execution blocked, user message present, audit log written.
- HITL escalation routing test.
- Policy engine unavailability as hard denial test.
- Audit log completeness and rule-reference accuracy tests.

## Related Concepts

- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md) — §3 policy-first control model, §4 risk classes, §5 HITL
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md) — Capability Concierge contract

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [wave.md](/home/ga/fb1/agentcenter/docs/delivery/wave.md) — HITL triggers: Wave-1 Blocking Open Decision #1

## Open Questions

1. Which policy rules are non-configurable at the tenant level vs. configurable by the Capability Owner?
2. What is the minimum user-facing explanation required for a hard denial — code, category, or natural language summary?
3. Should denied requests be retryable via an exception workflow, or does every exception require a policy change?
