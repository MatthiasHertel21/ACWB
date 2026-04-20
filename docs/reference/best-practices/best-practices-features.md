# Best Practices: Features

Status: draft
Scope: cross-product

## Purpose

This document collects curated feature-design best practices that should inform future feature shaping across AgentCenter and Workbench.

It is a reference input for concept and delivery refinement, not a normative concept file and not a delivery backlog.

## Working Rule

Every entry should explain what the feature practice is, why it works, and whether it should be adopted, adapted, or rejected for this product space.

## Intended Audience

- product
- design
- architecture
- engineering

## Allowed Content Types

- feature framing patterns from strong products
- activation and onboarding patterns for user-visible capabilities
- feature discoverability and progressive disclosure patterns
- feature-scope and polish heuristics with proven product value

## Out of Scope

- raw competitor screenshots without analysis
- implementation backlog items
- concept decisions without external reference basis
- use case definitions or acceptance criteria

## Required Entry Structure

Every feature best-practice entry should contain:

1. source
2. observed feature pattern
3. why it is strong
4. relevance for AgentCenter and Workbench
5. recommendation: adopt, adapt, or reject
6. related concepts, features, or use cases

## Initial Focus Areas

- feature packaging and surface boundaries
- activation and entry-point design
- feature discoverability and guidance
- feature inspection and polish criteria
- feature clustering across Workbench and AgentCenter

## Initial Open Questions

- Which external products provide the strongest examples of feature packaging for assistant-first work systems?
- Which feature patterns help users distinguish exploratory work from governed execution?
- Which feature patterns improve trust without overloading the interface?

## Prioritized Candidate Entries

### Candidate: adaptive intelligence modes behind one product surface

1. source
	- Claude.ai
	- Perplexity
	- Cursor
	- Granola
	- n8n
2. observed feature pattern
	- Strong products expose different AI operating modes for different tasks, but the user still experiences one coherent product rather than separate specialist tools.
3. why it is strong
	- This preserves task fit without forcing the user to learn a fragmented product map.
4. relevance for AgentCenter and Workbench
	- Supports the split between exploratory work, governed execution, retrieval-heavy work, and ambient capture without multiplying top-level products inside the user experience.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Keep one coherent product surface while allowing distinct intelligence modes to activate based on task context and policy.
6. related concepts, features, or use cases
	- capability routing
	- Work Session roles
	- governed capability invocation

### Candidate: answer-first output hierarchy

1. source
	- Perplexity
	- Claude.ai
2. observed feature pattern
	- The primary answer or output leads the screen; provenance, sources, and supporting structure remain accessible but secondary.
3. why it is strong
	- Users orient faster when the system states the output clearly before exposing supporting metadata.
4. relevance for AgentCenter and Workbench
	- Important for artifact generation, assistant responses, and decision-support surfaces where supporting context should remain inspectable without crowding the main outcome.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Primary output first, evidence and trace second, hidden only when the task is explicitly low-trace.
6. related concepts, features, or use cases
	- answer explanation
	- artifact cards
	- evidence-first review

### Candidate: project-scoped memory and continuity as product primitive

1. source
	- Claude.ai
	- Perplexity Spaces
	- Obsidian
	- Granola
2. observed feature pattern
	- Context continuity is anchored in bounded containers such as projects, spaces, vaults, or archives rather than in isolated sessions.
3. why it is strong
	- Shared context compounds over time and reduces re-briefing tax.
4. relevance for AgentCenter and Workbench
	- Aligns directly with Project-first work, Work Sessions, Shared Context, and durable traceability.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Use Project as the primary continuity anchor and allow bounded shared memory layers rather than flat cross-tenant memory.
6. related concepts, features, or use cases
	- project-centric workspace
	- system object model
	- operational knowledge work

### Candidate: one authoring surface for multiple output classes

1. source
	- Claude.ai
	- Notion
	- Gamma
	- Lovable
	- Replit
2. observed feature pattern
	- One authoring interaction can yield very different output classes: document, deck, note, codebase, or application.
3. why it is strong
	- Users think in terms of intent and deliverable, not in terms of switching to a separate creation system for each output type.
