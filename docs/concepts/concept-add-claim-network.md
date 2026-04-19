# Concept Add: Claim Network

Status: draft
Scope: cross-product
Source of Truth For: derived claim model, evidence model, claim typing, conflict and merge policy, temporal validity, trust signals for structured knowledge
Out of Scope: baseline project/shared-context model, basic context resolution without claims, legal truth guarantees, perfect statement normalization
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
Related Artifacts:
- [concept-add-claim-processing.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-processing.md)
- [usecase-uc13-claim-review-workspace.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc13-claim-review-workspace.md)
- [usecase-uc14-claim-aware-answer-explanation.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc14-claim-aware-answer-explanation.md)
- [usecase-uc15-claim-contradiction-and-tension-handling.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc15-claim-contradiction-and-tension-handling.md)
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## 1. Purpose

This document defines an optional structured-knowledge layer that can be derived from project and shared-context material.

The purpose of the Claim Network is to make important statements, contradictions, evidence patterns, and temporal change more explicit than plain document retrieval can provide.

## 2. Core Thesis

The system should not begin with claims as the primary domain model. It should begin with Projects, Project Items, Goals, Artifacts, and Shared Contexts.

The Claim Network is a derived layer on top of that source model.

This matters because claims are interpretive abstractions. They can make retrieval, conflict detection, and artifact work stronger, but they must remain anchored in underlying sources and evidence.

## 3. Position in the System

The Claim Network sits between source materials and advanced context resolution.

It may enrich the system with:
- claim extraction
- claim typing
- evidence linkage
- claim clustering and merge hints
- contradiction detection
- temporal qualification
- topic grouping

It should not replace source traceability or the baseline resolver.

Claim derivation may start from:
- Project Items
- Shared Context material
- Artifacts

Artifacts are valid claim sources in the baseline model. They should not be excluded until promotion. Instead, their contribution to trust should be influenced by source authority, artifact status, human validation, and corroborating evidence.

## 4. Core Objects

### 4.1 Claim

A Claim is a normalized statement candidate derived from one or more source observations.

Useful early claim types include:
- fact
- requirement
- decision
- assumption
- risk
- open question

Recommended claim fields:
- claim type
- status
- polarity
- scope
- valid from
- valid until
- confidence explanation

### 4.1.1 Minimal claim schema

The minimal claim schema should be strong enough to support conflict handling and resolver integration without pretending to be a full semantic truth model.

Recommended minimum fields:
- `claim_id`
- `claim_text_normalized`
- `claim_type`: `fact | requirement | decision | assumption | risk | open-question`
- `status`: `candidate | active | disputed | superseded | rejected | archived`
- `polarity`: `positive | negative | conditional | unknown`
- `scope`
- `valid_from`
- `valid_until`
- `confidence_summary`
- `human_review_status`: `unreviewed | confirmed | corrected | dismissed`

This schema keeps the claim object inspectable and operational without forcing premature ontology complexity.

### 4.1.2 Claim status semantics

Claim status should be explicit and conservative.

- `candidate`: extracted but not yet accepted as a durable structured statement
- `active`: currently usable and not known to be superseded
- `disputed`: materially contradicted or under review
- `superseded`: replaced by a later or stronger claim
- `rejected`: extraction or merge result deemed wrong
- `archived`: retained for history but no longer operationally current

The system should not silently upgrade candidates into active claims without policy or review logic.

### 4.2 Evidence

Evidence is the explicit link between a claim and source material.

Recommended evidence fields:
- source reference
- source type
- source authority
- observed at
- extraction basis
- review status

### 4.2.1 Minimal evidence schema

Recommended minimum fields:
- `evidence_id`
- `claim_id`
- `source_ref`
- `source_type`
- `source_authority`
- `source_status`
- `observed_at`
- `excerpt_ref`
- `extraction_basis`: `manual | assisted | automatic`
- `review_status`: `unreviewed | accepted | challenged | rejected`

Evidence should always preserve a route back to the underlying source material. Claim credibility without inspectable evidence is not acceptable.

