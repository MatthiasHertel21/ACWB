# Concept Add: SME Persona and Solo Governance Mode

Status: draft
Scope: cross-product
Source of Truth For: SME operating assumptions, solo governance mode, resource-constrained adoption model
Out of Scope: pricing, sales collateral, per-country legal analysis, implementation-level onboarding flows
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-human-ai-teaming.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-human-ai-teaming.md)
- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md)
- [concept-detail-architecture-and-technology-baseline.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-architecture-and-technology-baseline.md)
Related Artifacts:
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)
- [wave.md](/home/ga/fb1/agentcenter/docs/delivery/wave.md)
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## 1. Purpose

This document adds the missing SME operating layer to the AgentCenter and Workbench system. It defines how the product should be understood, configured, and adopted when the target customer is a resource-constrained European mid-market organization rather than a large enterprise with specialized governance roles.

The goal is not to weaken governance. The goal is to make governance operable when one person may simultaneously be buyer, admin, domain lead, and first power user.

## 2. Core Thesis

The product thesis remains unchanged: separate the engagement layer from the governance layer.

What changes for the SME segment is the operating model around that thesis.

In many European mid-market organizations, the structural constraint is not lack of AI need. It is lack of organizational specialization. The same person may hold the practical responsibilities that, in larger enterprises, would be distributed across Capability Owner, Domain Owner, AI Operations Steward, IT lead, and first internal champion.

Therefore the SME version of the system must optimize for operable governance, not maximal governance workflow richness.

## 3. SME Anchor Persona

This concept uses one anchor persona to pressure-test design decisions.

**Name:** Operational AI Lead

**Typical environment:**
- 50 to 500 employees
- no dedicated AI platform team
- one small IT function or external IT partner
- strong process ownership in a handful of business domains
- high sensitivity to data protection, vendor trust, and implementation effort

**Typical role combination:**
- first buyer or evaluator of the system
- initial Workbench power user
- de facto Capability Owner for early reusable patterns
- de facto approver for low-risk governance settings
- internal evangelist responsible for proving time-to-value quickly

**Primary success criteria:**
- first useful result on day one
- first reusable pattern within the first weeks
- no mandatory platform team to operate the system
- no governance design work before visible user value exists

**Primary fears:**
- hidden implementation overhead
- unclear data handling
- a role model that assumes staff they do not have
- a platform that is powerful in theory but inert in daily work

## 4. SME Design Implications

The SME persona changes several product assumptions.

### 4.1 Roles must collapse safely

In SMEs, multiple governance responsibilities may be temporarily held by one accountable operator. The system must allow this without pretending that a full enterprise governance organization exists.

### 4.2 Time-to-value outranks workflow richness

Default setup must favor guided configuration, policy templates, and bounded defaults over highly expressive governance design. The first productive Workbench user matters more than early workflow completeness in AgentCenter.

### 4.3 Governance must be legible

Governance cannot rely on specialist interpretation. Approval reasons, policy denials, learning paths, and promotion consequences must be understandable by a generalist operator.

### 4.4 Integration strategy must start narrow

The first SME deployment cannot assume broad enterprise integration depth. The system must produce clear value with a small set of high-leverage inputs before deeper ERP or line-of-business integration exists.

## 5. Solo Governance Mode

Solo Governance Mode is the default operating model for resource-constrained organizations during initial adoption.

It does not remove governance. It compresses governance into a smaller, operable surface with stricter defaults.

### 5.1 Principles

- one named accountable operator may hold Capability Owner, Domain Owner, and AI Operations Steward responsibilities during initial deployment
- default maturity levels are conservative: L1 and L2 first, L3 only after evidence exists
- policy templates are preconfigured and editable, not designed from scratch
- promotion remains explicit; automatic promotion is disabled by default
- all high-risk behavior still requires human review; Solo Governance Mode is not a shortcut around control

### 5.2 What changes in product behavior

- setup asks for one accountable operator first, not a multi-role governance team
- AgentCenter surfaces a simplified governance cockpit focused on approval queue, policy template selection, and promotion review
- Workbench explains governed invocation outcomes in plain operational language
- onboarding prioritizes one domainpack, one team, and one repeatable workflow before broader rollout

### 5.3 Upgrade path

Solo Governance Mode is a starting mode, not a permanent ceiling.

As adoption grows, responsibilities may be split into distinct roles without changing the core product model. The system must support this expansion cleanly:

- one operator becomes several named owners
- policy templates become more customized
- L3 usage expands with evidence and review discipline
- domainpack ownership becomes distributed by domain

## 6. Product Consequences

The following consequences should shape near-term product decisions.

1. Human-AI Teaming must explicitly state that hybrid roles are behavioral patterns, not required headcount.
2. Governance UX must support a single accountable operator without losing auditability.
3. Workbench onboarding must be able to demonstrate first-value without AgentCenter customization depth.
4. Architecture must preserve standalone usefulness and low-integration entry paths for early SME deployments.
5. Domainpacks should become the primary go-to-market accelerator for SME adoption because they reduce configuration work and compress time-to-value.

## 7. Open Questions

1. Which policy template set is minimal but credible for Solo Governance Mode at wave one?
2. Which product surfaces need an explicit "single accountable operator" variant in the UI copy and setup flow?
3. What is the minimum evidence threshold before an SME customer should be guided from L2-only operation to selective L3 usage?
4. Which first domainpacks are most likely to demonstrate value within days rather than weeks for the initial target sectors?