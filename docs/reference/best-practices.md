# Best Practices

Status: draft
Scope: cross-product

## Purpose

This document is the entry point for curated best practices from leading products, research, and open-source frameworks that should influence the product and delivery model.

This document is a decision-support artifact, not a note dump and not a second concept layer.

## Working Rule

Every entry should explain why the practice matters and whether it should be adopted, adapted, or rejected.

## Intended Audience

- product
- design
- architecture
- engineering

## Allowed Content Types

- product interaction patterns worth adopting or adapting
- governance and enterprise design patterns
- architecture and delivery practices with proven quality impact
- domainpack, agent, or workflow design practices that improve product quality

## Out of Scope

- raw link collections without analysis
- implementation backlog items without external reference value
- undocumented personal opinions without evidence or rationale

## Required Entry Structure

Every best-practice entry should contain:

1. source
2. observed practice or pattern
3. why it is strong
4. relevance for AgentCenter and Workbench
5. recommendation: adopt, adapt, or reject
6. related concepts, features, or use cases

## Comparative Inputs

The following comparative input files collect broader external product analysis that should later be decomposed into concrete best-practice entries and internal concept decisions.

- [best-practices-features.md](/home/ga/fb1/agentcenter/docs/reference/best-practices/best-practices-features.md)
- [best-practices-usecases.md](/home/ga/fb1/agentcenter/docs/reference/best-practices/best-practices-usecases.md)
- [best-practices-ui-ux.md](/home/ga/fb1/agentcenter/docs/reference/best-practices/best-practices-ui-ux.md)

## How To Use This Space

- Use [best-practices-concept-integration.md](/home/ga/fb1/agentcenter/docs/reference/best-practices/best-practices-concept-integration.md) as the working rule for how comparative input should flow into concepts, use cases, features, and delivery artifacts.
- Treat this document as the roof index and decision-support entry point.
- Treat the files under `docs/reference/best-practices/` as thematic working surfaces for extraction and prioritization.

## Claim Generation, Evaluation, and Linking

### Best-practice entry: multi-stage claim generation

1. source
	- Microsoft Claimify
	- argument-mining research on claim and evidence extraction
2. observed practice or pattern
	- Treat claim generation as a staged pipeline: selection of verifiable content, disambiguation, decomposition into standalone claims, and explicit exclusion of unresolved ambiguity.
3. why it is strong
	- This reduces extraction noise, avoids over-claiming, and preserves the context required for later review or verification.
4. relevance for AgentCenter and Workbench
	- Workbench claim extraction should operate on notes, artifacts, and shared context where ambiguity is common and silent flattening would quickly erode trust.
5. recommendation: adopt, adapt, or reject
	- adapt
	- Use the staged approach, but tune it for project-local material rather than public fact-checking corpora.
6. related concepts, features, or use cases
	- claim extraction
	- claim review workspace
	- claim-based artifact basis

### Best-practice entry: evidence-first review instead of verdict-first automation

1. source
	- Factra
	- Babelscape Vera
	- Loki / OpenFactVerification
2. observed practice or pattern
	- Surface claims together with retrieved or attached evidence before presenting strong automation language.
3. why it is strong
	- Trust improves when users can inspect the source basis directly and judge whether the claim is usable.
4. relevance for AgentCenter and Workbench
	- Claim work in Workbench crosses from retrieval into interpretation. The evidence surface therefore matters more than a hidden score or opaque model output.
5. recommendation: adopt, adapt, or reject
	- adopt
	- User-facing claim trust should be driven by visible evidence and short reason strings.
6. related concepts, features, or use cases
	- evidence-first claim cards
	- contradiction hints
	- explain this answer

### Best-practice entry: disagreement should be surfaced, not hidden

1. source
	- Scite
	- Consensus
	- Contradiction to Consensus
2. observed practice or pattern
	- Show support, contradiction, and disagreement explicitly, ideally with source-level context rather than a single collapsed verdict.
3. why it is strong
	- Users can understand contested knowledge faster when the system distinguishes agreement from unresolved conflict.
4. relevance for AgentCenter and Workbench
	- Project knowledge often contains overlapping notes, shifting decisions, and assumption conflicts. A disagreement surface is more valuable than premature resolution.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Focus on local contradiction or tension hints first and only later consider stronger consensus views.
6. related concepts, features, or use cases
	- contradiction hints
	- claim timeline and supersession view
	- topic snapshots

### Best-practice entry: separate generation, evaluation, and linking stages

1. source
	- Loki / OpenFactVerification
	- IBM Project Debater
	- broader argument-mining pipeline literature
2. observed practice or pattern
	- Keep claim generation, claim evaluation, and relation inference as separable pipeline stages with different quality gates.
3. why it is strong
	- This makes failure modes inspectable and lets the system remain conservative where relation quality lags extraction quality.
4. relevance for AgentCenter and Workbench
	- Relation inference and contradiction classification are likely to be noisier than basic extraction. The architecture should therefore allow each layer to mature independently.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Treat linking as suggestion output until evidence and temporal handling are strong enough.
6. related concepts, features, or use cases
	- claim network
	- local argument neighborhood
	- review triggers

### Best-practice entry: local neighborhoods over graph-first navigation

1. source
	- argument-mapping systems such as DebateGraph
	- argument-mining research on support and attack relations
	- Project Debater key point workflows
2. observed practice or pattern
	- Use local, question-oriented neighborhoods and summaries rather than forcing the user into a full graph exploration mode.
3. why it is strong
	- Users usually need local context for one answer, issue, or artifact, not a maximal topology view.
4. relevance for AgentCenter and Workbench
	- This aligns with the existing Workbench thesis that claims should stay optional and lightweight rather than becoming a new graph maintenance burden.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Keep graph-level structures internal until a strong user-facing need for broader navigation is proven.
6. related concepts, features, or use cases
	- premise and related claim view
	- explain this answer
	- claim-aware retrieval

### Best-practice entry: planner-controller-tool routing for live and tool-augmented tasks

1. source
	- OpenAI structured tool calling patterns
	- Anthropic tool-use guidance
	- LangGraph and workflow-orchestration patterns
2. observed practice or pattern
	- Separate task routing into a planner stage, a non-LLM controller stage, and bounded typed tool execution instead of letting a model directly improvise tool usage.
3. why it is strong
	- This keeps policy and execution validation outside the model, improves replayability, and makes failures visible by stage rather than collapsing everything into one prompt outcome.
4. relevance for AgentCenter and Workbench
	- Workbench needs lightweight live-source and tool support for prompts such as weather or current-site checks, while AgentCenter needs a path to stronger governed invocation. Both need the same routing discipline even if their execution scope differs.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Use deterministic signal checks and typed planner outputs before any tool call. Keep external read access bounded and keep governed execution behind a controller layer.
6. related concepts, features, or use cases
	- intent-aware tool routing
	- live-source suggestion mode
	- governed capability invocation
	- external evidence hardening

### Best-practice entry: temporal change should outrank naive contradiction

1. source
	- scientific claim-verification research
	- Contradiction to Consensus
	- Scite support and contrast usage patterns
2. observed practice or pattern
	- Treat changed-over-time and overlapping disagreement as separate cases.
3. why it is strong
	- Many apparent contradictions are timeline changes, scope changes, or source-update effects.
4. relevance for AgentCenter and Workbench
	- Workbench project knowledge includes decisions, requirements, and assumptions that evolve. Without temporal treatment the claim layer will overproduce false contradictions.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Temporal metadata should enter the claim model earlier than richer ontology work.
6. related concepts, features, or use cases
	- claim timeline and supersession view
	- contradiction hints
	- trust explanations