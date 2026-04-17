# Usecase UC1: Workbench Operational Knowledge Work

Status: draft
Scope: workbench

## Purpose

This use case defines the normal Workbench operational mode for assistant-supported knowledge work, ranging from quick context-aware interaction to structured deliverable creation.

## Goal

User performs useful operational work inside Workbench without requiring AgentCenter.

## Actors

- Enterprise Employee
- Analyst
- Specialist

## Preconditions

- Workbench is available.
- User has access to personal working context and, where relevant, project context.
- No governed AgentCenter call is required for the task.

## Trigger

User asks a question, starts drafting, or initiates structured deliverable work inside Workbench.

## Main Flow

1. User starts an assistant interaction in Workbench.
2. Assistant assembles relevant personal working context and project knowledge.
3. Assistant returns an answer, draft, structure suggestion, or deliverable refinement.
4. User iterates with the assistant.
5. Result is shown and may be stored in project context or as a deliverable.

## Variants and Failure Cases

- Context is too weak or fragmented, so assistant asks clarifying questions.
- Output definitions are available, so structure suggestions become more explicit.
- Deliverable review is skipped for low-friction work.
- Local model or context limitations reduce output quality.

## Acceptance Criteria

- User can receive a useful response without AgentCenter dependency.
- Personal and project context are applied where relevant.
- Structured deliverables can be created and refined iteratively.
- Result can be stored in operational work context.

## Test Data

- sample personal working context
- sample project context
- one lightweight question
- one structured deliverable scenario such as report or concept draft

## Manual Verification

1. Ask a quick context-aware question.
2. Verify that the answer reflects local context.
3. Start a structured output such as a report or concept.
4. Verify that the assistant suggests a usable structure and supports iterative refinement.
5. Verify that the result can be stored in Workbench context.

## Automation Path

- context assembly tests for personal and project inputs
- deliverable creation flow tests
- persistence tests for storing results in project context

## Related Concepts

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- Which output-definition behaviors should already be part of wave-one Workbench standalone capability?