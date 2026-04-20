# Concept Add: System Object Model

Status: draft
Scope: cross-product
Source of Truth For: canonical object categories across Workbench and AgentCenter, ownership of core persistent objects, relationship rules between operational work, reviewable knowledge, and governed capability
Out of Scope: final storage schema, API field-level contracts, graph database design, final event payload taxonomy, final screen implementation
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)
- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-add-project-centric-workspace.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-centric-workspace.md)
Related Artifacts:
- [spike-brief.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/spike-brief.md)
- [step-01-project-context-core.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-01-project-context-core.md)
- [step-02-claim-function-probe.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-02-claim-function-probe.md)
- [step-03-chat-to-artifact-generation.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-03-chat-to-artifact-generation.md)
- [usecase-uc19-cross-source-research-synthesis.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc19-cross-source-research-synthesis.md)
- [usecase-uc20-meeting-capture-to-structured-project-update.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc20-meeting-capture-to-structured-project-update.md)
- [usecase-uc21-automation-escalation-from-lightweight-flow-to-governed-execution.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc21-automation-escalation-from-lightweight-flow-to-governed-execution.md)
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## 1. Purpose

This document defines the canonical object model for the combined AgentCenter and Workbench system.

Its purpose is to stabilize the system around a small set of persistent objects with explicit ownership, rather than allowing UX surfaces, API contracts, and governance logic to evolve from local feature assumptions.

The object model must be strong enough to support:
- Workbench daily work
- governed cross-product execution
- artifact traceability
- review and approval flows
- reusable learning and promotion
- later inspection projections such as graphs or lineage views

## 2. Core Thesis

The system should begin from a small number of canonical objects and treat many visible surfaces as views, threads, or projections on top of those objects.

The most important spike lesson is that project-centered work is the stable core.

The current spike does not validate a graph-first or workspace-first interaction model. It validates a project-centered flow with:
- a Project as the main operational container
- a Work Session as the canonical working conversation object, surfaced in Exploration Mode as a Thought Stream
- Context Items as the bounded evidence pool
- optional Findings or Claims as inspectable intermediate structure
- Artifacts as durable outputs

The canonical system object model should preserve that shape.

## 3. Design Principles

1. Canonical objects must reflect real work behavior, not technical storage convenience.
2. Ownership must be explicit. Workbench owns operational work objects; AgentCenter owns reusable governed capability objects.
3. Views are not automatically objects. Graphs, dashboards, and work surfaces may be derived projections.
4. Optional interpretive layers such as Findings or Claims must remain subordinate to source and artifact objects.
5. Deliverables should not require a second parallel object tree when an Artifact lifecycle or Artifact type is sufficient.
6. Review and approval must be modeled as explicit objects, not as hidden status flags scattered across unrelated records.
7. Execution and learning traces must be reconstructible from stable objects and references.
8. Spike-local shortcuts must inform the model, but must not be copied into the canonical model without restatement.

## 3.1 Reference-Informed Implications

Recent comparative best-practice extraction reinforces several directions that are already compatible with this object model and should therefore be treated as strengthening evidence rather than as a reason to widen the object set.

- cross-source research synthesis supports Context Package as a first-class trace object and Artifact as the durable output boundary
- meeting capture to structured project update supports Context Item as the intake baseline and Goal, Artifact, and Review Task as the right target objects for accepted structure
- automation escalation supports keeping lightweight operational work in Workbench while using Context Package, Execution Envelope, Result Package, and Execution Lineage Record for governed transition paths

These implications support a lean object model with stronger trace objects and clearer transitions, not a broader set of baseline top-level objects.

## 4. Object Categories

The canonical object set is split into four categories:

1. Workbench operational work objects
2. reviewable knowledge and control objects
3. cross-product execution and lineage objects
4. AgentCenter governed capability objects

The categories are intentionally distinct because they differ in ownership, lifecycle, and governance sensitivity.

## 5. Workbench Operational Work Objects

### 5.1 Workspace

A Workspace is the top-level Workbench working scope for one user inside one tenant or bounded collaboration scope.

Its purpose is not to replace the Project as the primary work object. Its purpose is to hold:
- Project index and recent work
- Shared Context library access
- personal or team work preferences
- recent Sessions, Artifacts, and review tasks