4. relevance for AgentCenter and Workbench
	- Supports the Artifact thesis and future executable-artifact directions without requiring disconnected creation flows.
5. recommendation: adopt, adapt, or reject
	- adapt
	- Keep one authoring surface, but map outputs into explicit Artifact types and lifecycle states rather than freeform generated blobs.
6. related concepts, features, or use cases
	- Artifact
	- chat-to-artifact generation
	- delivery model

### Candidate: automation ladder for mixed-skill users

1. source
	- Zapier
	- n8n
	- Claude.ai
2. observed feature pattern
	- The same automation value is reachable through click-based, prose-based, and technical construction paths.
3. why it is strong
	- It widens adoption without forcing experts into beginner tooling or beginners into engineering abstractions.
4. relevance for AgentCenter and Workbench
	- Important for escalation from lightweight assistance into governed execution and later workflow automation.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Support low-friction entry, typed guided flow, and advanced orchestration as layered entry modes to the same capability fabric.
6. related concepts, features, or use cases
	- governed capability invocation
	- external tool routing
	- execution lineage

### Candidate: graph and topology as projection, not baseline source object

1. source
	- Miro
	- Obsidian
	- n8n
2. observed feature pattern
	- Spatial and graph views are powerful when derived from meaningful underlying objects, not when they replace them prematurely.
3. why it is strong
	- Projection-first keeps interaction useful without forcing users to maintain graph structure as an end in itself.
4. relevance for AgentCenter and Workbench
	- Reinforces the current thesis that graph views should stay inspection-oriented and subordinate to Project, Artifact, and related source objects.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Preserve graph, lineage, and automation views as projections over canonical objects and references.
6. related concepts, features, or use cases
	- graph projection
	- lineage views
	- claim network

### Candidate: first-class publishable outputs

1. source
	- Gamma
	- Notion Sites
	- Replit
	- Lovable
2. observed feature pattern
	- Valuable outputs are not just drafts; they are publishable, shareable, or deployable objects with durable identity.
3. why it is strong
	- It closes the gap between working output and real-world use.
4. relevance for AgentCenter and Workbench
	- Supports Artifact as a first-class object and helps avoid splitting draft and deliverable into parallel hierarchies.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Treat publishability as Artifact type and lifecycle, not as a separate object family.
6. related concepts, features, or use cases
	- Artifact lifecycle
	- Deliverable semantics
	- executable artifacts

### Candidate: cross-tool continuity through native integration surfaces

1. source
	- Figma MCP
	- Linear integrations
	- Notion automations
	- n8n MCP exposure
2. observed feature pattern
	- Best products expose their context and outputs through explicit, reusable integration contracts rather than ad hoc exports.
3. why it is strong
	- This allows the surrounding toolchain to compound value instead of fragmenting context.
4. relevance for AgentCenter and Workbench
	- Strongly aligned with Execution Envelope, Result Package, Learning Envelope, and future reusable operational contracts.
5. recommendation: adopt, adapt, or reject
	- adapt
	- Keep integrations typed, auditable, and policy-aware rather than merely convenient.
6. related concepts, features, or use cases
	- execution envelope
	- result package
	- cross-product interaction

## Comparative Feature Overview

The following section is a clustered comparative input set for later best-practice extraction.

It is intentionally broader and denser than a normal single-entry best-practice section. Its role is to provide a structured source basis that can later be decomposed into individual adopt, adapt, or reject entries.

# Feature Overview

**Thematically clustered input for a superproduct · 15 products analysed**

**Products:** Claude.ai · Miro · Notion · Cursor · Perplexity · Figma · Granola · Gamma · Linear · Replit · n8n · Obsidian · Superhuman · Zapier · Lovable

---

## AI & Intelligence Layer

> 15 products — 15 different AI modes. Claude reasons, Perplexity retrieves, Notion AI drafts, Cursor predicts code, Miro AI visualises, Figma AI generates UI, Gamma Agent composes decks, Granola synthesises speech, Linear AI classifies work, n8n orchestrates agents, Obsidian surfaces vault context, Replit Agent builds full stacks, Zapier Agents automate across apps, Lovable reasons about product requirements, Superhuman learns your voice. A superproduct unifies all these into a single adaptive intelligence layer that switches mode based on task context.

