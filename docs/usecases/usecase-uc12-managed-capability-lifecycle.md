# Usecase UC12: Managed Capability Lifecycle

Status: draft
Scope: agentcenter

## Purpose

This use case defines the lifecycle of governed reusable capability inside AgentCenter.

## Goal

AgentCenter enables owners to create, update, version, approve, publish, and retire governed reusable capability.

## Actors

- Capability Owner
- Domain Owner
- AI Operations

## Preconditions

- AgentCenter is available.
- Responsible owner has permission to manage governed capability.

## Trigger

Owner creates or changes a managed reusable capability.

## Main Flow

1. Capability owner creates or updates a managed capability.
2. Capability is reviewed for quality, governance fit, policy fit, and lifecycle readiness.
3. Capability is versioned and approved for use or returned for changes.
4. Capability is published into governed reusable use.
5. Capability can later be updated, superseded, or retired.

## Variants and Failure Cases

- Capability fails review and returns for correction.
- Capability is approved only for limited scope or phase.
- Capability is superseded by a newer governed version.
- Capability is retired because of risk, obsolescence, or strategy change.

## Acceptance Criteria

- Managed capability can be created and versioned in AgentCenter.
- Review and approval states are explicit.
- Publication and retirement are governed actions.
- No unmanaged reusable capability can enter active governed use.

## Test Data

- one new capability draft
- one updated capability version
- one rejected capability review case
- one retirement case

## Manual Verification

1. Create a new managed capability.
2. Review and approve it.
3. Publish it for governed use.
4. Update it to a new version.
5. Retire or supersede it and verify lifecycle state.

## Automation Path

- lifecycle state transition tests
- versioning and publication tests
- governance and permission tests for lifecycle actions

## Related Concepts

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- Which exact lifecycle states should be mandatory in the first implementation slice?