When the source is an Artifact, the evidence model should preserve the artifact status as part of trust interpretation. Claims from early draft artifacts are allowed, but they should not automatically carry the same trust weight as claims backed by validated decisions, approved policies, or corroborated multi-source evidence.

### 4.3 Relation

Relations connect claims to other claims.

Useful early relation types may include:
- supports
- contradicts
- refines
- supersedes
- depends on
- relates to

Recommended relation fields:
- relation direction
- relation basis
- review status

### 4.3.1 Minimal relation schema

Recommended minimum fields:
- `relation_id`
- `from_claim_id`
- `to_claim_id`
- `relation_type`: `supports | contradicts | refines | supersedes | depends-on | relates-to`
- `relation_direction`
- `relation_basis`
- `review_status`

The initial relation set should stay small. Overly rich relation vocabularies tend to create noise before user trust exists.

### 4.4 Topic

Topics group claims into interpretable thematic clusters.

Recommended topic fields:
- topic type
- topic status
- summary

### 4.4.1 Minimal topic schema

Recommended minimum fields:
- `topic_id`
- `topic_label`
- `topic_type`
- `topic_status`: `candidate | active | stale | archived`
- `summary`

Topics are secondary grouping aids. They should not become the primary unit of truth.

## 5. Extraction and Derivation Flow

The Claim Network should be built through a cautious derivation flow rather than a one-shot abstraction step.

Recommended baseline flow:
1. identify candidate source segments from Project Items, Shared Context material, or Artifacts
2. extract claim candidates
3. assign claim type and initial status
4. attach explicit evidence references
5. detect possible contradictions and merge candidates
6. optionally group into topics
7. expose review surfaces before durable activation where needed

This flow keeps the structured layer anchored to inspectable source observations.

## 6. Merge and Resolution Policy

Claim merging is one of the highest-risk trust surfaces in the system.

The merge policy must therefore be conservative.

The system should distinguish between:
- same statement
- same statement with different framing
- same statement with different time validity
- same statement with different scope
- genuine contradiction
- merely related statements

The system should prefer merge candidates and explicit review hints over silent, aggressive auto-merging.

### 6.1 Merge decision classes

The merge engine should classify relationships conservatively.

Recommended classes:
- `duplicate-likely`
- `same-core-claim-different-framing`
- `same-claim-different-time-scope`
- `same-claim-different-operational-scope`
- `possible-contradiction`
- `related-but-distinct`
- `insufficient-confidence`

These classes are more useful than a simple yes or no merge flag because they preserve ambiguity rather than flattening it.

### 6.2 Merge policy

Recommended policy for early phases:
- auto-link duplicates only when evidence is very strong and scope and time align
- never auto-merge across differing time validity without explicit temporal handling
- never auto-merge across differing scope without explicit scope comparison
- contradictions should produce reviewable conflict records, not destructive resolution
- ambiguous relationships should remain explicit suggestions

### 6.3 Review triggers

The system should request review when:
- a candidate claim would merge into an already active decision
- a contradiction affects a requirement, decision, or high-authority fact
- a newer low-authority source conflicts with an older high-authority source
- a claim would become superseded because of one single new observation

These are trust-sensitive events and should not be fully automatic in early phases.

## 7. Temporal Validity

Time should not be treated as an afterthought.

Claims may differ not because one is wrong, but because they apply to different periods. The model should therefore support temporal qualification early through fields such as:
- valid from
- valid until
- observed at on evidence level

This allows the system to handle shifts in decisions, requirements, and assumptions without flattening them into false contradictions.

### 7.1 Temporal interpretation rules

The system should distinguish at least three cases:
- different observation time, same underlying claim
- different validity period, same claim family
- actual contradiction in overlapping validity periods

This distinction matters because many apparent conflicts are really timeline changes.

## 8. Trust and Confidence

Confidence should be explainable, not mystical.

Claim confidence should be supported by signals such as:
- evidence count
- source diversity
- source authority
- recency
- consistency
- human validation

