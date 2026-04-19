# Concept Detail: Delivery Model and Documentation Grammar

## 1. Purpose

This document defines the canonical documentation grammar for the AgentCenter and Workbench document space. Its purpose is to make strategy, concept work, implementation planning, quality control, polish, and historical tracking structurally consistent, traceable, and operable by both humans and Copilot.

This document is the source of truth for:
- artifact types in the document space
- required structure and quality standards per artifact type
- traceability rules between artifacts
- authoring and review rules that Copilot can follow deterministically

This document is not the source of truth for product strategy, system architecture, knowledge governance, or policy design. It only defines how those topics are documented and linked.

## 2. Core Principles

The documentation system follows seven rules.

1. Every normative topic has exactly one source-of-truth document.
2. The roof concept stays short and only defines system intent, boundaries, key decisions, and the document map.
3. Detail concepts hold decision depth; delivery artifacts hold implementation intent; reference artifacts inform decisions but are not normative.
4. Every delivery artifact must be traceable upward to concepts and use cases and downward to implementation evidence.
5. Every implementable artifact must include quality expectations and a verification path.
6. Every artifact must make its scope explicit: `agentcenter`, `workbench`, or `cross-product`.
7. Copilot should be able to create, review, and update every artifact type by following explicit structure and quality rules.

For concept artifacts, this also means Copilot must apply one mandatory concept-quality checklist rather than reviewing only for formatting and trace links.

The grammar should remain lean enough for early concept work. Rigor is mandatory, but not every early concept slice needs the same weight of downstream planning structure.

## 3. Artifact Classes

The document space contains three artifact classes.

### 3.1 Normative artifacts

These define what is intended, allowed, or required.

- `concept`
- `concept-detail`
- `concept-agentcenter`
- `concept-workbench`
- `roadmap`
- `wave`
- `sprint`
- `ticket`
- `usecase`
- `feature`
- `polish`

### 3.2 Reference artifacts

These inform decisions but do not define canonical rules.

- `best-practices`
- `competitor`
- `competition-landscape`
- `appendix`

### 3.3 Historical artifacts

These document what actually changed.

- `changelog`

## 4. Shared Meta-Schema

Every normative document must start with the same metadata block in prose form.

Required header fields:
- Purpose
- Scope
- Out of Scope
- Source of Truth For
- Depends On
- Related Artifacts
- Status

Conditionally required header field:
- `Draft Mode` when `Status: draft`

Allowed status values:
- `draft`
- `active`
- `superseded`
- `archived`

`draft` may exist in two practical operating modes:
- lightweight draft: early concept slice with bounded scope and limited trace obligations
- full draft: normative concept draft expected to stabilize adjacent decisions

Allowed `Draft Mode` values:
- `lightweight`
- `full`

Every normative document must also contain:
- explicit decisions or commitments
- explicit open questions
- explicit trace links to adjacent artifacts where relevant

## 4.1 Lightweight concept mode

The document space should explicitly allow a lightweight concept mode for early shaping work.

This mode exists to keep concept development fast when the goal is to test one bounded decision or sharpen one local slice before the surrounding system model is fully stabilized.

### 4.1.1 When lightweight mode is allowed

Lightweight mode is appropriate when all of the following are true:
- the topic is still bounded and exploratory
- the artifact does not yet claim to be the final stable source of truth for a large combined model
- downstream waves, sprints, or tickets would be premature
- unresolved adjacent concepts are still expected

### 4.1.2 Minimum requirements in lightweight mode

Even in lightweight mode, a concept-oriented artifact must still include:
- the shared prose metadata block
- explicit `Draft Mode: lightweight`
- explicit purpose and scope
- explicit decisions or current recommendations
- explicit open questions
- explicit adjacent concept links where already known

### 4.1.3 Reduced requirements in lightweight mode

In lightweight mode, the artifact may intentionally defer:
- full downstream delivery trace decomposition
- exhaustive adjacent artifact references
- broad implementation sequencing detail
- full concept-set completeness claims outside the bounded slice

The artifact should say so explicitly rather than implying missing work does not exist.

### 4.1.4 Exit rule from lightweight mode

An artifact should leave lightweight mode and behave as a full normative draft when one or more of the following become true:
- it becomes the source of truth for a central system area
- multiple adjacent concepts now depend on it
- delivery planning starts to rely on it directly
- governance, architecture, or cross-product contracts depend on its exact semantics

## 5. Traceability Rules

The trace model is mandatory.

