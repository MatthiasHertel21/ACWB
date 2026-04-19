# Step 03: Retrieval, Vector Lifecycle, And Resolver Productization

Status: draft
Scope: workbench

## Purpose

This step turns the current heuristic-plus-Chroma spike path into a stable retrieval and vector lifecycle with explicit embedding contracts, refresh behavior, and stored resolver traces, while preserving the Spike02 resolver, Thought Stream, focus, explicit-attach control surfaces, and the current polished Workbench UI as a fixed product surface.

The intent is to harden the substrate underneath the existing Workbench shell, not to redesign the shell during Spike03 foundation work.

## Depends On

- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
- [step-01-knowledge-source-and-ingest-backbone.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-knowledge-source-and-ingest-backbone.md)
- [step-02-multi-format-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-multi-format-normalization-and-provenance.md)
- [step-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-01-thought-stream-core.md)
- [step-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-03-external-evidence-and-hardening.md)
- [step-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-05-project-centric-workspace.md)

## Questions To Answer

1. How should embedding model, dimension, and collection identity be governed so index drift cannot silently break the system?
2. What refresh and stale-index behavior is required after source changes or model changes?
3. Which hybrid retrieval path improves quality while keeping the resolver inspectable?
4. Which retrieval trace must be stored so users and downstream features can inspect basis and rationale?
5. How do Thought Stream summaries, focus state, and explicit attach semantics constrain what the resolver is allowed to pull in automatically?
6. Which backend seams are sufficient to preserve the current UI contract unchanged until a later transition sprint moves Workbench V01 planning into the product delivery structure explicitly?

## In Scope

- embedding contract and collection versioning
- re-embedding and stale index detection
- hybrid retrieval inside policy-driven eligible pools
- representation choice across source, abstract, chunk, and structured slices
- retrieval trace capture for chat and artifacts
- preservation of explicit attach and scope guardrails from Spike02 during retrieval hardening
- preserving the current Workbench shell as the visible interaction layer while retrieval and trace internals are replaced beneath it

## Out Of Scope

- graph-wide evidence fusion
- auto-learning from conversations
- final ranking science for every future consumer
- shell redesign, navigation redesign, or panel-model replacement
- broad claim-layer expansion before the hardened retrieval substrate is in place

## Primary Sprint

- [spike-sprint-03-vector-lifecycle-and-retrieval-hardening.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-03-vector-lifecycle-and-retrieval-hardening.md)