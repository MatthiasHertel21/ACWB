# Step 02: Claim Function Probe

Status: draft
Scope: workbench

## Purpose

Test whether a lightweight claim layer adds enough explanatory, search, and contradiction-handling value to justify its complexity.

## Why This Step Exists

The claim layer is conceptually promising but also one of the highest-risk complexity drivers in the Workbench model.

This step should reduce that risk by testing concrete claim-based functions rather than only claim extraction in isolation.

## Depends On

- [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [step-01-project-context-core.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-01-project-context-core.md)

## Hypotheses

1. Lightweight claim candidates improve orientation over plain document-and-chat handling.
2. Evidence-backed claims make answers more inspectable and trustworthy.
3. Contradiction surfacing is more valuable than full contradiction resolution at this stage.
4. Claim-aware search and explanation are stronger user-value probes than a large graph surface.

## In Scope

- claim candidate extraction from selected project items
- explicit evidence links back to source excerpts
- a small claim type set such as requirement, decision, assumption, risk, and open question
- lightweight review actions such as accept, dismiss, or correct
- explanation of a conclusion through claims and evidence
- premise surfacing
- contradiction hints
- related-claim navigation
- claim-oriented search

## Out of Scope

- automatic activation of claims as durable truth
- aggressive merge automation
- broad ontology design
- global graph as the primary interaction surface
- cross-project claim federation
- governed promotion of claim structures

## Planned User Experience

The user can inspect extracted claim candidates, see the source evidence behind them, search through claims, understand why a conclusion was drawn, and spot possible contradictions or supporting context around a focal claim.

## Technical Focus

- claim candidate schema and local storage
- evidence references to project items and excerpts
- small relation set such as supports, contradicts, and relates-to
- review state handling
- claim-aware retrieval and explanation helpers

## Suggested Sprint Split

1. Claim candidate extraction and evidence links
2. Review flow and claim search
3. Explanation, premises, and contradiction hints

## Exit Criteria

This step is successful when:

1. users can understand and inspect claim candidates without high cognitive overhead
2. at least two claim-based functions show clear value over plain text search or chat alone
3. the team can identify which claim functions deserve MVP consideration
4. the concept risk around the claim layer is materially reduced

## Follow-Up Decision

After this step, decide whether:
- the claim layer should move toward MVP scope
- only selected claim functions should survive
- the claim model should remain experimental and not enter the MVP path yet