| Product | Feature | Capability | Description |
|---------|---------|------------|-------------|
| **Claude.ai** | Conversational AI | Deep reasoning engine | Multi-turn dialogue with large context window; handles complex analytical, coding, and writing tasks. |
| **Claude.ai** | Deep Research | Autonomous web synthesis | Multi-step agentic web search across dozens of sources; returns a cited, structured executive report. |
| **Claude.ai** | Memory | Cross-session persistence | Retains user preferences and background context across sessions — Claude accumulates shared working knowledge. |
| **Perplexity** | Answer Engine | Cited real-time search | Direct answers with every claim linked to a verified source URL — not a list of links. |
| **Perplexity** | Pro Search / Deep Dive | Multi-step research | Decomposes complex queries into sub-searches, reads full pages, synthesises a long-form cited analysis. |
| **Miro** | Miro AI | Visual board intelligence | AI-generated sticky clusters, board summaries, and diagram drafts from freeform text prompts. |
| **Notion** | Notion AI | Document-embedded assistant | Draft, summarise, translate, and query structured databases inline via /AI — no context switch required. |
| **Figma** | Make / Buzz | Design & copy generation | Generate complete UI layouts from text prompts (Make) or tone-aligned copy suggestions (Buzz). |
| **Granola** | Hybrid AI Notes | Meeting synthesis | Merges the user's own jottings with the background audio transcript into polished final notes. |
| **Gamma** | Gamma Agent | Presentation AI partner | Researches topics on the web, rewrites content, reskins entire decks, and gives design feedback via chat. |
| **Cursor** | AI Code Completion | Codebase-aware autocomplete | Context spans the entire open project — not just the current file — enabling accurate multi-file suggestions. |
| **Linear** | Linear AI | Issue intelligence | Auto-generates issue titles and descriptions, suggests sub-issues, labels, and team assignments from free text. |
| **n8n** | AI Agent Node | Visual multi-agent orchestration | Drag-and-drop AI agents that can delegate to sub-agents; each agent can use any LLM, tool, or API. |
| **n8n** | LangChain Integration | RAG & vector pipeline native | 70+ dedicated AI nodes covering embeddings, vector DBs (Pinecone, Weaviate), chain types, and memory stores. |
| **Obsidian** | Smart Connections (AI) | Vault RAG query | RAG pipeline indexes your entire note vault; answers questions grounded in your own writing with note references. |
| **Replit** | Replit Agent 4 | Full-stack autonomous builder | Describes the app goal; Agent writes, tests, debugs, and deploys a working full-stack application end-to-end. |
| **Zapier** | Zapier Agents | Autonomous multi-app teammate | AI agents that reason, decide, and act across 8,000+ apps without code — handle multi-step cross-app tasks. |
| **Zapier** | Copilot | Natural-language Zap builder | Describe the automation you want in plain English; Copilot builds and configures the Zap automatically. |
| **Superhuman** | Instant Reply AI | Voice-trained draft generation | Learns writing patterns from sent messages; generates context-accurate reply drafts in the user's own tone. |
| **Lovable** | Text-to-App AI | Full-stack code from prompt | Describe the application in natural language; Lovable generates frontend, backend, auth, and database schema. |

---

## Content Production & Authoring

> Claude and Gamma generate from scratch; Notion structures and stores; Granola captures speech; Lovable generates runnable applications; Replit generates and hosts. The superproduct needs a single authoring surface accepting text, voice, sketch, or prompt and producing any output format — from email to app.

