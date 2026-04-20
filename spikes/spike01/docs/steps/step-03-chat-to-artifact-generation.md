# Step 03: Chat-to-Artifact Generation

Status: draft
Scope: workbench

## Purpose

Test whether chat-based work can be converted into durable, usable artifacts with visible traceability and acceptable user control.

## Why This Step Exists

The Workbench thesis depends on moving from conversational work into structured output without the interaction collapsing into disposable chat.

This step tests whether artifact generation from chat is actually better than manual copy-and-paste drafting.

## Depends On

- [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [step-01-project-context-core.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-01-project-context-core.md)
- [step-02-claim-function-probe.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-02-claim-function-probe.md)

## Hypotheses

1. Users gain clear value from creating a structured artifact directly from chat plus selected context.
2. Visible source basis and traceability increase trust in generated artifacts.
3. Reviewed claims can improve artifact structure without becoming a hard dependency.
4. A small number of artifact types is enough to test the core transition from chat to durable output.

## In Scope

- generation of one or two artifact types from chat plus selected project context
- explicit source basis for generated artifacts
- traceability from artifact sections to chat and project sources where practical
- follow-up revision of an artifact through chat instructions
- optional structuring help from reviewed claims

## Out of Scope

- full artifact lifecycle management
- promotion into reusable governed assets
- approval workflows
- multi-artifact orchestration
- AgentCenter invocation

## Planned User Experience

The user works through chat, chooses to generate an artifact, sees the resulting structured draft together with its basis, and can refine the artifact through continued chat instructions.

## Technical Focus

- artifact draft model for one or two artifact types
- conversion flow from chat plus selected context into artifact structure
- visible traceability hooks
- revision loop from follow-up chat instructions
- optional claim-assisted structuring

## Entry Conditions

Before Sprint 05 starts, the following must be decided:

1. **Artifact types**: Concretely name the one or two artifact types to be generated.
   The choice must be realistic enough to produce a reviewable first draft.
   Candidate examples: "Concept Note" and "Decision Record".
   This decision gates T13 and must be captured in a finding or ticket comment before
   Sprint 05 begins.

2. **Step 01 and Step 02 baseline**: The project context and claim layers from Steps 01
   and 02 must be usable enough to serve as generation input. If neither step is functional,
   Sprint 05 must use a fixture-only context path.

## Suggested Sprint Split

1. Initial artifact generation from chat
2. Traceability and artifact basis display
3. Follow-up revision and optional claim-assisted structure

## Exit Criteria

This step is successful when:

1. users can generate a useful first artifact draft from chat
2. the artifact basis is understandable enough to support trust and revision
3. follow-up chat revision feels meaningfully better than manual redrafting
4. the team can judge whether chat-to-artifact belongs in the MVP core

## Follow-Up Decision

After this step, decide whether:
- chat-to-artifact generation is a core MVP capability
- traceability must be stronger before MVP inclusion
- claim-assisted structuring is necessary or optional in the MVP path