1. Every `wave` must reference the `roadmap` outcome it refines.
2. Every `sprint` must reference the `wave` it belongs to.
3. Every `ticket` must reference at least one `sprint` and one `usecase` or `feature`.
4. Every `feature` must reference at least one `usecase`.
5. Every `usecase` should reference one or more `concept` or `concept-detail` documents.
6. Every user-visible shipped change should appear in the `changelog`.
7. Every meaningful polish action should reference the related `feature`, `ticket`, or inspection finding.

## 5.1 Mandatory Concept QA

Every concept-oriented document must pass an explicit concept QA review before it is treated as a stable source of truth.

This applies to:
- `concept`
- `concept-detail`
- `concept-agentcenter`
- `concept-workbench`
- additive concept documents such as `concept-add-*.md`

Concept QA is not satisfied by checking formatting, trace links, or internal plausibility alone. The review must explicitly test the concept against the mandatory checklist below.

### 5.1.1 Mandatory concept QA checklist

Every concept QA must explicitly assess the following questions:

1. Is the concept internally contradiction-free?
2. Is it contradiction-free relative to adjacent concepts?
3. Is it consistent in terminology, object model, and decision logic?
4. Is it complete enough for its intended level of decision-making?
5. Does it reflect globally available best practices where relevant?
6. Does it avoid unnecessary mechanisms, exotic technology choices, or premature abstraction?
7. Are complexity drivers explicitly named and bounded?
8. Does it follow a lean but powerful design approach rather than accumulating optionality for its own sake?
9. Do the resulting user-facing capabilities remain useful and simple for the user?
10. Is the approach at least directionally competitive with the strongest known competitor patterns rather than obviously weaker?
11. Is the concept elegantly implementable with clear layering and without avoidable architectural strain?

### 5.1.2 Required review output

A concept QA review must not stop at a vague pass or fail judgment.

The review output should explicitly state:
- findings ordered by severity
- open questions and assumptions
- whether each checklist item passed, failed, or remains partially unresolved
- which gaps are structural versus editorial
- whether the concept is ready to remain `draft`, move to `active`, or requires follow-up revision first

### 5.1.3 Review standard for concept sets

When multiple concepts define one combined model, the review must test both levels:
- each concept in isolation
- the concept set as an interacting whole

This is mandatory for any topic split across base model, resolver, claim, governance, architecture, or cross-product interaction concepts.

### 5.1.4 Lean-by-default bias

Concept QA should challenge complexity unless the concept explicitly proves why that complexity is necessary.

Reviewers should prefer:
- smaller stable object models
- explicit boundaries between baseline and optional layers
- user-facing simplicity over internal cleverness
- explainable trust and control over opaque automation

Reviewers should flag:
- hidden complexity growth
- optional layers that quietly become mandatory
- elegant-sounding abstractions without clear user or implementation payoff

### 5.1.5 Standard concept QA output template

Every concept QA review should use a compact but structured output.

Recommended template:

- Reviewed artifacts
- Review scope
- Findings
- Open questions and assumptions
- Checklist assessment
- Overall judgment
- Required follow-up actions

Recommended checklist assessment format:
- internal contradiction-free: pass | partial | fail
- contradiction-free against adjacent concepts: pass | partial | fail
- consistency: pass | partial | fail
- completeness for intended decision level: pass | partial | fail
- best-practice alignment: pass | partial | fail
- avoids unnecessary or exotic complexity: pass | partial | fail
- complexity drivers named and bounded: pass | partial | fail
- lean but powerful: pass | partial | fail
- user-facing usefulness and simplicity: pass | partial | fail
- competitive adequacy: pass | partial | fail
- elegant implementability: pass | partial | fail

Recommended overall judgment values:
- ready as draft
- ready for activation
- needs focused revision
- needs structural rework

The template should remain light enough for routine use, but rigid enough that concept quality does not depend on reviewer mood or memory.

### 5.1.6 Review expectations for lightweight mode

Lightweight mode does not remove concept QA. It narrows the expected completeness bar.

Reviewers should evaluate lightweight concept artifacts against:
- internal coherence of the bounded slice
- consistency with already stable adjacent concepts
- whether the artifact is honest about what is intentionally deferred
- whether the slice is strong enough to justify later expansion

Lightweight mode must not be used to hide structural gaps in topics that are already acting as central normative dependencies.

## 6. Artifact Definitions

### 6.1 `roadmap`

Purpose: Long-range direction, investment themes, major priorities, sequencing logic.

Minimum structure:
- Purpose
- Scope
- Time horizon
- Strategic goals
- Priority themes
- Explicit non-goals
- Dependencies and risks
- Planned waves
- Success measures

Quality standard:
- outcome-oriented, not a feature dump
- clearly prioritized
- contains explicit non-goals
- tied to concepts and business intent
- avoids sprint or ticket detail

