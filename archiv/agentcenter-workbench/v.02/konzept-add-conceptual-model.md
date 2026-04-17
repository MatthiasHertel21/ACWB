# Conceptual Model

> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: cross-product

Full definitions for all canonical terms used across AgentCenter and Workbench. The brief summaries in the root concept are derived from this document. For quick reference see: [konzept-add-glossary.md](konzept-add-glossary.md)

---

## Core Entities

### Agent

A governed, managed AI capability unit in AgentCenter. An agent defines its behavior through configuration — model policy, knowledge references, autonomy profile, tool access, and commercial metadata. Agents do not carry freeform executable logic. Their lifecycle (draft, validated, published, deprecated) is fully managed in AgentCenter. Agents may consume Organization Knowledge but hold their own learned state in Agent Knowledge. Agents are the primary unit of reusable AI capability in the enterprise.

### Assistant

The user-facing intelligence layer in Workbench. The assistant interprets user goals or intent, assembles relevant context, orchestrates working steps within the session or project, and — when governed capability is needed — delegates execution to AgentCenter via the Capability Concierge. The assistant must be fully useful in standalone mode even without AgentCenter connectivity. The assistant is not an agent in the AgentCenter sense: it does not have a governed lifecycle, it is not reusable enterprise infrastructure, and it should not be directly visible to ordinary users as a technical construct.

### Capability Concierge

The policy-first execution mediator inside AgentCenter. When the assistant requests execution of a governed capability, the Capability Concierge applies decisions in strict order:

1. **Hard policy gates** — deterministic rule checks (compliance, license, security posture, entitlements). Any failing gate rejects the candidate without further evaluation.
2. **Scoring** — lightweight multi-criteria scoring among policy-compliant candidates (capability fit, cost envelope, domain alignment, quality signals). Scoring never overrides policy.
3. **Selection and explanation** — the selected candidate is returned with a machine-readable explanation. Every selection outcome must be auditable and explainable.

The Capability Concierge is not a search or recommendation engine. It is a governed selection gate.

### Domainpack

An app-neutral, versioned configuration and context container. A Domainpack holds: terminology conventions, domain-specific prompt structure and guardrails, output format specifications, agent binding defaults, and domain-relevant knowledge references. It does **not** contain executable rules or behavior logic. Domainpacks act as the bridge between organizational domain knowledge and specific AI capability configuration without encoding domain-specific policy as executable code. Owned and governed in AgentCenter. Consumable by any product or agent with an appropriate runtime contract.

---

## Knowledge Types

### Organization Knowledge

Institutional, reference-quality knowledge accessible across agents and workflows. Curated and managed by Domain Owners in AgentCenter. Organization Knowledge represents stable domain understanding: terminology, reference data, process conventions, regulatory context, and canonical factual knowledge relevant to the enterprise. It is distinct from execution-specific agent knowledge. Workbench may consume Organization Knowledge where explicitly permitted by domain policy.

### Agent Knowledge

Execution-specific, agent-scoped learned state accumulated through governed learning paths. Agent Knowledge is tied to a specific agent's execution history and quality feedback cycles. It is not general organizational knowledge and should not be treated as such. Workbench cannot consume Agent Knowledge directly: all learning flows route through AgentCenter's governed learning model.

### Project Knowledge

Operational context built and owned within Workbench projects, sessions, and graphs. Project Knowledge includes: documents and files in scope, graph-organized research, session history, working drafts, annotations, and collaboration context. It is not persistent enterprise infrastructure. It lives in Workbench. It is referenced by learning envelopes and promotion candidates but is never transferred wholesale to AgentCenter.

---

## Learning and Promotion

### Learning Envelope

A governed, scoped data package created by Workbench containing: input/output signal samples from a session or project, context metadata (agent used, domainpack used, scope, timestamps), and explicit quality signals where provided by users. The Learning Envelope is transmitted to AgentCenter via a defined API contract. It enables the AgentCenter learning model to incorporate Workbench execution and quality signals without Workbench taking ownership of agent knowledge state or learning governance. The envelope boundary is the data ownership boundary: what is in the envelope is transferred; what remains in Workbench is not.

### Promotion Candidate

A pattern, prompt, workflow, or agent configuration identified in Workbench as potentially reusable across projects or users. Promotion candidates are created through a structured intake process, not freeform text submission. The intake includes: candidate type, description, context, quality evidence, and submitter metadata. Review routing is type-based: different candidate types route to different reviewer pools. Promotion behavior is configurable per asset class by the responsible owner: auto-promotion (low-risk types), manual review required, or hybrid (signal-assisted with human confirmation). No promotion crosses the boundary without appropriate authorization.

### Two-Speed Learning

The learning model operates at two speeds:

- **Fast adaptation (live):** Low-risk, bounded adaptation within defined policy envelopes. Examples: rephrasing style, tone adjustments, formatting defaults within a domainpack scope. No promotion required. Bounded by policy.
- **Slow adaptation (promotion):** Material changes to agent behavior, knowledge, or capability configuration. Requires structured promotion candidate, intake, review, and explicit approval. Creates a new versioned artifact in AgentCenter.

The boundary between fast and slow is defined by the policy classification of the change type, not by the magnitude of the change alone.

---

## Structural Concepts

### Delivery Grammar

The shared artifact-and-output system that spans both products. Delivery Grammar defines: output types (e.g., brief, analysis, report, plan, decision), artifact scoping rules, versioning conventions, review and approval flow structures, and how artifacts relate to projects and agents. Delivery Grammar is the conceptual layer that makes Workbench deliverables legible to AgentCenter governance and promotion systems.

For full documentation of the Delivery Grammar: [konzept-add-documentation-structure.md](konzept-add-documentation-structure.md)

### Autonomy Profile

A structured declaration on an Agent defining: which task types the agent may execute autonomously, which require human confirmation, which require human review of output, and which are blocked entirely. The autonomy profile interacts with HITL (human-in-the-loop) configuration at the Workbench level. AgentCenter owns the autonomy profile definition; Workbench owns the user-facing HITL interaction.

---

## Relationship Map

```
AgentCenter                       Workbench
───────────────────────────────   ─────────────────────────────────────
Managed Agents                    Assistant
  └── Agent Knowledge               └── Project Knowledge
  └── Autonomy Profile            Projects / Sessions / Graphs
Organization Knowledge            Deliverables
Domainpacks ──────────────────────→ consumed by
  └── Terminology                 Promotion Candidates ──────────────→ intake
  └── Prompt structure            Learning Envelopes ────────────────→ via API
  └── Output definitions          HITL Moments
Capability Concierge ←────────────── execution requests from Assistant
  └── Policy gates
  └── Scoring
Commercial Control
  └── exposed as cost signals ──→ to Workbench
```
