# Concept Add: Claim Processing

Status: draft
Scope: cross-product
Source of Truth For: claim generation flow, claim evaluation pipeline, relation suggestion pipeline, processing-layer review gates
Out of Scope: full UI specification, final storage engine choice, final model vendor choice, graph-first navigation design, formal truth arbitration across all domains
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
- [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md)
Related Artifacts:
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [best-practices.md](/home/ga/fb1/agentcenter/docs/reference/best-practices.md)
- [competition-landscape.md](/home/ga/fb1/agentcenter/docs/reference/competition-landscape.md)

## 1. Purpose

This document defines how claims should be generated, evaluated, and linked operationally.

The Claim Network defines what claim objects and relations exist. This document defines how those objects should be produced and quality-gated in practice.

## 2. Core Thesis

Claim processing should be implemented as three bounded stages:

1. generation of reviewable claim candidates
2. evaluation of claim usability and trust signals
3. linking of claims through conservative relation suggestions

These stages should remain separable because they differ in difficulty, risk, and user trust impact.

## 3. Processing Principles

1. Claim processing must optimize for inspectability before automation depth.
2. A claim should only become durable if its evidence and scope remain visible.
3. Ambiguity should be surfaced explicitly rather than silently collapsed.
4. Evaluation should answer whether a claim is usable, not only whether it is likely true.
5. Relation inference should begin as suggestion output rather than hard graph construction.
6. Temporal change and scope differences must be checked before contradiction or merge decisions.
7. Each stage should expose its own failure signals so the team can improve quality incrementally.

## 4. Generation Pipeline

### 4.1 Purpose

The generation pipeline turns selected project or shared-context material into bounded claim candidates with explicit evidence.

### 4.2 Recommended stages

1. segment selection
2. verifiable-content selection
3. context-assisted disambiguation
4. claim decomposition
5. minimal typing and candidate creation
6. evidence attachment
7. ambiguity or quality flagging

### 4.3 Segment selection

The system should first identify source segments likely to contain durable operational statements.

Strong candidates include:
- requirements
- decisions
- assumptions
- risks
- open questions
- high-authority factual notes

Weak candidates include:
- rhetorical framing
- generic motivational language
- purely stylistic prose
- instructions that do not express project knowledge

### 4.4 Verifiable-content selection

When a segment mixes verifiable and non-verifiable material, the processing layer should isolate the durable content rather than preserving the whole sentence unchanged.

Examples:
- a requirement plus explanatory rhetoric should retain the requirement
- a factual note plus a speculative conclusion should retain the factual part and mark the speculative part separately if needed

### 4.5 Context-assisted disambiguation

The system should resolve referential ambiguity when the immediate surrounding project context is sufficient.

This includes:
- pronouns
- vague temporal markers such as `next quarter`
- shorthand references such as `the new policy`
- elliptical references to artifacts, systems, or teams

If ambiguity cannot be resolved with high confidence, durable claim creation should be blocked and the segment should be marked for review.

### 4.6 Claim decomposition

One source segment may yield:
- zero claims when no durable statement exists
- one claim when the statement is atomic
- multiple claims when the segment contains separable operational content

Decomposed claims should remain standalone and preserve critical scope, condition, and time qualifiers.

### 4.7 Generation outputs

Recommended generation outputs per candidate:
- candidate claim text
- claim type
- evidence excerpts
- provenance metadata
- ambiguity flags where relevant
- generation-quality reasons where relevant

## 5. Evaluation Pipeline

### 5.1 Purpose

The evaluation pipeline decides whether a generated candidate is usable as a durable structured statement and what review or trust signals should accompany it.

### 5.2 Evaluation dimensions

Recommended evaluation dimensions:
- extraction quality
- evidence sufficiency
- scope clarity
- temporal clarity
- source authority
- source diversity
- contradiction exposure
- human review state

### 5.3 Evaluation stance

The early evaluation question is not:

Is this claim universally true?

It is:

Is this claim good enough to support Workbench review, explanation, search, and artifact work?

This distinction keeps the system aligned with project knowledge work rather than overpromising open-world truth arbitration.

### 5.4 User-facing outputs

Evaluation should produce explainable outputs such as:
- `supported by three independent sources`
- `scope unclear`
- `temporal qualifier missing`
- `conflicts with newer accepted decision`
- `not manually confirmed`

Numeric scoring may exist internally, but user-facing judgment should be expressed primarily through short reasons and visible evidence.

### 5.5 Review gates

Recommended review-required situations:
- candidate quality is weak or ambiguous
- contradiction affects a requirement, decision, or high-authority fact
- a low-authority recent source conflicts with an older high-authority source
- a proposed supersession depends on one single new observation
- relation inference would change an active claim state materially

## 6. Linking Pipeline

### 6.1 Purpose

The linking pipeline suggests how claims relate to one another without requiring full graph-first interaction.

### 6.2 Recommended relation scope for early phases

- supports
- contradicts
- relates-to
- depends-on
- duplicate-likely
- same-core-claim-different-framing
- same-claim-different-time-scope
- same-claim-different-operational-scope

### 6.3 Linking sequence

1. run duplicate and same-core similarity checks
2. test for scope mismatch
3. test for temporal mismatch or supersession patterns
4. classify possible support or contradiction
5. expose local relation suggestions and confidence reasons
6. require review before durable relation promotion where trust risk is high

### 6.4 Local-neighborhood bias

The system should favor local relation neighborhoods over global graph exposure.

Typical useful neighborhoods are:
- claims supporting one answer
- contradictions around one decision
- claims influencing one artifact section
- assumptions and risks around one project topic

This bias keeps the claim layer operational and avoids forcing users into graph maintenance.

## 7. Recommended Architecture Layering

### 7.1 Processing layers

Recommended internal layering:

1. source preparation layer
2. claim generation layer
3. evaluation and review-signal layer
4. relation suggestion layer
5. resolver and consumer integration layer

### 7.2 Integration rule

Downstream consumers such as chat, artifact generation, or review panels should consume processed claims through stable contracts.

They should not reimplement extraction or relation inference ad hoc inside each consumer.

### 7.3 Failure isolation

Each layer should expose its own errors or low-confidence states.

Examples:
- generation failed to resolve ambiguity
- evaluation found insufficient evidence
- linking produced only low-confidence suggestions

This is preferable to silently degrading into misleading structured output.

## 8. Suggested Adoption Sequence

### 8.1 Wave 1

Start with:
- staged claim generation
- evidence attachment
- basic evaluation reasons
- review states
- contradiction hints
- answer and artifact trace links

### 8.2 Wave 2

Add:
- stronger ambiguity handling
- temporal or scope-aware supersession detection
- durable relation review flows
- saved views and topic summaries

### 8.3 Wave 3

Only later consider:
- stronger merge automation
- broader relation taxonomies
- graph-first navigation modes
- cross-project claim federation

## 9. Consequences for Product and Engineering

1. Claim extraction quality is a product concern, not just an internal NLP concern.
2. Evaluation output must remain explainable enough for ordinary reviewers.
3. Relation inference should mature behind review surfaces before becoming durable automation.
4. Temporal and scope metadata are implementation necessities, not optional polish.
5. Claim-aware consumers should share one processing backbone rather than each inventing their own claim logic.

## 10. Open Questions

1. Which ambiguity classes should block durable claim creation completely in Wave 1?
2. Which user-facing reason strings are most legible without becoming verbose?
3. Which relation suggestions are useful enough to expose before topic grouping exists?
4. When should accepted claims be allowed to influence artifact structure automatically?
5. Which processing metrics should be tracked in spike work to judge MVP readiness?