The Workspace is a navigation and containment object. It is not the source of truth for reusable governed capability.

### 5.2 Project

A Project is the primary operational container for one concrete initiative, problem, or delivery stream.

It is the central object for Workbench daily work.

A Project may contain or reference:
- Work Sessions
- Context Items
- Goals
- Artifacts
- Findings or Claims derived inside the project scope
- attached Shared Contexts
- explicit linked-project references where allowed

The spike strongly supports Project as the primary work object. The canonical model should retain that priority.

### 5.3 Work Session

A Work Session is the persistent conversational or iterative working thread inside a Project.

In the current spike, the concrete form is a Thought Stream. That spike result should influence the canonical model directly:
- `Work Session` is the canonical object name
- `Thought Stream` is the primary Exploration-oriented user-facing label for that object
- `Project Chat`, `Side Thread`, and `Draft Revision Thread` are session roles rather than unrelated object classes

Minimum semantics of a Work Session:
- attached to one Project
- ordered turns or operations
- bounded continuity state such as rolling summary, focus, or pinned fragments
- optional references to Context Packages, Artifacts, Findings, or governed results

This avoids a vague generic `session` object while preserving the spike insight that chat continuity is real and valuable.

The terminology rule should therefore be strict:
- `Work Session` is the canonical system and concept term
- `Thought Stream` is an Exploration-oriented surface label or role expression of a Work Session
- future APIs, contracts, and storage models should not introduce a second canonical object beside Work Session for the same continuity concept

### 5.4 Context Item

A Context Item is the common operational source object inside Workbench.

It should unify the spike's mixed inputs into one durable class with different origins.

Typical origins include:
- file
- pasted text
- screenshot or sketch
- voice or meeting capture
- attached live-source evidence
- promoted excerpt from a Work Session or Artifact

Context Item is preferred over proliferating source-specific object trees because the spike validated one coherent project-item model.

To avoid turning Context Item into an unstructured catch-all object, the canonical model should require a stable facet set rather than a separate object tree.

Recommended minimum facets:
- `origin type`: file, pasted text, live source, promoted excerpt, meeting capture, image-like input
- `persistence level`: ephemeral, project-local durable, or externally referenced
- `mutability`: immutable source, append-only, or user-editable working context
- `trust and authority baseline`: source authority and validation baseline suitable for resolver and claim use
- `versionability`: whether the item is version-tracked, live-referenced, or snapshot-like

These facets should shape retrieval, permissions, lifecycle, and UI affordances without forcing the model into many top-level source objects.

### 5.5 Goal

A Goal is a compact project-local direction or constraint object.

Goals remain local to the Project in the baseline model. They are not reusable governed capability objects.

### 5.6 Artifact

An Artifact is a durable work output created or revised inside Workbench.

Artifacts are first-class operational objects with their own continuity, revision, and basis traceability.

Typical examples:
- concept note
- decision record
- brief
- use-case draft
- policy draft

The spike validates Artifact as a necessary first-class object because chat-to-artifact is materially different from ordinary chat output.

### 5.7 Deliverable

Deliverable is not a separate baseline top-level object.

In the canonical model, a Deliverable should usually be represented as:
- an Artifact with a delivery-oriented type
- or an Artifact in a delivery-ready lifecycle state

This keeps the object model lean while preserving the product language of deliverables.

### 5.8 Shared Context

A Shared Context is a reusable reference package that may be attached across Projects.

It remains a Workbench-consumed object even when its governance may later intersect with AgentCenter-managed assets.

### 5.9 Graph Projection

Graph is not a required baseline source object in wave one.

The spike evidence points in the opposite direction: graph-first interaction is repeatedly out of scope, while graph-style understanding remains potentially useful for inspection.

The canonical stance should therefore be:
- graph is a derived projection over object references and relations
- graph may later be materialized for performance or saved views
- graph is not the primary authoring or ownership object in the baseline system model

## 6. Reviewable Knowledge And Control Objects

### 6.1 Finding or Claim

A Finding or Claim is a reviewable, interpretive statement derived from project evidence, artifact content, or other bounded sources.