Copilot authoring rules:
- do not generate unordered wish lists
- always state why a priority exists
- always separate goals from non-goals
- always show the intended sequence of waves

Copilot review checks:
- Are priorities clearly ranked?
- Are non-goals explicit?
- Does each major priority have a rationale?
- Is the document free of sprint-level implementation detail?

### 6.2 `wave`

Purpose: A coherent medium-range delivery increment.

Minimum structure:
- Purpose
- Scope
- Outcome statement
- Included use cases
- Included features
- Relevant concepts
- Planned sprints
- Dependencies
- Risks
- Exit criteria

Quality standard:
- groups a coherent outcome rather than unrelated tasks
- clearly tied to use cases and features
- makes sequencing and dependencies explicit
- contains observable exit criteria

Copilot authoring rules:
- each wave must name the use cases it advances
- each wave must contain exit criteria
- each wave must explain why the bundled items belong together

Copilot review checks:
- Is the wave coherent?
- Are exit criteria observable?
- Are included sprints aligned with the wave outcome?
- Are dependencies and risks explicit?

### 6.3 `sprint`

Purpose: A short-horizon implementation unit with explicit test and acceptance scope.

Minimum structure:
- Purpose
- Scope
- Sprint goal
- Included use cases
- Included features
- Included tickets
- Test impact
- Risks and blockers
- Non-goals
- Acceptance criteria
- Review outcome

Quality standard:
- scope is realistic and bounded
- every item contributes to the sprint goal
- test impact is explicit
- non-goals prevent silent scope creep
- acceptance criteria are testable

Copilot authoring rules:
- do not create a sprint without linked use cases
- always include test impact
- always include non-goals
- flag overloaded sprints

Copilot review checks:
- Is sprint scope realistically bounded?
- Does every ticket contribute to the sprint goal?
- Are test impacts stated?
- Are acceptance criteria verifiable?

### 6.4 `ticket`

Purpose: The smallest tracked unit of implementation, decision, fix, or polish.

Minimum structure:
- Purpose
- Context
- Upstream links
- Concrete change
- Acceptance criteria
- Test approach
- Risks or open points
- Status
- Result note

Allowed status values:
- `proposed`
- `planned`
- `in-progress`
- `blocked`
- `done`

Quality standard:
- small enough to complete inside one sprint
- one primary objective
- acceptance criteria are observable
- test approach is explicit
- upstream trace links are present

Copilot authoring rules:
- never create a ticket without acceptance criteria
- never create a ticket without a test approach
- split oversized tickets
- for UI tickets, include wording, states, and interaction flow expectations

Copilot review checks:
- Is the ticket too broad?
- Are acceptance criteria testable?
- Is the test approach concrete?
- Is the upstream context sufficient?

### 6.5 `usecase`

Purpose: Canonical target behavior with implementation and test relevance.

Minimum structure:
- ID
- Purpose
- Scope
- Actors or roles
- Preconditions
- Trigger
- Main flow
- Variants and failure cases
- Acceptance criteria
- Test data
- Manual test approach
- Automation approach
- Related concepts
- Related features
- Implementation status

Recommended implementation status values:
- `proposed`
- `planned`
- `in implementation`
- `implemented`
- `manually verified`
- `automation partial`
- `automation complete`
- `polished`

Quality standard:
- describes observable behavior, not internal design only
- test path is explicit
- trace links to concept and feature level exist
- status reflects actual implementation maturity

Copilot authoring rules:
- always include a test path
- always include test data expectations
- always write acceptance criteria as observable outcomes

Copilot review checks:
- Is the behavior concrete and testable?
- Are failure cases included where relevant?
- Is implementation status evidence-based?

### 6.6 `feature`

Purpose: User-visible functional unit derived from implemented or planned behavior.

Definition: A feature is a user-visible capability slice. It is not a scenario definition and not an implementation package.

Minimum structure:
- Purpose
- User value
- Activation or access path
- Main interactions
- Dependencies
- Related use cases
- Inspection focus
- Polish opportunities
- Status

Quality standard:
- written from user perspective
- not sprint-centric
- distinct from use-case scenario logic
- clear inspection and polish focus
- linked to real behavior and implementation

Copilot authoring rules:
- describe what the user experiences
- avoid backend-only framing unless user impact depends on it
- include manual inspection guidance

Copilot review checks:
- Is the feature described from user perspective?
- Is it clearly distinct from a sprint or a ticket?
- Are inspection points specific?

### 6.7 `polish`

Purpose: Continuous manual refinement of UX, wording, states, consistency, and perceived quality.