| Product | Feature | Capability | Description |
|---------|---------|------------|-------------|
| **Claude.ai** | Artifacts | Inline document creation | Generates editable documents, code, tables, and interactive widgets rendered directly in the chat pane. |
| **Claude.ai** | Styles & Personas | Brand voice consistency | User-defined writing styles and role-specific behavioural profiles ensure consistent tone across all outputs. |
| **Notion** | Block-based Editor | Modular content authoring | Every element — text, image, code, embed — is a draggable block; structure is entirely freeform. |
| **Notion** | Notion Sites | One-click publishing | Publish any Notion page as a live website with custom domain and access controls — zero code. |
| **Gamma** | Text-to-Presentation | Instant slide generation | Converts a prompt, outline, or pasted notes into a fully designed, web-viewable deck in seconds. |
| **Gamma** | Card-based Layout | Modular slide structure | Each slide is an independently styled card; Gamma Agent reskins, expands, or reorders via conversation. |
| **Granola** | Note–Transcript Merge | Human-augmented capture | Sparse user bullets + full audio transcript → clean, structured meeting notes automatically. |
| **Granola** | Action Item Detection | Post-meeting task extraction | Automatically surfaces commitments and owners from meeting transcripts as an exportable task list. |
| **Lovable** | Full-Stack App Generation | Production-ready code output | Generates complete applications with auth, database, and UI; exports to GitHub for code ownership. |
| **Replit** | Agent-built Applications | Cloud-native app creation | Agent 4 writes, tests, and deploys the app within Replit's cloud — no local setup required. |
| **Superhuman** | Compose with AI | Phrase-to-email expansion | Turn a few bullet points or short phrases into a complete, properly formatted, tone-matched email. |

---

## Code & Technical Workflows

> Cursor and Replit define different ends of the coding spectrum — Cursor maximises IDE control, Replit maximises zero-friction access. Lovable targets non-developers. n8n targets technical workflow builders. The superproduct must serve the full spectrum from 'I want to automate this' to 'I need to ship a service'.

| Product | Feature | Capability | Description |
|---------|---------|------------|-------------|
| **Cursor** | Composer / Multi-file Edit | Project-wide refactoring | Reasons across every file simultaneously; executes complex multi-step refactors with rollback checkpoints. |
| **Cursor** | Cloud Agents | Background dev agents | Isolated VM agents browse, run tests, and commit code autonomously — results land as PR-ready diffs. |
| **Cursor** | Model Flexibility | Swap LLM per task | Switch between Claude Opus, GPT-5, Gemini Pro, and others per task without changing IDE or context. |
| **Replit** | Cloud IDE | Zero-setup dev environment | Browser-based IDE with 50+ language support; no installation, no local environment, instant collaboration. |
| **Replit** | Integrated Hosting | One-click deploy & scale | Run, host, and scale applications inside Replit — code, deployment, and domain in a single environment. |
| **Replit** | Multiplayer Editing | Real-time collaborative coding | Google Docs–style live co-editing: multiple developers edit the same codebase simultaneously with cursors. |
| **Claude.ai** | Code Execution | Sandboxed runtime | Runs Python and other languages in a secure container with file download; full REPL loop inside chat. |
| **Claude.ai** | Computer Use | Desktop & browser automation | Controls UI applications directly — fills forms, navigates apps, executes multi-step workflows without APIs. |
| **Lovable** | GitHub Export | Code ownership & portability | Generated code exports to GitHub for deployment on Vercel or Netlify; team retains full code ownership. |
| **n8n** | Custom Code Nodes | JS/Python inside workflows | Write arbitrary JavaScript or Python within workflow nodes; call any API or library without leaving n8n. |
| **Figma** | Site Builder | Design-to-live website | Converts any Figma design into a responsive, hosted website instantly — bridges design–development gap. |

---

## Data, Structure & Knowledge Architecture

> Notion leads on relational knowledge; Obsidian leads on personal knowledge graphs; Linear adds engineering-native task data; n8n provides structured data pipeline infrastructure. The superproduct needs all four layers: relational DB (Notion), graph (Obsidian), task-native (Linear), and pipeline (n8n).

