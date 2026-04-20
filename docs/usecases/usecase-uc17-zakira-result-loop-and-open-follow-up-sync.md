# Usecase UC17: Zakira Result Loop and Open Follow-Up Sync

Status: draft
Scope: cross-product

## Purpose

This use case defines how Zakira returns activity outcomes, residual open loops, and follow-up signals into Workbench after a user completes, pauses, or changes a work-relevant activity.

## Goal

User does not lose work-relevant outcomes just because an activity happened in personal day flow rather than inside Workbench.

## Actors

- Enterprise Employee
- Analyst
- Specialist

## Preconditions

- Zakira is available as an optional integrated product.
- Zakira tracks a work-relevant activity with flexible state rather than only open or done.
- The activity has a relation to a Workbench project, artifact, work session, or operational topic.

## Trigger

User marks an activity as done, paused, switched, partly resolved, or otherwise changed, and Zakira captures or infers a meaningful outcome.

## Main Flow

1. User completes, pauses, or changes a Zakira-tracked activity.
2. Zakira asks for the result or infers the result from available signals.
3. Zakira records the outcome, changed status, and any residual open loops.
4. Zakira creates a result-loop update for the work-relevant portion.
5. Zakira sends the result-loop update to Workbench.
6. Workbench decides whether to attach the update to a work session, context item set, project summary, or follow-up suggestion.
7. Any remaining open follow-up becomes visible in the relevant operational context.

## Variants and Failure Cases

- User provides only a partial result, so Workbench receives a partial-outcome update.
- Zakira infers an outcome incorrectly, so user correction is required before sync.
- Activity is personal-only, so no Workbench sync occurs.
- Result implies a new work-relevant follow-up, but no project mapping is available yet.

## Acceptance Criteria

- Zakira can send richer result-loop updates than a simple completion flag.
- Workbench can ingest partial outcomes, changed context, and newly detected follow-ups.
- Open loops can remain visible even when the original activity is no longer active.
- The sync does not require Zakira and Workbench to share one global activity object.

## Test Data

- one customer follow-up activity that produces a partial answer
- one activity marked paused while waiting for external response
- one activity that produces a new follow-up action

## Manual Verification

1. Complete one work-relevant Zakira activity with a concrete result.
2. Verify that Zakira asks for or infers the result.
3. Sync the result-loop update into Workbench.
4. Verify that Workbench preserves both the outcome and any remaining open follow-up.
5. Verify that non-final states such as paused or waiting are represented without forcing false completion.

## Automation Path

- result-loop contract tests
- mapping tests from Zakira result states into Workbench-visible follow-up signals
- persistence tests for partial outcome and residual open loop handling

## Related Concepts

- [concept-add-optional-zakira-integration.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-optional-zakira-integration.md)
- [concept-add-system-object-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-system-object-model.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- Which Zakira result states should map directly to Workbench-visible follow-up suggestions?
- Should Workbench store Zakira-origin result-loop updates as context items, work-session references, or a lighter optional trace class?