The system may use either user-facing label depending on surface:
- `Finding` for simpler review-oriented UX
- `Claim` where evidence and relation semantics are more explicit

Canonical rules:
- it is not source truth by itself
- it must preserve evidence references
- it may carry review state and relation state
- it remains optional in many work paths

The spike supports this subordinate role clearly: claim-aware functions can be valuable, but they must not become the mandatory primary model.

### 6.2 Review Task

A Review Task is an explicit human review object.

It is used when the system requires human judgment on a target such as:
- a Claim or Finding
- an Artifact revision
- a governed execution outcome
- a Learning Event
- a Promotion Candidate

Minimum semantics:
- target reference
- review kind
- required role or entitlement
- status
- decision rationale
- timestamp and reviewer identity

An approval checkpoint should be modeled as a typed Review Task rather than as a separate unrelated pending object. The difference is in `review kind` and required authority, not in a separate task category.

### 6.3 Approval Record

An Approval Record is the durable decision object created when a review produces an approval, rejection, deferral, or escalation result.

Review Task and Approval Record should be distinct:
- Review Task represents pending work
- Approval Record represents completed governance-relevant judgment

When the pending checkpoint is approval-oriented, the Approval Record is the completed decision artifact emitted by that Review Task.

This separation keeps auditability clear.

## 7. Cross-Product Execution And Lineage Objects

### 7.1 Context Package

A Context Package is the effective operation basis assembled for one concrete AI operation.

It is not only a retrieval helper. It is a first-class trace object for:
- chat grounding
- artifact generation or revision
- governed execution input
- later replay or inspection where required

The spike and resolver concepts already support this direction. The canonical object model should acknowledge it explicitly.

Context Package should be treated as:
- ephemeral by default for ordinary low-trace exploratory operations
- optionally persisted when replay, audit, inspection, or durable output traceability require it

When persisted, it should remain a trace object rather than becoming a new durable business object owned like a Project or Artifact.

### 7.2 Execution Envelope

An Execution Envelope is the explicit request object by which Workbench asks AgentCenter for governed capability execution.

It is cross-product by definition and must remain bounded, typed, and auditable.

### 7.3 Result Package

A Result Package is the explicit outcome object returned by AgentCenter to Workbench after governed execution.

It may later be integrated into Workbench objects such as Artifacts or Review Tasks, but it remains its own contract object.

### 7.4 Execution Lineage Record

An Execution Lineage Record is the durable trace object that connects:
- triggering Work Session or user action
- Context Package
- Execution Envelope
- governed Result Package
- resulting Artifact changes, Review Tasks, Learning Events, or Promotion Candidates

This object is necessary because traceability should not depend on reconstructing history from loosely related logs.

The baseline granularity should be:
- one record per governed invocation or other materially auditable cross-product execution event
- references to resulting durable effects when one invocation causes multiple downstream changes

The minimum contents should include:
- lineage record identifier
- triggering action or Work Session reference
- Context Package reference when one exists
- Execution Envelope reference
- selected Capability or governed denial outcome
- Result Package reference or failure outcome reference
- resulting durable-effect references such as Artifact revision, Review Task creation, Learning Event, or Promotion Candidate
- major decision points such as clarification, approval, denial, escalation, or fallback

The record should preserve references and decision links, not uncontrolled copies of full operational state.

### 7.5 Learning Event

A Learning Event is the canonical record of a proposed or applied learning-relevant change.

It may be sourced from:
- explicit correction
- accepted review outcome
- structured post-execution signal
- owner-approved bounded adaptation path

The Learning Event is distinct from the Learning Envelope:
- Learning Event is the canonical system object
- Learning Envelope is one transfer contract by which relevant information crosses into AgentCenter governance flow

The distinction should be interpreted strictly:
- a Learning Event exists inside the system whenever a learning-relevant change proposal, correction, or governed adaptation signal is recorded
- a Learning Envelope exists only when learning-relevant information is transferred across the product boundary for AgentCenter governance and application

### 7.6 Promotion Candidate

A Promotion Candidate is a bounded reusable candidate emerging from operational work.

It is neither an Artifact nor a Capability yet.

It exists to support explicit evaluation of whether an operational pattern should become a governed reusable asset.

## 8. AgentCenter Governed Capability Objects

