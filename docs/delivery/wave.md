# Waves

Status: draft
Scope: cross-product

## Purpose

This document is the entry point for wave planning. Waves translate roadmap direction into coherent medium-range delivery increments.

## Working Rules

1. Every wave must refine a roadmap priority.
2. Every wave must identify the use cases and features it advances.
3. Every wave must define explicit exit criteria.
4. Large or active waves should later move into dedicated `wave-*.md` files.
5. Product cuts such as Workbench V01 are planned here, not inside spike-local structures.

## Planned Initial Waves

- Wave 1: foundation, contracts, and document-space operating model
- Wave 2: knowledge governance, reusable capability flow, and promotion path
- Wave 3: broader governance, scale, and productization

Wave 1 is the expected home for the first explicit Workbench V01 planning cut once Spike03 has produced a stable handoff basis.

## Wave 1: Blocking Open Decisions

The following questions must be resolved before or during wave-one sprint planning. All four block concrete sprint scope.

1. **HITL triggers**: which human-in-the-loop triggers are mandatory versus owner-configurable? Affects sprint design for UC3, UC8, UC9. → [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md)
2. **Exploration Mode first slice**: which transition actions must exist in wave one — extract, draft artifact, promotion candidate, or a subset? Affects UC2 sprint scope. → [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)
3. **Service splits**: which service boundaries are required in wave one versus later? Affects architecture bootstrap cost. → [concept-detail-architecture-and-technology-baseline.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-architecture-and-technology-baseline.md)
4. **Evidence format**: which minimal evidence format marks a ticket or sprint as done? Affects quality gate operability from wave one onward. → [concept-detail-delivery-model-and-documentation-grammar.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-delivery-model-and-documentation-grammar.md)
5. **Exploration Mode persistence**: what is the default persistence model for thought streams across sessions? Determines whether Exploration Mode functions as a notebook or a stateless chat — a fundamental data model and adoption decision. Affects UC2 sprint scope and first-session design. → [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)