The system should present reasons, not only scores. Examples:
- supported by four independent sources
- last observed three days ago
- contradicted by one newer requirement note
- not manually confirmed

### 8.1 Minimal trust model

Claim confidence should be a derived explanation layer based on:
- evidence count
- source diversity
- source authority
- source status
- recency
- consistency
- human validation

The system may compute a composite internal score, but user-facing trust should be communicated through short reason strings and visible supporting evidence.

### 8.2 Human review role

Human review should be able to:
- confirm a claim
- correct its type or scope
- dismiss an incorrect claim
- accept or reject merge suggestions
- accept or reject contradiction flags

This is essential because claim structuring crosses the line from retrieval into interpretation.

## 9. Relationship to the Context Resolver

The Claim Network is not the resolver.

It is an optional evidence layer the resolver may consume when the task benefits from higher abstraction, contradiction awareness, or structured topic-level summaries.

Examples:
- an Artifact Worker may benefit from current decisions and unresolved contradictions
- an Agent may benefit from grouped requirements and open questions
- Project Chat may benefit from concise claim-level summaries in dense projects

The resolver should still be able to operate fully on source items, abstracts, and chunks when no claim layer exists.

### 9.1 Resolver integration points

When present, the Claim Network may provide the resolver with:
- concise decision summaries
- grouped requirements
- unresolved contradictions
- topic summaries
- high-confidence current-state claims

The resolver should consume these as an additional typed evidence layer, not as a replacement for all source-based retrieval.

## 10. Example Claim Flows

The following example flows illustrate how the Claim Network should behave in practice.

### 10.1 Repeated requirement across sources

Situation:
- one meeting note states a requirement
- one PRD states the same requirement more formally
- one ticket description repeats it partially

Expected behavior:
- create claim candidates from all three observations
- classify them as likely duplicate or same-core-claim-different-framing
- attach three evidence records
- produce one active claim only when merge confidence is sufficient or after review
- increase confidence explanation through source diversity and repetition

### 10.2 Decision changed over time

Situation:
- an architecture note from last month says one database choice is final
- a newer decision record states a different choice

Expected behavior:
- avoid flattening into a simple contradiction immediately
- inspect temporal validity and observation time
- classify as possible supersession
- mark the older claim as superseded only when the newer evidence is strong enough or reviewed

### 10.3 Conflicting requirement and implementation assumption

Situation:
- a requirement note says offline mode is mandatory
- an implementation assumption note says constant connectivity is acceptable

Expected behavior:
- keep both claims separate
- attach explicit contradiction or tension relation
- mark both as disputed if they overlap in scope and time
- expose the conflict to the resolver for Artifact Worker and Agent use cases

## 11. Suggested Adoption Sequence

The Claim Network should be introduced in phases.

### 11.1 Phase 1

Start with:
- claim extraction candidates
- claim typing
- evidence linkage
- simple contradiction hints

### 11.2 Phase 2

Add:
- merge suggestions
- temporal qualification
- topic grouping
- trust explanations

### 11.3 Phase 3

Only later consider:
- stronger auto-resolution
- richer relation inference
- claim-driven navigation as a first-class work mode

## 12. Implementation Approaches for Claim Generation, Evaluation, and Linking

The Claim Network should not be implemented as one opaque prompt that emits durable structured knowledge in a single step.

Generation, evaluation, and linking are different trust surfaces and should be treated as such.

The operational processing contract for these stages is defined in [concept-add-claim-processing.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-processing.md). This section keeps the model-level position and system consequences aligned with that processing-layer specification.

### 12.1 Claim generation approach

Recommended baseline generation flow:
1. select source segments likely to contain durable, reviewable statements
2. exclude or rewrite obviously non-verifiable or purely rhetorical material
3. disambiguate references using nearby project context where possible
4. decompose source segments into standalone claim candidates
5. assign minimal claim type and candidate status
6. attach explicit evidence excerpts and provenance metadata
7. mark unresolved ambiguity rather than forcing a claim

This implies several concrete design choices.

