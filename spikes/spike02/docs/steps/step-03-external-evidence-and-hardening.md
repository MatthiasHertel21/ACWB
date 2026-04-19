# Step 03: External Evidence And Hardening

Status: draft
Scope: workbench

## Purpose

This step tests whether explicit web search and fetch can enrich exploration without violating Workbench control boundaries.

## Depends On

- [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)

## Questions To Answer

1. Does explicit external evidence improve exploration quality enough to justify the added complexity?
2. Can SearXNG results stay ephemeral by default and become persistent only through explicit attach?
3. Are the resolver and chat contracts robust enough to prevent the Spike01-style runtime contract drift?

## In Scope

- SearXNG search adapter
- optional fetch for selected results
- attach vs ephemeral evidence behavior
- contract tests and guardrail checks

## Out Of Scope

- automatic background search
- search result learning transfer
- hidden persistence of fetched content

## Primary Sprints

- [spike-sprint-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-03-external-evidence-and-hardening.md)