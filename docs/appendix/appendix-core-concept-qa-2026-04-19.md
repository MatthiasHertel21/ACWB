# Appendix: Core Concept QA 2026-04-19

## Reviewed artifacts

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-add-system-object-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-system-object-model.md)
- [concept-add-capability-concierge-routing.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-capability-concierge-routing.md)
- [concept-add-ambiguity-conflict-and-exception-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-ambiguity-conflict-and-exception-model.md)
- [concept-detail-transition-and-invocation-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-transition-and-invocation-model.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)
- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)
- [concept-detail-delivery-model-and-documentation-grammar.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-delivery-model-and-documentation-grammar.md)

## Review scope

This review covers the current core concept set as an interacting whole after the addition of the system object model, Capability Concierge routing, and the ambiguity/conflict/exception model.

The review focuses on the mandatory concept-QA criteria from the delivery grammar, with special attention to:
- single-source-of-truth integrity
- terminology and ownership consistency
- object-model coherence across cross-product and governance concepts
- whether the set is ready to remain a stable draft without structural rework

## Post-review status

This appendix is retained as a point-in-time QA review.

The main focused follow-up actions from this review were completed later on 2026-04-19:
- the duplicate roof concept at [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concept-agentcenter-workbench.md) was converted into an archived redirect
- adjacent core concepts were normalized to the Work Session and Artifact vocabulary
- the stale Work Session versus Thought Stream open question was narrowed in the system object model

As a result, the findings below remain historically accurate for the review moment, but they should not be read as the current live status of the concept set.

## Findings

### 1. High: a stale duplicate roof concept still violates the single-source-of-truth rule

The repo still contains a second roof concept at [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concept-agentcenter-workbench.md) outside the canonical concepts folder.

That duplicate still uses older vocabulary and document-map references such as:
- sessions, graphs, and deliverables as primary operational objects
- older root-level document paths
- earlier promotion semantics

This is not a minor editorial issue. It directly violates the grammar rule that every normative topic has exactly one source-of-truth document. It also creates a real risk that later concept, API, or implementation work will read the wrong roof concept and reintroduce already-resolved terminology drift.

Required consequence: the duplicate roof concept should be archived, deleted, or turned into a strict redirect note so only the canonical file under `docs/concepts/` remains normative.

### 2. Medium: object-model normalization is incomplete in adjacent core concepts

The new system object model establishes a tighter canonical vocabulary:
- Work Session as the canonical continuity object
- Artifact as the durable output object
- graphs as derived inspection views
- deliverability as an Artifact lifecycle or type concern rather than a separate peer object

That normalization has not yet fully propagated into adjacent core concepts.

Examples still present in the reviewed set:
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md) still says Workbench owns sessions, graphs, and deliverables as if they were baseline peer objects.
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md) still defines Project Knowledge through projects, sessions, graphs, and deliverables.

These documents are directionally aligned with the newer model, but they are not yet contradiction-free in vocabulary and ownership framing. That matters because these are exactly the concepts likely to shape contract and storage design next.

Required consequence: normalize these adjacent concepts to the canonical object-model language before the set is treated as fully stable.

### 3. Medium: one open question in the object model now reopens a decision that the document already made

The object model now states a strict terminology rule:
- Work Session is the canonical system term
- Thought Stream is an Exploration-oriented surface label or role expression

But the open-questions section still asks whether both should remain canonical alias terms or whether one should become system-facing and the other user-facing.

That open question is stale relative to the document body and weakens the lock the document otherwise achieves. The concept should either remove that question or restate it in narrower form, for example around API naming or UX label policy rather than canonical object identity.

Required consequence: close or narrow the stale open question so the object model is internally contradiction-free.

### 4. Low: a few residual resolved-question references and section references still need editorial cleanup

The concept set is materially stronger than before, but a few small residues remain, for example resolved-note wording that points to the wrong section or older terminology that now functions only as product language rather than canonical object language.

These are not structural blockers, but they should be cleaned up in the same normalization pass so the draft does not accumulate avoidable ambiguity.

## Open questions and assumptions

- Assumption: the canonical roof concept is the file under `docs/concepts/`, not the duplicate root-level document.
- Assumption: `deliverable` remains allowed as product language, but not as a separate baseline top-level object beside Artifact.
- Open question: should the duplicate root-level roof concept be removed entirely, or retained as a redirect artifact for migration continuity?
- Open question: which additional use cases should be normalized now versus later if they still speak in the older sessions/graphs/deliverables vocabulary?

## Checklist assessment

- internal contradiction-free: partial
- contradiction-free against adjacent concepts: partial
- consistency: partial
- completeness for intended decision level: pass
- best-practice alignment: pass
- avoids unnecessary or exotic complexity: pass
- complexity drivers named and bounded: pass
- lean but powerful: pass
- user-facing usefulness and simplicity: pass
- competitive adequacy: pass
- elegant implementability: partial

## Overall judgment

Needs focused revision.

The core concept set no longer needs structural rework. The new object model, routing model, and ambiguity model close the biggest previous gaps.

However, the set is not yet clean enough to be treated as contradiction-free because:
- there is still a second stale roof concept in the repo
- adjacent concepts still use pre-normalization ownership vocabulary
- one stale open question in the object model reopens a decision the body already settled

Once those focused normalization issues are resolved, the set should be ready to remain a strong draft and may be close to activation readiness.

## Required follow-up actions

1. Remove, archive, or convert the duplicate roof concept at `docs/concept-agentcenter-workbench.md` into a non-normative redirect.
2. Normalize [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md) to the canonical object-model vocabulary.
3. Normalize [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md) to the canonical object-model vocabulary.
4. Remove or narrow the stale Work Session versus Thought Stream open question in [concept-add-system-object-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-system-object-model.md).
5. Clean up residual resolved-question and section-reference drift in the affected core concepts during the same pass.