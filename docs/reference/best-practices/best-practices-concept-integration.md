# Best Practices: Concept Integration

Status: draft
Scope: cross-product

## Purpose

This document explains how external best-practice material should flow into internal concept development without turning the reference space into a second normative concept layer.

## Core Rule

Reference documents inform decisions.

Concept documents define decisions.

Use case, feature, and delivery documents operationalise those decisions.

## Working Sequence

1. Collect broad comparative input in thematic reference files.
2. Extract prioritized candidate entries with explicit adopt, adapt, or reject recommendations.
3. Promote only validated candidates into normative concept or delivery documents.
4. Preserve traceability from promoted concept decisions back to the originating best-practice entry.

## Document Roles

### Reference best-practices files

- Hold external product analysis, clustered input sets, and candidate entries.
- May be broad, comparative, and exploratory.
- Must not become the canonical definition of internal product architecture.

### Concept files

- Hold normative internal decisions.
- Should only reference best-practice material when that material materially influenced a design choice.
- Must restate the decision in internal product terms rather than importing competitor language directly.

### Use case files

- Translate concept decisions into behavioural scenarios, preconditions, variants, and verification logic.
- Should adopt only the scenario patterns that match the internal object model and governance model.

### Feature files

- Translate concept decisions into user-visible capability slices and inspection surfaces.
- Should use best-practice material to improve packaging, discoverability, and polish rather than to invent ungrounded object types.

### Delivery files

- Translate approved concepts and use cases into roadmap, wave, sprint, or feature planning artifacts.
- Must not become the first place where a best-practice insight is turned into product truth.

## Promotion Rules

Promote a best-practice candidate into a concept or delivery artifact only when all of the following are true:

1. The candidate fits the current Project-first and Artifact-first system thesis.
2. The candidate does not require introducing an unapproved top-level object.
3. The candidate has a clear owner surface in Workbench, AgentCenter, or a cross-product contract.
4. The candidate can be expressed in internal terminology.
5. The candidate improves behaviour, reviewability, trust, or delivery clarity in a concrete way.

## Recommended Traceability Pattern

When a candidate is promoted:

1. Keep the original best-practice entry in the reference file.
2. Add a short note in the concept, use case, or feature file that the decision was informed by the relevant best-practice entry or comparative section.
3. Restate the adopted decision in internal architecture terms.
4. If the decision was only partial, mark it as adapted rather than silently copied.

## Current Thematic Entry Points

- [best-practices-features.md](/home/ga/fb1/agentcenter/docs/reference/best-practices/best-practices-features.md)
- [best-practices-usecases.md](/home/ga/fb1/agentcenter/docs/reference/best-practices/best-practices-usecases.md)
- [best-practices-ui-ux.md](/home/ga/fb1/agentcenter/docs/reference/best-practices/best-practices-ui-ux.md)

## Practical Default

If a new external insight is primarily about product packaging, interaction quality, or scenario framing, place it in the relevant best-practice file first.

If it survives prioritization and clearly changes the internal product model, then promote it into a concept, use case, feature, or delivery artifact.