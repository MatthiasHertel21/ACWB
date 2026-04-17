# Concept Detail: Human-AI Teaming

Status: active
Scope: cross-product
Source of Truth For: task allocation model between humans and AI, new hybrid roles, adoption principles, human-AI collaboration success metrics
Out of Scope: specific AI model behavior, UX implementation detail (defined in Exploration Mode concept), policy enforcement mechanisms (defined in Governance concept), sprint-level adoption planning
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)
Related Artifacts:
- [usecase-uc1-workbench-operational-knowledge-work.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc1-workbench-operational-knowledge-work.md)
- [usecase-uc2-exploration-mode.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc2-exploration-mode.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## 1. Purpose

This document defines how humans and the AI system work together across Workbench and AgentCenter. It defines the task allocation model, the new hybrid roles the product introduces, the adoption principles that make those roles sustainable, and the metrics that measure collaboration quality.

This document does not define AI model behavior, policy enforcement, or UX implementation. It defines how the system should be understood and adopted at the human level.

## 2. Core Thesis

The system does not replace knowledge workers. It amplifies them.

The target outcome is a measurable shift: routine cognitive labor is offloaded to the assistant, patterns humans would miss at individual scale become visible, and individually generated insight can become governed organizational capability through a controlled, reversible path.

The key word is governed. Amplification without governance produces shadow AI at scale. Governance without amplification produces an unusable compliance platform. This system is designed to achieve both in the same product surface.

## 3. Task Allocation Model

The task allocation between human and AI is not binary. It is a spectrum that the user controls.

### 3.1 Tasks that remain human

The following responsibilities belong to the human by design and are not delegated to the AI regardless of capability level:

- Judgment in genuinely ambiguous situations where value trade-offs exist
- Stakeholder relationships and organizational trust
- Final quality approval for promoted reusable assets
- Setting intent, framing context, and defining what success looks like for a work session
- Ethical and risk decisions that affect other people

These are not limitations of the current AI. They are deliberate design choices. Delegating them would reduce accountability without proportionate gain.

### 3.2 Tasks the system handles

The following are primary AI responsibilities in the system:

- Content drafting, structuring, reformatting, and iteration
- Pattern detection across sessions, projects, and knowledge domains
- Capability selection and governed execution under policy
- Surfacing relevant knowledge and context at the right moment
- Flagging promotion candidates without enforcing promotion decisions
- Tracking and versioning structured work artifacts

### 3.3 Collaborative tasks

The highest-value interactions are the collaborative ones where human judgment and AI pattern processing work together:

- Exploration-to-structure transitions: human decides when and how to convert an exploratory thread into a formal artifact
- Promotion review: human evaluates a system-flagged candidate and decides whether it represents genuine reusable value
- HITL checkpoints: human reviews AI-proposed execution outcomes before they become permanent
- Deliverable refinement: human and assistant iterate on structure, wording, and completeness together

## 4. New Hybrid Roles

The system introduces three new role patterns. These are not formal job titles. They are behavioral profiles that emerge from how different users interact with the product.

### 4.1 Prompt-to-Structure Curator

A power user who works primarily in Exploration Mode and has developed the judgment to recognize when exploratory material is ready to become a structured artifact.

Typical behaviors:
- regularly converts explorations into use cases, concepts, or deliverable drafts
- uses fragment and pattern-hint features deliberately rather than passively
- identifies promotion candidates before the system surfaces them

This role bridges the gap between creative thinking and structured enterprise work. It is the highest-leverage position in the Workbench user base.

### 4.2 Promotion Owner

A domain or capability owner in AgentCenter who reviews, approves, rejects, or defers promotion candidates submitted from Workbench.

Typical behaviors:
- reviews promotion candidates with a consistent quality bar
- distinguishes organizational signal from individual-context noise
- maintains the quality and coherence of a governed capability or knowledge domain
- configures promotion behavior for their asset class based on risk class and domain sensitivity

This role is the primary trust gate between individual insight and organizational reuse.

### 4.3 AI Operations Steward

A role in AgentCenter responsible for the health of the learning and promotion pipeline, agent maturity transitions, and usage quality.

Typical behaviors:
- monitors for learning noise, drift, or degradation in governed assets
- reviews auto-promotion outcomes and reverts where necessary
- manages agent maturity level changes from L2 to L3 or L3 to L4
- maintains observability and audit trail quality for cross-product flows

This role is new in organizations that previously had no formal AI governance function.

## 5. Adoption Principles

The product introduces significant change to how knowledge work is done. The following principles govern adoption design.

1. **Start in Exploration Mode.** New users should experience the assistant without structural obligations before encountering projects, deliverables, or promotion flows. The first impression must be ability, not process.

2. **First value before first governance.** Users should create at least one meaningful deliverable through Workbench before AgentCenter features are introduced. Trust in the tool precedes trust in governed capability.

3. **Make the new roles visible but optional.** Prompt-to-Structure Curator and Promotion Owner behaviors should emerge naturally before they are formalized. Users who develop these patterns organically become the most effective product advocates.

4. **Measure adoption by transitions, not activity volume.** AI message count is not an adoption metric. The signal that matters is: how often does exploratory work become structured output, and how often does structured output become reusable governed knowledge?

5. **Preserve human agency at every escalation point.** Every HITL checkpoint, every promotion review, and every transition from exploration to structure must feel like an active choice rather than an obligation imposed by the system.

## 6. Success Metrics for Human-AI Collaboration

The following metrics measure whether the human-AI teaming model is working in practice.

| Metric | What it measures | Health signal |
|---|---|---|
| Exploration-to-structured-work transition rate | How often exploratory sessions produce structured artifacts | rising over first 60 days of use |
| Time-to-structured-deliverable | Duration from first prompt to completed deliverable | decreasing compared to pre-tool baseline |
| Promotion candidate acceptance rate | Fraction of submitted candidates approved by Promotion Owners | above 40 % indicates good signal quality (preliminary threshold; to be validated with reference users) |
| Reuse rate | Fraction of active templates and patterns originating from promoted assets | increasing quarter over quarter |
| Shadow AI reduction rate | Reduction in untracked AI tool usage after Workbench deployment | measurable within 90 days in target organizations |
| User-reported cognitive load | Self-reported effort for routine deliverable work | decreasing without loss of quality perception |

All thresholds except the 40% promotion acceptance marker are directional during wave one and must be calibrated with reference users before wave-two planning begins.

## 7. Open Questions

- Which onboarding path most reliably produces the Prompt-to-Structure Curator behavior: structured tutorial, observational walkthrough, or guided first exploration?
- How should the Promotion Owner role be introduced in organizations that already have formal knowledge management or governance roles?
- At what adoption metric thresholds should the product team trigger a quality or UX improvement response?
- Should the AI Operations Steward role be a dedicated function or merged with existing IT governance roles in smaller organizations?
- What observable signals indicate that a role behavior has "emerged naturally" and is ready to be formalized? Without a concrete trigger, Adoption Principle 3 risks being deferred indefinitely.
