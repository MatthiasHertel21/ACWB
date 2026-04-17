# Documentation Structure and Delivery Grammar

> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: cross-product

Defines the delivery grammar — the shared artifact and output system — and the documentation structure used across both products.

---

## Delivery Grammar

The Delivery Grammar is the canonical output type system shared across AgentCenter and Workbench. It defines what a "deliverable" is, how outputs are scoped, how they are versioned, and how they flow through review.

### Output Types

The following output types form the core of the Delivery Grammar:

| Output Type | Description | Primary Home |
|---|---|---|
| Brief | Short-form analytical or informational output, typically one to two pages | Workbench |
| Analysis | Structured analytical work: framing, evidence, interpretation, conclusion | Workbench |
| Report | Multi-section formal document, reviewable, approvable | Workbench |
| Plan | Action-oriented output with objectives, steps, timeline, owners | Workbench |
| Decision | Structured decision record: options, criteria, recommendation, rationale | Workbench |
| Specification | Technical or functional definition document | Workbench |
| Agent Configuration | Governed configuration artifact for a managed agent | AgentCenter |
| Domainpack | Versioned domain configuration and context container | AgentCenter |
| Promotion Record | Structured record of a reviewed and approved promotion event | AgentCenter |

Additional output types may be defined by domain through domainpack extension.

### Artifact Scoping Rules

- Every artifact has a canonical scope: personal, project, team, organization, or governed
- Personal and project-scoped artifacts live in Workbench
- Organization-scoped and governed artifacts live in AgentCenter
- Promotion moves a pattern from project or personal scope into organization or governed scope

### Versioning Conventions

- All organization-scoped and governed artifacts are versioned semantically (major.minor.patch)
- Major changes require re-review; minor and patch changes may be auto-approved based on asset class policy
- Workbench deliverables are not versioned by default — they are working documents unless explicitly promoted or locked

### Review and Approval Flow

- Governed artifacts require at least one reviewer from the appropriate reviewer pool
- Review assignments are configurable per artifact type
- Approval is recorded with reviewer identity, timestamp, and rationale
- All review events are audit-logged

---

## Concept Document Structure

This document hierarchy itself follows a documentation structure:

| Document Type | Purpose | Naming Convention |
|---|---|---|
| Root concept | Platform-level hub, 5 pages, links to all child docs | `konzept-add-<platform>.md` |
| Extracted detail | Full content extracted from root for a specific topic | `konzept-add-<topic>.md` |
| Planned stub | Planned future concept, scope and open questions defined | `konzept-add-<topic>.md` |

### Concept Document Sections

Concept documents use a shared metadata and section pattern, but not every document type needs the same full outline:

1. **Common metadata** — parent concept and scope are declared in the document header
2. **Core Content** — the actual definitions, flows, decisions, or requirements
3. **Open Questions** — required for planned stubs, optional for extracted detail documents
4. **Dependencies** — required for planned stubs, optional for extracted detail documents
5. **Related Documents** — recommended when a document has meaningful child, sibling, or successor references beyond the parent link

By document type:

- **Root concept** — compact platform summary plus related-document index
- **Extracted detail** — header metadata plus topic content; open questions and dependencies added only when needed
- **Planned stub** — purpose, areas to define, open questions, and dependencies are mandatory; related documents are optional when parent and dependencies already make navigation clear

### Document Status Markers

- *(no marker)* — approved, stable content
- *stub* — scope and open questions defined, content to be elaborated
- *draft* — in-progress, not yet approved
- *superseded* — replaced by a newer document (link to replacement)