### 8.1 Capability

A Capability is the primary governed reusable execution object in AgentCenter.

It must be legible in two views:

1. User-facing capability view
This is the view Workbench or governance users understand:
- name
- purpose
- allowed use cases
- trust or maturity level
- major input and output expectations

2. System-facing capability view
This is the executable governed asset composition:
- policy framing
- execution contract
- domainpack dependencies
- model or tool routing constraints
- permitted learning rights
- promotion rights and owner controls

The canonical model should keep these two views tied to one Capability object rather than splitting them into unrelated UX and runtime entities.

Every Capability should also expose a minimal stable interface sufficient for selection, governance, and contract design.

Recommended minimum stable interface:
- input contract class
- output contract class
- allowed context classes
- governing policy and entitlement constraints
- cost class
- latency class
- maturity level and approval mode

This is not yet a field-level API schema. It is the minimum concept-level structure that prevents Capability from becoming a vague container for everything executable.

### 8.2 Domainpack

A Domainpack is a governed reusable domain framing object consumed by one or more Capabilities and surfaced selectively in Workbench.

It is not itself an executable Capability.

### 8.3 Capability Knowledge

Capability Knowledge is reusable or execution-attached knowledge governed in AgentCenter for one Capability or asset class.

It must remain separate from Workbench operational work state.

## 9. Relationship And Ownership Rules

The core ownership rules are:

1. Workbench owns Workspace, Project, Work Session, Context Item, Goal, Artifact, Shared Context attachment state, and local Findings or Claims.
2. AgentCenter owns Capability, Domainpack, Capability Knowledge, policy truth, learning governance, and promotion governance.
3. Cross-product contract objects such as Execution Envelope, Result Package, and Learning Envelope do not transfer object ownership by themselves.
4. Review Task and Approval Record may be created in either product surface, but their authority must trace back to the owning policy domain.
5. Graph views, dashboards, and indexes may be persisted as projections, but they do not replace the canonical source objects.

## 10. Spike-Informed Baseline Decisions

The current spike should influence the canonical model in the following explicit ways.

### 10.1 Project-first over graph-first

The spike validates project-centered work and explicitly excludes graph as a required primary surface.

The canonical object model should therefore treat Project as primary and Graph as projection.

### 10.2 One common source object

The spike validates one shared `ProjectItem` model across file and clipboard inputs.

The canonical model should therefore keep Context Item as the shared operational source object rather than splitting file, note, clip, and evidence into parallel primary classes.

### 10.3 Session continuity is real

The spike validates continuity state such as rolling summary, focus, pinned fragments, and pattern hints.

The canonical model should therefore define Work Session as a real persistent object rather than treating conversations as disposable transport.

### 10.4 Interpretive layers must stay optional

The spike treats claim-aware behavior as valuable but risky. Claim functions are tested because they may help, not because all work must pass through them.

The canonical model should preserve that optionality.

### 10.5 Artifact deserves first-class status

The spike validates that durable structured output is materially different from chat text.

The canonical model should therefore keep Artifact as a first-class object and treat deliverability as an Artifact concern rather than a separate parallel hierarchy.

## 11. Consequences For Product And Delivery

1. Future UX work should name which canonical object a surface creates, edits, reviews, or projects.
2. API and contract work should avoid introducing new top-level business objects when an existing canonical object plus lifecycle or role is sufficient.
3. Governance and routing concepts should attach their rules to Review Task, Approval Record, Capability, Learning Event, and Execution Lineage Record rather than inventing feature-local trace semantics.
4. Graph, dashboard, and search surfaces should be justified as projections over the canonical object model.
5. The next detail concepts should sharpen capability routing, ambiguity handling, and lineage semantics using this object set.

## 12. Open Questions

- Should Shared Context remain a pure Workbench object in wave one, or should some classes later become AgentCenter-governed assets with Workbench attachment semantics?
- Which operations require a persisted Execution Lineage Record in wave one, and which may rely on lighter trace records?
- Which API and UX naming rules should make the Work Session versus Thought Stream distinction explicit without reintroducing a second canonical continuity object?
- Which Artifact lifecycle states are enough to represent delivery readiness without introducing a separate Deliverable object?