Minimum structure:
- Purpose
- Scope
- Input sources
- Review rhythm
- Classification of polish items
- Relationship to tickets and features
- Rolling ticket rule
- Exit signals

Quality standard:
- treated as an ongoing quality stream, not leftover work
- grounded in inspection, usage, comparison, or best practices
- distinguishes small polish actions from structural product changes

Copilot authoring rules:
- classify whether an item belongs in rolling polish or needs a dedicated ticket
- tie polish items to a feature or use context

Copilot review checks:
- Is this polish or a hidden feature request?
- Is the owning feature identified?
- Should the item stay in rolling polish or become a normal ticket?

### 6.8 `changelog`

Purpose: Historical record of meaningful product and document-space changes.

Minimum structure:
- Date
- Change type
- Scope
- Summary
- Related artifacts
- Validation note when relevant

Recommended change types:
- `added`
- `changed`
- `improved`
- `fixed`
- `removed`
- `polish`

Quality standard:
- records actual changes, not plans
- understandable without opening ten other files
- includes scope and linkage

Copilot authoring rules:
- only log completed changes
- summarize impact, not implementation minutiae
- include related artifacts when known

Copilot review checks:
- Does this describe a completed change?
- Is the impact understandable?
- Is the scope clear?

### 6.9 `best-practices`

Purpose: Curated external references that inform product and delivery quality.

Minimum structure:
- Source
- Observed pattern
- Why it is strong
- Transferability
- Recommendation
- Related artifacts

Quality standard:
- curated, not a dumping ground
- explains why a practice matters
- states how it should influence local decisions

### 6.10 `competitor` and `competition-landscape`

Purpose: Structured competitor intelligence that influences product shaping.

Minimum structure for per-competitor documents:
- Product
- Target user
- Relevant capabilities
- Strengths
- Weaknesses
- UX observations
- Governance or enterprise observations
- Implications for our product

Quality standard:
- comparative and decision-oriented
- updated over time
- clearly separates observed facts from interpretation

### 6.11 `concept-agentcenter` and `concept-workbench`

Purpose: Product-specific deep dives that describe product-local object models, UX logic, and product-specific flows once the cross-product foundation is stable enough to justify separate deep-dive documents.

Working rule:
- These documents are optional in early phases.
- They should only be created when product-specific depth can no longer be expressed cleanly through thematic detail concepts.

## 7. Quality Gates Across the Delivery Model

The delivery model uses four shared quality gates.

1. Traceability gate: upstream and downstream links are present.
2. Testability gate: acceptance and verification are explicit.
3. Scope gate: the artifact is not overloaded or under-specified.
4. Evidence gate: claimed completion must be backed by implementation, tests, or review evidence.

These gates apply at different levels:
- `roadmap`: priority clarity and strategic rationale
- `wave`: coherent outcome and exit criteria
- `sprint`: bounded scope and test impact
- `ticket`: observable acceptance and concrete validation

For concepts, these gates are necessary but not sufficient. Concepts must also pass the mandatory concept QA checklist defined in [concept-detail-delivery-model-and-documentation-grammar.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-delivery-model-and-documentation-grammar.md#L32).

## 8. Recommended File Layout

The target document room should use thematic top-level folders so each artifact family stays easy to scan and extend.

Recommended folders:
- `docs/concepts/` for roof and detail concepts
- `docs/usecases/` for the catalog and per-usecase detail files
- `docs/delivery/` for roadmap, waves, sprints, tickets, features, polish, and changelog
- `docs/reference/` for decision-support material such as best practices and competition analysis
- `docs/appendix/` for glossary and non-normative supporting context

Typical file allocation:
- `docs/concepts/concept-agentcenter-workbench.md`
- `docs/concepts/concept-detail-*.md`
- `docs/usecases/usecases.md`
- `docs/usecases/usecase-*.md`
- `docs/delivery/roadmap.md`
- `docs/delivery/wave.md`
- `docs/delivery/sprint.md`
- `docs/delivery/ticket.md`
- `docs/delivery/features.md`
- `docs/delivery/polish.md`
- `docs/delivery/changelog.md`
- `docs/reference/best-practices.md`
- `docs/reference/competition-landscape.md`
- `docs/appendix/appendix-*.md`

## 9. Migration Rule From Legacy Documents

When content is migrated from predecessor documents, it must be classified as one of four actions:
- adopt
- adapt
- rebuild
- retire

No migrated content should be copied into the new document room without assigning one of these actions.

## 10. Open Questions

- Should the `docs/delivery/` area later split into per-wave or per-release subfolders once execution volume increases?
- Should use cases stay in one catalog plus per-use-case files, or become per-domain catalogs?
- Which minimal evidence format should be required to mark a ticket or sprint as done?