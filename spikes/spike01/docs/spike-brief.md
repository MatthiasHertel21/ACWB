# Spike Brief: Spike 01 - Workbench Context to Artifact

Status: draft
Scope: workbench

## Purpose

This spike tests whether a standalone Workbench slice can deliver meaningful value before any AgentCenter integration exists.

## Depends On

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md)

## Goals

1. Validate a practical Workbench-first project context model.
2. Reduce risk around claim-derived functionality.
3. Test whether chat can become durable artifact output in a useful way.

## Step Model

### Step 1: Project Context Core

Detailed plan:
- [step-01-project-context-core.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-01-project-context-core.md)

In scope:
- local project container
- file and clipboard ingestion
- card-based project item surface
- include and priority controls
- project chat grounded in selected items

Out of scope:
- AgentCenter integration
- promotion and learning envelopes
- workflow orchestration
- advanced graph behavior

### Step 2: Claim Function Probe

Detailed plan:
- [step-02-claim-function-probe.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-02-claim-function-probe.md)

In scope:
- claim candidate extraction from selected project items
- evidence links back to source excerpts
- lightweight review and dismissal flow
- claim-based functions such as explanation, premise surfacing, contradiction hints, related-claim navigation, and claim-oriented search

Out of scope:
- aggressive auto-merge
- global knowledge graph semantics
- durable truth automation

### Step 3: Chat-to-Artifact Generation

Detailed plan:
- [step-03-chat-to-artifact-generation.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-03-chat-to-artifact-generation.md)

In scope:
- generate one or two artifact types from chat plus selected context
- show artifact basis and source traceability
- revise an artifact from follow-up chat instructions
- optionally use reviewed claims as structure support

Out of scope:
- full artifact lifecycle governance
- promotion into reusable assets
- multi-agent orchestration

## Exit Criteria

The spike is successful when it produces enough evidence to decide:

1. whether the project-context-first Workbench model is usable
2. whether claim functions add enough value to justify their complexity
3. whether chat-to-artifact generation deserves promotion into an MVP path

## Follow-Up Decision

After the spike, each step should be classified as one of:
- promote toward MVP
- keep experimental and refine
- discard