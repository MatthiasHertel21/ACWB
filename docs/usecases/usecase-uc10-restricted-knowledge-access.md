# Usecase UC10: Restricted Knowledge Access

Status: draft
Scope: cross-product

## Purpose

This use case defines how the system handles requests to access, use, or distribute knowledge that is classified as restricted at the domain, agent, user, or tenant level — covering access evaluation, denial, partial access, and escalation for exception handling.

## Goal

Restricted knowledge is never surfaced, executed against, or distributed beyond its defined access boundary — and every access attempt, whether permitted or denied, is traceable.

## Actors

- Workbench User (human, requesting access or triggering a flow that depends on restricted knowledge)
- AgentCenter Policy Engine (system, evaluating access entitlements)
- Capability Concierge (system, enforcing access during invocation)
- Domain Owner (human, configuring access policy for organization knowledge)
- Capability Owner (human, configuring access policy for agent knowledge)

## Preconditions

- A governed knowledge asset exists in AgentCenter with an explicit access restriction (domain, user, role, or tenant boundary).
- A Workbench User or a governed capability invocation has generated a request that depends on or would surface that knowledge.

## Trigger

One of two access paths:
1. **Direct user request:** a Workbench User requests content, context, or output that, to generate, would require retrieving or using restricted knowledge.
2. **Indirect system request:** a governed capability invocation internally requires restricted knowledge as part of its execution path.

## Main Flow

1. The access request — direct or indirect — reaches the Capability Concierge or AgentCenter knowledge access layer.
2. The system evaluates the requesting principal (user identity, role, tenant) against the access policy of the requested knowledge asset.
3. Access evaluation produces one of three outcomes:
   - **Access permitted:** the knowledge is used or returned within its defined scope. Logged.
   - **Access denied:** the knowledge is not surfaced. The user receives a clear, non-revealing explanation (e.g. "this information is not available in your access scope"). Logged.
   - **Partial access:** some portions of the requested knowledge are accessible; restricted portions are withheld. The response reflects only accessible content, with a notification that restricted content exists but is not returned.
4. For indirect system requests (capability invocation), if required knowledge is restricted:
   - The invocation either executes with permitted knowledge only (if functionally viable), or
   - Returns a policy-governed failure (if the capability cannot produce a meaningful result without the restricted input).
5. All access outcomes — permitted, denied, partial — are logged with principal, asset reference, access rule applied, and result.

## Variants and Failure Cases

- **User requests access review:** if the access denial is unexpected, the user may submit an access-review request. This goes to the Domain Owner or Capability Owner via a structured exception path.
- **HITL-configured exception:** if the access policy is owner-configured to allow exceptions via HITL, the denial is surfaced as a reviewable escalation rather than a hard block.
- **Cached or embedded restricted content:** if restricted knowledge has been cached in a Workbench session context, that cache must be invalidated when the access policy changes. The system may not serve stale access-permitted content after a restriction has been applied.
- **Restricted knowledge in a learning envelope:** a learning envelope that contains or references restricted content is rejected at intake. The submitting Workbench session receives a structured error; the envelope is not applied.

## Acceptance Criteria

1. Restricted knowledge is never surfaced to a principal outside its defined access boundary — including in partial or indirect results.
2. Every access denial produces a user-facing explanation that does not reveal the restricted content, its source, or its classification detail beyond what is necessary.
3. Every access attempt — permitted, denied, partial — is logged with principal, asset reference, rule applied, and outcome.
4. Cached access-permitted knowledge is invalidated when the access policy tightens or is revoked.
5. Restricted knowledge in learning envelopes is rejected at intake with a structured error — not silently stripped.

## Test Data

- A direct user request for content that requires restricted organization knowledge (expect: access denied, logged).
- A capability invocation whose execution path includes restricted agent knowledge the user is not authorized for (expect: policy-governed failure or permitted-only partial result).
- A partial access scenario: user can access part of a domain (expect: permitted content returned, restricted existence acknowledged but not detailed).
- A post-restriction-change request using previously cached permitted content (expect: cache invalidated, access denied).

## Manual Verification

1. As a user without access, request content that requires restricted knowledge. Verify denial explanation is clear and non-revealing.
2. Invoke a governed capability that depends on restricted knowledge. Verify the invocation either executes with permitted scope only or fails with a policy-governed error.
3. Check access log. Verify principal, asset reference, rule applied, and outcome are all present.
4. Apply a tighter access restriction to a knowledge asset. Repeat a previously permitted access attempt. Verify the access is now denied and the log reflects the changed policy.

## Automation Path

- Access evaluation tests for permit / deny / partial per access rule type.
- Indirect invocation path tests: permitted-scope-only execution and policy-governed failure.
- Cache invalidation tests on policy change.
- Audit log completeness and accuracy tests.
- Learning envelope intake rejection tests for restricted-content envelopes.

## Related Concepts

- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md) — knowledge classes and ownership boundaries, §2; learning envelope, §5
- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md) — §7 privacy and boundary protection, §4 risk classes

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [wave.md](/home/ga/fb1/agentcenter/docs/delivery/wave.md)

## Open Questions

1. What is the minimum classification schema for restricted knowledge assets — label, category, access list, or a combination?
2. Should users be informed that a restriction exists (access to this exists but is denied) or only that the content is unavailable (no information available)?
3. Is cross-tenant knowledge access ever permitted, or is it always a hard deny by construction?