| Product | Feature | Capability | Description |
|---------|---------|------------|-------------|
| **Notion** | Relational Databases | Linked data model | Tables, Boards, Calendars, Galleries, Timelines from one data source; relations and rollups aggregate across DBs. |
| **Notion** | Formulas & Rollups | In-database computation | Excel-style formula fields and rollup aggregations (Sum, Avg, Count) without external tools. |
| **Notion** | Wiki & Backlinks | Knowledge graph navigation | Hierarchical pages with bidirectional backlinks and full-text search scaling to enterprise size. |
| **Obsidian** | Bidirectional Links | Personal knowledge graph | [[Wiki-style]] links create two-way connections between notes; the graph view visualises the entire network. |
| **Obsidian** | Graph View | Visual knowledge network | Interactive map of every note and its connections — reveals clusters, orphan notes, and relationship density. |
| **Obsidian** | Bases (2025) | Structured data in plain files | Tables, boards, and calendar views querying note metadata — relational-DB-like views over Markdown files. |
| **Obsidian** | Local-first Architecture | Data sovereignty | All notes are plain .md files on device; no cloud lock-in, works offline, compatible with any AI model. |
| **Linear** | Cycles | Sprint cadence management | Time-boxed work cycles with automatic scope carry-over, velocity tracking, and burndown analytics. |
| **Linear** | Initiatives | Cross-team goal tracking | Groups projects into strategic initiatives; progress aggregated from child issues up to leadership dashboards. |
| **n8n** | Data Pipeline Nodes | ETL & transformation | Structured data transformation, aggregation, and routing between sources via visual node-based pipelines. |
| **Perplexity** | Spaces | Collaborative research repo | Source libraries and prior search threads persist per space — teams build on shared research, not ad hoc queries. |

---

## Visual & Design Intelligence

> Figma and Miro anchor opposite ends — pixel-fidelity vs. spatial velocity. Gamma adds the presentation layer. The superproduct must support all three registers: precision design, rapid spatial ideation, and polished narrative visualisation on a unified canvas.

| Product | Feature | Capability | Description |
|---------|---------|------------|-------------|
| **Figma** | Make | Text-to-UI generation | Generates full app or website designs from a descriptive prompt — layouts, components, and copy in one step. |
| **Figma** | Grid | Multi-format asset automation | Produces on-brand marketing assets, social posts, and slides from a single design template automatically. |
| **Figma** | Draw | Sketch-to-UI conversion | Turns rough hand-drawn wireframes into refined, editable Figma layouts — accelerates early ideation sessions. |
| **Figma** | FigJam AI | Collaborative ideation board | AI-powered whiteboard generating diagrams, affinity maps, and icebreakers; embeddable via Notion MCP. |
| **Miro** | Infinite Canvas | Unbounded visual workspace | Spatial organisation at any scale; proximity signals context without enforcing hierarchy. |
| **Miro** | Smart Diagramming | Auto-layout connector graphs | Intelligent connection routing, shape recognition, and one-click layout algorithms for flowcharts and org charts. |
| **Miro** | Intelligent Canvas | Method recommendation | Analyses board content and recommends the most appropriate workshop methodology to apply next. |
| **Miro** | TalkTrack | Async board narration | Records a guided walkthrough with voice and video overlay — shareable without scheduling a live meeting. |
| **Gamma** | Gamma Agent | Live presentation restyle | Reskins an entire deck's palette, typography, and layout in one conversational instruction. |
| **Obsidian** | Canvas | Infinite whiteboard in the vault | Spatial arrangement of notes, images, and web content as an infinite board linked to the note graph. |

---

## Collaboration, Meetings & Async Work

> Miro leads on synchronous visual presence; Granola redefines meeting capture; Replit provides real-time code collaboration; Superhuman optimises team communication. The superproduct gap: a unified async layer where meetings, boards, code, and tasks share the same object model.