- generation should preserve critical scope and condition phrases rather than over-normalizing them away
- pronouns, relative references, and timeline markers should be resolved when possible before durable claim storage
- one source sentence may yield zero, one, or multiple claims
- unresolved ambiguity should remain visible as a reviewable extraction problem, not become a hidden modeling error

This approach is directionally aligned with recent research patterns such as staged claim extraction and claim decomposition. It is stronger than a naive one-pass extraction prompt because it keeps ambiguity and context loss visible.

### 12.2 Claim evaluation approach

Claim evaluation should answer a narrower question than truth verification.

In early phases, the main question is:

Is this claim usable as a reviewable, evidence-anchored project statement?

Recommended evaluation dimensions:
- extraction quality
- evidence sufficiency
- scope clarity
- temporal clarity
- source authority
- contradiction or tension exposure
- human review state

Recommended early evaluation outputs:
- candidate quality reasons such as `missing scope detail` or `weak excerpt evidence`
- trust reasons such as `supported by three independent sources`
- review prompts such as `possible contradiction with active requirement`
- temporal prompts such as `newer source may supersede earlier decision`

The system may internally compute composite scores, but user-facing evaluation should stay explainable through short reason strings, visible evidence, and explicit review state.

This means Workbench should bias toward claim usability and inspectability first, and only later introduce stronger truth-style judgments where domain and evidence quality justify them.

### 12.3 Claim linking approach

Claim linking should begin conservatively.

Recommended early relation classes:
- `supports`
- `contradicts`
- `relates-to`
- `depends-on`
- merge suggestion classes from section 6.1

Recommended early linking flow:
1. compare claims for duplicate or same-core similarity
2. test for explicit temporal or scope mismatch before contradiction classification
3. generate relation suggestions with confidence reasons
4. expose only local, reviewable neighborhoods in the UI
5. promote durable relation records only after confidence or review thresholds are met

Important consequences:
- duplicate detection, contradiction hinting, and support inference should not share one undifferentiated relation score
- temporal or scope mismatch should block aggressive merge and contradiction output when possible
- linking should produce suggestions first and durable structure second
- local neighborhoods are more valuable than graph-wide navigation in early phases

This is directionally supported by argument-mining research, explainable claim verification systems, and products that surface support and contrast without forcing global graph exploration.

### 12.4 Suggested Wave 1 implementation stance

Wave 1 should favor the following technical stance:

- generation: staged extraction with ambiguity handling and evidence attachment
- evaluation: explainable claim usability checks rather than strong truth arbitration
- linking: contradiction hints and local relation suggestions rather than broad durable graph construction

This stance preserves user trust, keeps the implementation surface bounded, and aligns with the current Workbench spike direction.

It is also the technical basis for the review and explanation behavior described in [usecase-uc13-claim-review-workspace.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc13-claim-review-workspace.md), [usecase-uc14-claim-aware-answer-explanation.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc14-claim-aware-answer-explanation.md), and [usecase-uc15-claim-contradiction-and-tension-handling.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc15-claim-contradiction-and-tension-handling.md).

## 13. Consequences for Product Design

1. Claims should be derived and inspectable, not treated as unquestioned truth.
2. Every claim should remain anchored to evidence and source provenance.
3. Merge and contradiction handling should bias toward user trust over aggressive consolidation.
4. Temporal validity needs first-class treatment early.
5. Confidence needs explanation text, not only numeric scoring.
6. Claim generation should be staged rather than one-shot.
7. Claim evaluation should optimize for usability and inspectability before truth verdicts.
8. Claim linking should begin as reviewable suggestion output, not as graph-first automation.

## 14. Open Questions

1. Which claim types are essential in wave one, and which can wait?
2. Which claim operations require human review before they become durable?
3. How should the UI expose contradictions without overwhelming the user?
4. When does topic grouping become operationally useful rather than merely interesting?
5. Which artifact workflows benefit enough from claims to justify the additional processing cost?
6. Which ambiguity classes should block durable claim creation entirely?
7. Which evaluation outputs should be exposed directly to users and which should remain internal?
8. At what quality threshold should relation suggestions become durable relation records?