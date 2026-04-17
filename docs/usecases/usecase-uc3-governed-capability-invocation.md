# Usecase UC3: Governed Capability Invocation

Status: draft
Scope: cross-product

## Purpose

This use case defines the primary cross-product execution path from Workbench into AgentCenter.

## Goal

User invokes a governed enterprise capability through AgentCenter from inside Workbench.

## Actors

- Enterprise Employee

## Preconditions

- Workbench is connected to AgentCenter.
- User identity and entitlement are resolved.
- The task requires governed reusable capability.

## Trigger

User requests an advanced, regulated, or policy-bound task from Workbench.

## Main Flow

1. User requests a task in Workbench.
2. Assistant determines that governed capability is required.
3. Workbench builds an execution envelope.
4. Request is sent to AgentCenter.
5. Capability Concierge applies policy and selects an eligible capability path.
6. AgentCenter executes the governed capability path.
7. A result package is returned to Workbench.
8. Workbench integrates the result into operational work context.

## Variants and Failure Cases

- Policy blocks execution and Workbench receives a denial or alternative.
- HITL is required during execution.
- An older compatible contract version is used successfully.
- Result is returned with limited or partial completion status.

## Acceptance Criteria

- Workbench can send a structured execution envelope to AgentCenter.
- Capability selection happens under policy-first rules.
- A governed result package returns to Workbench.
- The interaction is traceable across the product boundary.

## Test Data

- one governed task request
- one allowed capability path
- one policy-denied task variation
- one entitlement-resolved user

## Manual Verification

1. Request a governed task from Workbench.
2. Verify that Workbench invokes AgentCenter rather than attempting local-only execution.
3. Verify that a governed result returns and appears in Workbench.
4. Verify that policy denial or alternative handling works when applicable.
5. Verify that a traceable interaction path exists.

## Automation Path

- contract tests for execution envelope and result package
- policy-first routing tests
- integration tests across Workbench and AgentCenter boundary

## Related Concepts

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)
- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md)

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- Which execution-envelope fields are mandatory in the first implementation slice?