# Usecase UC11: Workbench Standalone / Degraded Mode

Status: draft
Scope: workbench

## Purpose

This use case defines the behavior of Workbench when AgentCenter is unavailable, unreachable, or not configured. It establishes that standalone capability is a first-class design requirement — not a graceful degradation as an afterthought.

## Goal

Workbench remains fully functional for structured daily work when AgentCenter cannot be reached, with explicit and non-blocking handling of cross-product features and zero loss of operational work context.

## Actors

- Enterprise Employee
- Analyst
- Power User

## Preconditions

- Workbench is available.
- AgentCenter is unavailable (maintenance window, network failure, or not configured).
- User has an active or new working session.

## Trigger

- User opens Workbench and AgentCenter is not reachable.
- AgentCenter connection drops during an active work session.
- Workbench is deployed without AgentCenter in a standalone configuration.

## Main Flow

1. User opens Workbench. The system detects AgentCenter unavailability and enters standalone mode silently — no setup, no restart.
2. User accesses all operational work context: projects, work sessions, artifacts, and derived inspection views such as graphs — all remain fully accessible and editable.
3. User interacts with the local assistant for drafting, questioning, reframing, and iterative refinement.
4. User attempts to invoke a governed capability that requires AgentCenter.
5. Workbench returns a clear, non-blocking message: the specific capability is unavailable. The user continues working without any context loss.
6. When AgentCenter reconnects, Workbench resumes cross-product capability silently. No re-setup or re-authentication required.

## Variants and Failure Cases

- **Self-hosted standalone deployment:** AgentCenter is absent by design. Workbench operates identically with all governed-capability invocation surfaces disabled but the rest of the product intact.
- **Mid-session connection drop:** In-progress local assistant interaction completes without interruption. Any pending cross-product request is failed gracefully with a user notification. No open artifact is modified or lost.
- **State changes during standalone period:** All work created or modified during standalone mode is fully preserved and available when connectivity resumes.

## Acceptance Criteria (Wave-1 Exit Criteria)

These criteria must be satisfied before any wave that introduces deep cross-product dependency is considered complete:

1. All operational work objects and views — projects, work sessions, artifacts, and derived inspection views such as graphs — remain fully accessible and editable in standalone mode.
2. Cross-product capability invocations produce a clear, non-blocking user message. No crash, no unrecoverable state, no data loss.
3. No work context is lost when AgentCenter drops during an active session.
4. Local assistant interaction functions at full quality without AgentCenter dependency.
5. When AgentCenter reconnects, the session resumes automatically and cross-product features become available without any user action.
6. Standalone mode is indistinguishable from normal mode for all non-cross-product interactions.

## Test Data

- Active project with multiple open artifacts.
- A Workbench session with recent assistant interaction history.
- One governed capability invocation scenario (e.g. invoking an AgentCenter-managed capability from an artifact review context).
- A reconnection scenario: AgentCenter unavailable for 10 minutes, then restored while the session is active.

## Manual Verification

1. Disable or block AgentCenter. Open Workbench and verify that projects, work sessions, artifacts, and derived inspection views remain fully accessible.
2. Start a local assistant interaction. Verify it completes normally without any dependency on AgentCenter.
3. Trigger a governed capability invocation. Verify the error is clear, non-blocking, and the open artifact is unchanged.
4. Re-enable AgentCenter. Verify that cross-product features resume without re-setup or page reload.
5. Verify that all work created during the standalone period is preserved and unchanged.

## Automation Path

- Availability-flag toggle tests for standalone mode activation.
- Graceful failure tests for each cross-product invocation point.
- Session state persistence tests across connectivity transitions.
- Reconnection behavior tests with active open sessions.

## Related Concepts

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md) — §7 standalone principle: "standalone capability is a design requirement, not a degraded mode"; §11 standalone capability gap risk
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md) — degraded-mode contract behavior and versioned boundary
- [concept-detail-architecture-and-technology-baseline.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-architecture-and-technology-baseline.md) — Workbench-only deployment topology

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [wave.md](/home/ga/fb1/agentcenter/docs/delivery/wave.md) — standalone capability gap is a named Wave-1 risk; UC11 exit criteria are Wave-1 binding

## Open Questions

1. What is the exact capability scope of the local assistant in standalone mode — full Workbench-local context, or only the current session?
2. Should users be able to queue cross-product requests during standalone mode for execution when connectivity is restored?
3. At what connection health threshold does Workbench enter degraded mode — immediate on timeout, or after a configurable retry period?