| Product | Feature | Capability | Description |
|---------|---------|------------|-------------|
| **Miro** | Real-time Collaboration | Live multi-user canvas | Simultaneous editing with per-user cursors, presence indicators, and instant change propagation. |
| **Miro** | Video & Calls | In-canvas conferencing | Full video call embedded on the board — no tool switch mid-workshop. |
| **Miro** | Sticky Notes & Voting | Workshop facilitation | Digital Post-its with AI clustering and live anonymous voting module for rapid team prioritisation. |
| **Granola** | Bot-free Recording | Invisible meeting capture | Records system audio locally — no bot joins the call; participants see no recording indicator. |
| **Granola** | Note Templates | Structured capture formats | Pre-set structures (1:1s, standups, client calls) auto-apply at meeting start based on calendar metadata. |
| **Replit** | Multiplayer IDE | Live collaborative coding | Real-time co-editing with per-developer cursors and threaded comments — Google Docs for software teams. |
| **Superhuman** | Split Inbox | Priority-based email triage | Divides inbox into customisable segments (VIPs, Team, Calendar, News) for batched, focused processing. |
| **Superhuman** | Team Snippets | Shared response library | Organisation-wide library of reusable message templates ensuring consistent, on-brand communication. |
| **Superhuman** | Auto Follow-up | Automated conversation tracking | Schedules follow-up reminders and drafts automatically so no important conversation falls through the gaps. |
| **Linear** | Cycles & Updates | Engineering async standups | Teams post async cycle updates; Linear AI summarises progress and blockers into a digest for stakeholders. |
| **Zapier** | Interfaces | No-code UI builder for workflows | Build lightweight front-ends (forms, portals, dashboards) on top of Zapier workflows without writing HTML. |

---

## Communication & Inbox Intelligence

> Superhuman is the only product in this set that treats the email inbox as a primary productivity surface. The superproduct must integrate inbox intelligence as a first-class layer — email remains the dominant enterprise communication channel.

| Product | Feature | Capability | Description |
|---------|---------|------------|-------------|
| **Superhuman** | Auto Summarise | Thread-level digest | Every email thread gets a persistent one-line summary updating in real time as new replies arrive. |
| **Superhuman** | Instant Reply | Voice-matched draft | Generates reply drafts that match the user's personal writing tone, learned from historical sent messages. |
| **Superhuman** | Ask AI | Semantic inbox search | Natural-language queries over the entire inbox: 'Find Sarah's feedback on the Q3 proposal last month.' |
| **Superhuman** | Read Status | Open tracking | Know the moment a recipient reads your email — enables precise follow-up timing without guesswork. |
| **Superhuman** | Keyboard-first Navigation | Speed-optimised UX | 100+ keyboard shortcuts let power users process every email action without touching the mouse. |
| **Claude.ai** | Styles & Personas | Consistent tone at scale | Write all outbound communications — emails, briefs, proposals — in a consistent defined voice. |
| **Granola** | Meeting-to-email pipeline | Follow-up automation | Action items detected from meeting transcripts can be formatted and drafted as follow-up emails instantly. |

---

## Research & Information Retrieval

> Perplexity redefines external search with cited answers; Claude adds reasoning depth; Notion AI and Obsidian cover internal knowledge. The superproduct must seamlessly blend all three layers: live external retrieval + organisational knowledge + personal vault.

| Product | Feature | Capability | Description |
|---------|---------|------------|-------------|
| **Perplexity** | Answer Engine | Cited real-time answers | Every factual claim linked to its source URL — the answer chain is fully verifiable, not merely plausible. |
| **Perplexity** | Comet Browser | Ambient research assistant | AI-native browser with inline page summarisation, highlight Q&A, and background research agents per tab. |
| **Perplexity** | Pro Search | Depth-first web research | Issues a structured sub-query tree, reads full pages (not snippets), returns long-form synthesis with citations. |
| **Claude.ai** | Deep Research | Agentic synthesis | Operates autonomously across dozens of web sources; resolves contradictions; produces executive-level reports. |
| **Notion** | AI Q&A | Internal knowledge retrieval | Answers questions grounded in the team's own Notion pages, with source links to the exact pages used. |
| **Obsidian** | Smart Connections | Personal vault RAG | Chat with your entire note vault; AI answers are grounded in your own writing with traceable note references. |
| **Granola** | Meeting Search | Conversational memory search | Natural-language queries over past meetings: 'What did we agree on pricing in Q1?' returns the exact moment. |
| **Linear** | Triage AI | Signal-to-noise filtering | Classifies and prioritises incoming issues by type, severity, and affected area before a human reviews them. |

---

## Integration, Automation & Orchestration

> Three automation philosophies: Zapier (breadth, 8,000+ connectors, accessible), n8n (depth, self-hosted, AI-native, open-source), Claude Computer Use (UI-level, API-free). The superproduct needs all three tiers: simple connector automation, agentic workflow orchestration, and direct UI control.

