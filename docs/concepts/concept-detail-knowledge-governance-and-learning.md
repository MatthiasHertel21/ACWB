# Concept Detail: Knowledge Governance and Learning

## 1. Purpose

This document defines how reusable and operational knowledge is classified, owned, governed, learned from, and promoted across AgentCenter and Workbench.

This document is the source of truth for:
- knowledge classes and ownership boundaries
- knowledge movement between Workbench and AgentCenter
- learning envelopes
- promotion candidates and governed promotion
- adaptation modes and review thresholds

## 2. Knowledge Classes

The system distinguishes four primary classes of knowledge.

### 2.1 Organization Knowledge

Organization Knowledge is reusable institutional knowledge. It belongs to AgentCenter, is governed by Domain Owners, and can be consumed by governed capabilities and by Workbench where access is allowed. This knowledge is versioned, curated, and intended for reuse across multiple work contexts.

### 2.2 Agent Knowledge

Agent Knowledge is execution-specific learned state attached to a governed capability. It belongs to AgentCenter, is governed by Capability Owners, and must not be treated as general organizational knowledge. It may affect routing preferences, correction memory, bounded behavior adaptation, and performance improvements for the governed capability it belongs to.

### 2.3 Project Knowledge

Project Knowledge is work-context knowledge generated or organized inside Workbench projects, work sessions, context items, artifacts, and derived inspection views such as graphs. It belongs to Workbench and remains operational by default. It does not become reusable enterprise knowledge unless it is explicitly elevated through governed promotion.

### 2.4 Personal Working Context

Personal Working Context contains user-specific sources, context, and task framing used in Workbench. It is the most protected class by default and must not be harvested into reusable knowledge without explicit governed pathways.

## 3. Ownership Boundary

The core rule is simple: Workbench owns work context; AgentCenter owns reusable governed knowledge.

That means:
- Workbench can produce candidates, summaries, and learning signals
- AgentCenter decides whether a reusable asset is created, updated, or rejected
- ownership does not cross the product boundary implicitly

## 4. Domainpacks and Output Definitions

Domainpacks are app-neutral knowledge and guidance packages. Their governance home is AgentCenter, but they are consumed in both applications. They provide terminology, context scaffolding, output expectations, and capability guidance. They do not enforce runtime behavior directly.

Output definitions are governed reusable structures describing canonical output expectations. AgentCenter owns their canonical definition. Workbench operationalizes them in artifacts and active work.

## 5. Learning Envelope

The Learning Envelope is the contract by which Workbench sends reusable learning input to AgentCenter without surrendering ownership of operational work.

A valid learning envelope should contain:
- bounded context relevant to the learning event
- produced result or result fragment
- user correction or review signal when present
- classification of the learning event
- risk and sensitivity framing
- traceability back to the originating work event

The learning envelope must be minimal, auditable, and policy-bound. It must not behave like unrestricted workspace scraping.

Allowed content schema for a learning envelope:
- user-selected fragments relevant to the learning event
- result snippets or summaries explicitly tied to the learning event
- explicit user correction, rating, or review signal when present
- task-intent summary needed to interpret the correction
- risk, sensitivity, and traceability metadata

Prohibited content for a learning envelope:
- raw chat history by default
- full thought-stream state
- full project state or workspace state
- background clipboard residue not explicitly selected for transfer
- personal working context not explicitly elevated through a governed pathway

AgentCenter must reject learning envelopes that contain prohibited content classes or that cannot be explained as minimal, event-bounded transfer.

## 6. Promotion Candidate Model

Promotion Candidates are reusable candidates emerging from Workbench activity. They may include:
- knowledge fragments
- templates
- workflow blueprints
- output patterns
- local assistant patterns
- candidate agent specifications

They are not governed assets when created. They only become governed assets through an explicit governed promotion path.

Workbench-originated Promotion Candidates must be created only through explicit user action. Exploration material must never become a Promotion Candidate automatically.

In wave one, Workbench-originated Promotion Candidates must not become governed assets through automatic cross-product promotion.

## 7. Adaptation Model

The platform uses a two-speed adaptation model.

### 7.1 Low-risk adaptation

Low-risk changes may be applied with low friction when the relevant policy class allows it. These updates improve live quality without waiting for heavy governance review.

Examples:
- minor routing preference adjustments
- bounded correction memory improvements
- low-risk recommendation tuning

### 7.2 Promotion-required adaptation

Material changes require explicit promotion or review before they become part of reusable governed capability.

Examples:
- new reusable templates
- changed governance-sensitive instructions
- altered capability boundaries
- risky or domain-sensitive behavioral shifts

### 7.3 Risk-class to Adaptation-right Mapping

Adaptation rights are determined by the risk class of the learning event as defined in the governance policy concept.

- **Low-risk bounded** → live adaptation permitted within defined variance tolerance; no owner approval required per individual event.
- **Medium-risk** → adaptation only via explicit learning envelope with owner approval before taking effect.
- **High-risk or governance-sensitive** → promotion review mandatory before any behavioral change takes effect.
- **Disallowed** → no adaptation, no learning transfer, incident logging required.

This mapping is applied per asset class and is owner-configurable within each class. It does not override hard policy gates.

In wave one, automatic live adaptation is permitted only for L3 agents on low-risk bounded asset classes. Eligible types include minor agent correction memory updates and bounded routing preference adjustments. New templates, workflow blueprints, agent specifications, and governance-sensitive instructions require explicit promotion review regardless of risk class in wave one.

## 8. Promotion Modes

Promotion behavior is owner-configurable per asset class.

Allowed modes:
- fully automatic for low-risk classes
- fully manual for sensitive classes
- hybrid, where low-risk changes promote automatically and material changes require review

No automatic cross-product promotion is allowed without owner authorization.
No Workbench-originated Promotion Candidate may be promoted into a governed reusable asset without explicit review or other explicit owner-approved governance action.

## 9. Governance Rules

1. Every reusable asset class needs a defined owner.
2. Every learning event must be classifiable as low-risk, material, or disallowed.
3. Every effective reusable change must be auditable and reversible.
4. Personal and project context stay protected unless explicitly elevated through governed pathways.
5. Domainpacks remain recommendations and context containers, not runtime policy controllers.

## 10. Open Questions

- What exact risk taxonomy should distinguish low-risk from material learning changes? → resolved: see section 7.3 for the direct risk-class to adaptation-right mapping.
- Which asset classes are eligible for automatic promotion in early waves? → resolved: in wave one, only L3 agents on low-risk bounded asset classes (minor correction memory and routing preference adjustments). Templates, workflow blueprints, agent specifications, and governance-sensitive instructions require explicit promotion review in wave one regardless of risk class.
- How fine-grained should reversibility and rollback be at the reusable asset level?