# Usecase UC9: Human-in-the-Loop Escalation

Status: draft
Scope: cross-product

## Purpose

This use case defines when and how a human reviewer is inserted into an AI-assisted workflow — covering mandatory system-triggered escalations, agent-requested escalations, and owner-configured HITL insertions — and what the reviewer can do at the escalation checkpoint.

## Goal

The right human reviewer receives the right escalation at the right point in the workflow, with enough context to make a meaningful decision — and the outcome of that decision is applied deterministically and fully audited.

## Actors

- Workbench User (human, original workflow initiator)
- Reviewer / Approver (human, handling the escalation — may be the same as the initiator or a different role)
- AgentCenter Policy Engine (system, triggering mandatory escalations)
- Governed Agent (system, requesting agent-initiated escalation within bounds)
- AI Operations Steward (human, escalation path for unresolvable or high-risk cases)

## Preconditions

- A governed AI workflow is in progress (capability invocation, learning, promotion, or policy-sensitive action).
- An escalation trigger condition has been met: a mandatory policy rule, a risk-class threshold, or an agent-requested uncertainty marker.

## Trigger

One of three escalation sources fires:
1. **Mandatory policy trigger:** the Policy Engine determines that the action class requires human approval before proceeding.
2. **Risk-class threshold:** the executed or proposed action crosses a risk boundary that requires review by configuration.
3. **Agent-requested escalation:** the governed agent has detected uncertainty or ambiguity within its allowed escalation scope and requests human input before continuing.

## Main Flow

1. The escalation trigger fires. Execution is paused — no further AI processing on the escalated item until the human decision is recorded.
2. AgentCenter routes the escalation to the appropriate reviewer, based on escalation type and capability configuration:
   - Policy-triggered: to the configured Approver or AI Operations Steward.
   - Risk-class: to the Capability Owner or configured review role.
   - Agent-requested: to the original Workbench User (default) or a designated reviewer.
3. Workbench surfaces the escalation as an actionable task with full context: what was requested, what the agent did or proposed, why escalation occurred, and what decisions are available.
4. Reviewer examines the context and chooses one of the available actions: approve, reject, modify, or escalate further.
5. The decision is recorded. AgentCenter applies the decision: execution resumes, is blocked, or is modified per the reviewer's input.
6. The full escalation event — trigger, routing, reviewer decision, and final outcome — is written to the audit log.
7. The original Workbench User is notified of the outcome if they were not the reviewer.

## Variants and Failure Cases

- **Reviewer unavailable or unresponsive (timeout):** the escalation escalates to the next configured reviewer tier. If no reviewer is available, the workflow is aborted and the user is notified.
- **Reviewer rejects an agent-requested escalation as unnecessary:** the system logs the rejection, notes the agent's escalation frequency, and allows the workflow to continue per the reviewer's decision.
- **Cascaded escalation:** reviewer escalates further to AI Operations Steward; full chain is preserved in audit log.
- **User attempts to bypass escalation:** not permitted. The workflow remains paused until a valid decision is recorded.

## Acceptance Criteria

1. Execution is paused deterministically at every mandatory or risk-class escalation trigger. No partial progress occurs on the escalated action.
2. Every escalation is routed to a specific named reviewer role defined by policy or capability configuration — not to a generic queue.
3. Reviewers receive full decision context: request, proposed action, escalation reason, and available decisions.
4. Every decision is applied deterministically — the escalation is never silently discarded.
5. The full escalation chain is audit-logged with trigger, routing path, decision, and final outcome.

## Test Data

- A capability invocation that hits a mandatory policy HITL trigger (expect: paused, routed to configured Approver).
- An agent-requested escalation from an L2 agent (expect: paused, routed to original Workbench User).
- A reviewer rejection followed by workflow continuation (expect: audit log updated, execution resumes).
- A reviewer timeout scenario (expect: escalation to next tier; abort if no tier available).

## Manual Verification

1. Trigger a mandatory HITL escalation. Verify execution pauses and the correct reviewer receives the task.
2. Verify the reviewer task includes: request detail, proposed action, escalation reason, and all available decision options.
3. Approve the escalation. Verify execution resumes and the outcome is logged.
4. Simulate reviewer timeout. Verify escalation moves to next tier; verify abort path if no tier is configured.

## Automation Path

- Escalation trigger detection tests for each trigger type (policy, risk-class, agent-requested).
- Routing logic tests: correct reviewer selected per capability configuration.
- Pause-and-resume execution state tests.
- Timeout and tier-escalation behavior tests.
- Audit log completeness tests for full escalation chain.

## Related Concepts

- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md) — §5 HITL design boundary, §4 risk classes and maturity levels
- [concept-detail-human-ai-teaming.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-human-ai-teaming.md) — task allocation model and hybrid review roles

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [wave.md](/home/ga/fb1/agentcenter/docs/delivery/wave.md) — HITL triggers: Wave-1 Blocking Open Decision #1

## Open Questions

1. Which HITL trigger types are mandatory across all tenants vs. owner-configurable per capability?
2. What is the maximum permitted reviewer response time before escalation to the next tier — and is this configurable per capability class?
3. Should agent-requested escalations be surfaced differently from policy-triggered escalations in the Workbench UI?