| Product | Feature | Capability | Description |
|---------|---------|------------|-------------|
| **Zapier** | 8,000+ App Connectors | Breadth-first integration | Widest connector library in the market; connects virtually any SaaS tool with no code in minutes. |
| **Zapier** | Zapier Agents | Multi-app AI agent | Autonomous AI teammates that reason and act across multiple connected apps — handle multi-step tasks without supervision. |
| **Zapier** | Copilot | Natural-language automation | Describe the workflow in plain English; Copilot builds, names, and configures the Zap automatically. |
| **Zapier** | Tables & Interfaces | Lightweight data + UI layer | Built-in structured tables and no-code UI forms enabling end-to-end app-building on top of Zapier workflows. |
| **n8n** | Self-hosted Architecture | Data sovereignty & compliance | Deploy n8n on your own infrastructure; no data leaves your environment — critical for regulated industries. |
| **n8n** | Multi-Agent Orchestration | Agent team workflows | Orchestrator agent delegates to specialist sub-agents; each agent uses its own LLM, tools, and memory. |
| **n8n** | MCP Server Generation | Instant tool exposure | Any n8n workflow can be exposed as an MCP server — making it callable from Claude, Cursor, or any MCP client. |
| **Claude.ai** | Computer Use | UI-level automation | Controls any desktop or web app directly — no API required; handles legacy toolchains and multi-app flows. |
| **Claude.ai** | API & Integrations | Drive, GitHub, OneDrive | Native file connectors plus open API allow enterprises to embed Claude into any existing workflow. |
| **Linear** | GitHub & Figma Sync | Dev tool integration | Issues link bidirectionally to GitHub PRs and Figma frames; status updates propagate automatically. |
| **Figma** | MCP Connectors | Context protocol network | Figma's Make file connects to Amplitude, Dovetail, Granola, and 50+ tools via MCP for in-design context. |
| **Miro** | App Integrations | 130+ workshop connectors | Deep two-way integrations with Jira, Confluence, Figma, Slack, Azure DevOps, and Google Workspace. |
| **Notion** | Automations & Webhooks | Event-driven workflows | Trigger actions on DB property changes; webhook support connects Notion to n8n, Make, or custom backends. |
| **Replit** | Integrated Deploy | Code-to-production pipeline | Replit handles hosting, scaling, and custom domains — the path from code to live URL is a single button. |

---

## Context Continuity & Persistent Memory

> The most strategically critical dimension across all 15 products. Each holds a fragment of organisational memory. The superproduct's defining advantage: a unified memory layer spanning conversations, code, decisions, and documents.

| Product | Feature | Capability | Description |
|---------|---------|------------|-------------|
| **Claude.ai** | Projects & Memory | Cross-session context store | Projects retain files, instructions, and conversation history; Memory persists preferences indefinitely. |
| **Obsidian** | Persistent Vault | Local-first AI context layer | Plain Markdown vault becomes persistent context for any AI agent — no re-briefing required between sessions. |
| **Obsidian** | Graph View | Emergent knowledge topology | The link graph surfaces patterns and relationships that flat databases hide — knowledge architecture becomes visible. |
| **Perplexity** | Spaces | Shared research context | Curated source libraries and prior research threads persist per project so teams never repeat research. |
| **Notion** | Backlink Knowledge Graph | Cross-page relational memory | Bidirectional links create an emergent graph; the whole becomes more valuable than the sum of its pages. |
| **Granola** | Searchable Meeting Archive | Organisation's decision log | Natural-language search across all past meetings — every commitment, decision, and context is permanently retrievable. |
| **Linear** | Issue History | Engineering decision trail | Every issue retains its full thread, status history, linked PRs, and design references indefinitely. |
| **Cursor** | Codebase Context Window | Repo-wide AI awareness | Indexes the entire repository so AI is aware of every module, type, and dependency — not just the open file. |
| **n8n** | Workflow Execution Memory | Persistent agent state | n8n agents can read from and write to memory stores between runs — maintaining state across executions. |
| **Superhuman** | Email History Intelligence | Inbox-as-knowledge-base | Ask AI searches the full email archive semantically; your entire correspondence becomes a retrievable knowledge store. |

---
