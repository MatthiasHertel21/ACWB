# Best Practices: Use Cases

Status: draft
Scope: cross-product

## Purpose

This document collects curated use-case design best practices that should inform how behavior, scenario scope, and verification logic are documented across AgentCenter and Workbench.

It is a reference input for concept and delivery refinement, not the canonical use case catalog.

## Working Rule

Every entry should explain which use-case documentation or scenario-structuring practice is being referenced, why it is strong, and whether it should be adopted, adapted, or rejected.

## Intended Audience

- product
- architecture
- engineering
- QA

## Allowed Content Types

- scenario-structuring practices from strong product teams
- precondition, variant, and failure-case modeling patterns
- acceptance and verification design practices
- traceability patterns between concepts, use cases, and delivery artifacts

## Out of Scope

- feature wishlists without scenario structure
- abstract process opinions without examples
- duplicate use case definitions already maintained in the canonical use case layer
- UI pattern discussions without behavioral relevance

## Required Entry Structure

Every use-case best-practice entry should contain:

1. source
2. observed scenario or documentation pattern
3. why it is strong
4. relevance for AgentCenter and Workbench
5. recommendation: adopt, adapt, or reject
6. related concepts, features, or use cases

## Initial Focus Areas

- use case slicing and granularity
- variant and exception modeling
- acceptance criteria quality
- manual and automated verification paths
- traceability into delivery planning

## Initial Open Questions

- Which use-case documentation patterns best support cross-product behavior without becoming overly formal?
- Which scenario structures make policy, ambiguity, and escalation behavior easiest to test?
- Which verification practices create the strongest bridge between concept intent and executable delivery work?

## Prioritized Candidate Entries

### Candidate: unified research act across external, organisational, and personal knowledge

1. source
	- Claude.ai
	- Perplexity
	- Notion
	- Obsidian
2. observed scenario or documentation pattern
	- Strong research scenarios merge live external retrieval, internal organisational knowledge, personal knowledge context, and synthesis into one bounded user act.
3. why it is strong
	- It reflects how real work happens: users do not separate retrieval, comparison, and synthesis into isolated tasks unless the product forces them to.
4. relevance for AgentCenter and Workbench
	- Should shape research, answer explanation, and context-package scenarios across Workbench and any governed retrieval path.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Model this as one cross-surface research use case with explicit provenance and optional escalation, not as disconnected search and chat cases.
6. related concepts, features, or use cases
	- Context Package
	- answer explanation
	- operational knowledge work

### Candidate: meeting-to-knowledge-to-task loop

1. source
	- Granola
	- Notion
	- Linear
	- n8n
2. observed scenario or documentation pattern
	- A complete scenario starts with live conversation capture, turns into durable structured knowledge, and emits actionable tracked tasks.
3. why it is strong
	- It covers the full post-meeting work loop rather than stopping at notes.
4. relevance for AgentCenter and Workbench
	- Valuable for Shared Context, Artifact drafting, Review Task creation, and operational project coordination.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Define end-to-end scenarios where capture, extraction, structuring, and task creation remain traceable across objects.
6. related concepts, features, or use cases
	- Context Item
	- Review Task
	- project context core

### Candidate: ideation-to-prototype-to-product continuum

1. source
	- Miro
	- Figma
	- Gamma
	- Lovable
	- Replit
2. observed scenario or documentation pattern
	- Creative and product scenarios are strongest when they preserve continuity from messy exploration into high-fidelity prototype and deployable output.
3. why it is strong
	- It avoids the repeated loss of context between workshop, design, specification, and implementation.
4. relevance for AgentCenter and Workbench
	- Important for future design and artifact workflows, but must remain aligned with Project and Artifact as the stable backbone.
5. recommendation: adopt, adapt, or reject
	- adapt
	- Use this continuum where it clarifies lifecycle and handoff, but keep phase boundaries explicit in the object model.
6. related concepts, features, or use cases
	- Artifact lifecycle
	- project-first work
	- delivery-ready outputs

### Candidate: spec-to-code-to-deploy as one scenario family

1. source
	- Cursor
	- Replit
	- Lovable
	- Claude.ai
	- n8n
2. observed scenario or documentation pattern
	- Technical delivery scenarios often span intent capture, code generation or modification, validation, and deployment as one chain.
3. why it is strong
	- It reflects the actual delivery path and creates clearer acceptance and traceability requirements.
4. relevance for AgentCenter and Workbench
	- Important for executable artifacts, governed execution, tool use, and future development-facing flows.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Define scenario families that keep generation, validation, and deployability linked instead of documenting them as unrelated technical actions.
6. related concepts, features, or use cases
	- executable artifacts
	- governed capability invocation
	- execution lineage

### Candidate: structured and exploratory planning as linked modes

1. source
	- Linear
	- Notion
	- Miro
	- n8n
2. observed scenario or documentation pattern
	- Planning scenarios are strongest when exploratory workshop work and structured task or goal tracking remain linked rather than separated by tool or data model.
3. why it is strong
	- It reduces translation loss between early planning and operational execution.
4. relevance for AgentCenter and Workbench
	- Supports Project-first work, Goals, Shared Context, and future planning projections.
5. recommendation: adopt, adapt, or reject
	- adapt
	- Preserve both modes, but define which operational object becomes canonical after exploratory work stabilises.
6. related concepts, features, or use cases
	- Goal
	- Project
	- roadmap and planning surfaces

### Candidate: communications pipeline as a real workflow

1. source
	- Superhuman
	- Gamma
	- Claude.ai
	- Notion
	- Zapier
2. observed scenario or documentation pattern
	- Communication scenarios often span inbox intake, drafting, formatting, publication, and distribution rather than ending at one authored message.
3. why it is strong
	- It captures the real multi-channel nature of product and business communication.
4. relevance for AgentCenter and Workbench
	- Relevant for Artifact types, delivery outputs, and future content operations without inflating the baseline object set.
5. recommendation: adopt, adapt, or reject
	- adapt
	- Model communication outputs as Artifact-centered workflows with explicit downstream distribution steps where needed.
6. related concepts, features, or use cases
	- Artifact
	- delivery model
	- publishable outputs

### Candidate: three-tier automation scenarios

1. source
	- n8n
	- Zapier
	- Claude.ai
2. observed scenario or documentation pattern
	- Automation scenarios should distinguish simple connector flow, agentic multi-step orchestration, and UI-level fallback automation.
3. why it is strong
	- These modes have different risk, observability, and governance needs, and documentation should make that explicit.
4. relevance for AgentCenter and Workbench
	- Helps structure capability routing, policy control, and execution lineage with clearer scenario boundaries.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Separate automation use cases by execution mode and governance demand, while preserving one common escalation path.
6. related concepts, features, or use cases
	- governed capability invocation
	- policy conflict handling
	- execution lineage record

### Candidate: organisational memory retrieval as recurring operational scenario

1. source
	- Obsidian
	- Claude.ai
	- Perplexity Spaces
	- Granola
	- Linear
	- Superhuman
2. observed scenario or documentation pattern
	- Memory retrieval scenarios are not edge cases; they recur across projects, decisions, meetings, correspondence, and engineering history.
3. why it is strong
	- It turns memory from passive storage into a primary operational capability.
4. relevance for AgentCenter and Workbench
	- Strongly aligned with Project, Work Session, Context Item, Artifact, and Execution Lineage Record.
5. recommendation: adopt, adapt, or reject
	- adopt
	- Treat historical retrieval and continuity as a first-order use case family instead of a side effect of search.
6. related concepts, features, or use cases
	- Work Session
	- Context Item
	- knowledge governance and learning

## Comparative Use Case Overview

The following section is a clustered comparative input set for later use-case extraction.

It is intentionally broader than a normal single-entry best-practice section. Its role is to provide a structured scenario source basis that can later be decomposed into individual adopt, adapt, or reject entries and into canonical internal use cases where needed.

# Use Case Overview

**Thematically clustered input for a superproduct · 15 products analysed**

**Products:** Claude.ai · Miro · Notion · Cursor · Perplexity · Figma · Granola · Gamma · Linear · Replit · n8n · Obsidian · Superhuman · Zapier · Lovable

---

## Research, Analysis & Decision Support

> Claude reasons and synthesises; Perplexity retrieves and cites; Obsidian surfaces personal vault knowledge; Notion provides organisational Q&A. The superproduct merges all four — live external retrieval, reasoning, internal knowledge, and personal vault — into a single research act.

| Product | Use Case | Persona | Trigger | Outcome |
|---------|----------|---------|---------|----------|
| **Claude.ai** | Long-document analysis | Analyst, Legal, C-Suite | Dense contracts, reports, or studies need rapid review. | Claude extracts key points, flags risks, and delivers a structured brief in minutes. |
| **Perplexity** | Competitive intelligence | PM, Strategy team | Team needs current market data before a launch or board meeting. | Pro Search issues a multi-query research tree and returns a cited competitive analysis. |
| **Perplexity** | Technical documentation lookup | Developer, Data Engineer | Engineer needs API specs or library behaviour not in training data. | Perplexity retrieves current docs with direct source links — no hallucinations, no outdated snippets. |
| **Claude.ai** | Strategic research synthesis | Strategy Consultant | Multiple reports from different sources must be reconciled into a single view. | Deep Research autonomously reads 20+ sources, resolves contradictions, outputs an executive summary. |
| **Notion** | Internal knowledge Q&A | New hire, cross-team query | Employee needs to find a process documented months ago across dozens of pages. | Notion AI Q&A surfaces the exact page and sentence with a natural-language answer. |
| **Obsidian** | Personal vault research | Researcher, knowledge worker | 'What did I write about this topic six months ago?' needs context across hundreds of notes. | Smart Connections RAG retrieves all relevant notes with references; AI synthesises a grounded answer. |
| **Granola** | Past-meeting retrieval | Account Manager, PM | 'What did we agree on pricing in Q1?' needs an answer without replaying recordings. | Granola natural-language search returns the exact meeting moment and full surrounding context. |
| **Zapier** | Automated competitive monitoring | Marketing, Strategy | Competitor website changes and news mentions must be tracked continuously. | Zapier Agent monitors RSS feeds and news APIs and routes relevant updates to Notion or Slack. |

---

## Knowledge Capture & Structuring

> Granola captures tacit knowledge from meetings; Notion structures it into durable architecture; Obsidian turns personal thinking into a navigable graph; n8n automates the pipeline. The superproduct closes the full knowledge lifecycle: conversation → structure → retrieval → action.

| Product | Use Case | Persona | Trigger | Outcome |
|---------|----------|---------|---------|----------|
| **Granola** | Meeting notes without a bot | IC, Manager, Consultant | Back-to-back calls leave no time to take coherent notes. | Granola records locally, merges sparse jottings with transcript into a clean polished summary. |
| **Granola** | Action item extraction | Project lead, Sales rep | Important commitments made during a call risk being forgotten. | Granola surfaces all follow-ups and owners as a post-meeting task list in seconds. |
| **Notion** | Company wiki build-out | IT, HR, entire organisation | Knowledge is scattered across email threads, PDFs, and shared drives. | Structured wiki with page hierarchy, backlinks, and AI Q&A turns scattered information into a searchable canon. |
| **Obsidian** | Personal knowledge graph | Researcher, writer, analyst | Ideas, sources, and insights accumulate in disconnected files with no way to see relationships. | Obsidian's [[links]] and graph view reveal how concepts connect; AI plugins query the entire structure. |
| **Obsidian** | AI-ready vault as agent context | Power user, knowledge worker | AI assistants require constant re-briefing because there is no persistent personal knowledge base. | The Obsidian vault becomes persistent context for Claude Code, Cursor, or any MCP-connected agent. |
| **n8n** | Meeting-to-knowledge pipeline | Ops, Chief of Staff | Action items from Granola, decisions from Notion, and tasks from Linear need automatic reconciliation. | n8n workflow reads Granola outputs, writes structured tasks to Linear, and updates the Notion wiki automatically. |
| **Claude.ai** | Document drafting from raw notes | Analyst, Consultant | Voice notes, bullet points, or rough outlines must become polished deliverables. | Claude converts unstructured input into a fully formatted document, report, or proposal. |

---

## Ideation, Design & Creative Processes

> Miro owns spatial ideation; Figma AI accelerates high-fidelity design; Gamma converts ideas into shareable artefacts; Claude contributes narrative and copy; Lovable turns wireframes into working products. The superproduct must support the full creative arc: messy brainstorm → validated prototype → shipped product.

| Product | Use Case | Persona | Trigger | Outcome |
|---------|----------|---------|---------|----------|
| **Miro** | Design sprint facilitation | UX Designer, Product team | New feature must be explored and validated quickly with stakeholder input. | Team runs Crazy-8s, affinity mapping, and dot-voting on a shared Miro canvas in real time. |
| **Figma** | Text-to-UI prototyping | Product Designer, PM | A stakeholder demo is needed before engineering resources are committed. | Figma Make generates a full-fidelity UI prototype from a one-sentence description in minutes. |
| **Gamma** | Pitch deck from brief | Founder, Strategist, Sales | A polished slide deck is needed urgently with no time for design work. | Gamma Agent generates a fully designed, web-shareable deck from a prompt or pasted outline. |
| **Lovable** | Prototype-to-product | Technical founder, PM | A validated concept needs to become a functional, demonstrable application. | Lovable generates a complete full-stack app from the product brief; GitHub export enables production deployment. |
| **Replit** | Hackathon or spike development | Developer, Engineer | A new idea needs to be prototyped and deployed for feedback within hours. | Replit's cloud IDE and Agent 4 write, run, and host the application without any local setup. |
| **Claude.ai** | Brand communications drafting | Marketing, PR, HR | Tone-consistent messaging must be produced at scale across multiple channels. | Claude writes tailored variants for email, social, press, and internal comms from one brief. |

---

## Code & Technical Development

> Cursor handles precision agentic development; Replit handles zero-setup full-stack development; Lovable handles non-developer app creation; Claude adds reasoning and UI-level automation; n8n covers workflow-as-code. The superproduct integrates the full developer workflow: spec → design → code → deploy → automate.

| Product | Use Case | Persona | Trigger | Outcome |
|---------|----------|---------|---------|----------|
| **Cursor** | Multi-file refactoring | Software Engineer | A large codebase needs architectural changes spanning dozens of files. | Composer reasons across the entire repo, executes the refactor, and shows a diff for review. |
| **Cursor** | Autonomous PR generation | Engineering team | A GitHub issue needs resolving without blocking a developer's focus time. | Cloud Agent clones the repo, writes the fix, runs tests, and opens a PR autonomously. |
| **Replit** | Zero-setup full-stack development | Developer, student, non-dev | Developer wants to build and ship an app without local environment configuration. | Replit provides browser IDE, AI coding, hosting, and custom domain in a single environment — no setup. |
| **Replit** | Real-time pair programming | Engineering pair, mentor/mentee | Two developers need to work on the same codebase live without merge conflicts. | Multiplayer IDE editing with per-user cursors and inline comments — like Google Docs for code. |
| **Lovable** | Non-developer app creation | Operator, PM, domain expert | A business user needs a custom internal tool but has no developer budget. | Lovable generates a working full-stack application from a natural language product description. |
| **Claude.ai** | Workflow automation (no API) | Operations, Back-office | Repetitive cross-application tasks consume hours of manual work each week. | Computer Use drives the UI of any legacy desktop or web app without requiring an integration. |
| **n8n** | Custom AI workflow engineering | Technical ops, Platform team | Team needs a bespoke AI pipeline: document ingestion → chunking → embedding → retrieval. | n8n's LangChain nodes wire together a production RAG pipeline with full control and self-hosted data. |

---

## Project, Goal & Task Management

> Linear is the benchmark for engineering-centric task management; Notion provides structural flexibility; Miro supports visual planning; n8n automates the bridges. The superproduct must serve both structured (Linear-style) and exploratory (Miro-style) planning without requiring two separate tools.

| Product | Use Case | Persona | Trigger | Outcome |
|---------|----------|---------|---------|----------|
| **Linear** | Sprint cycle management | Engineering team, Scrum Master | Two-week sprints need structured scope, velocity tracking, and carry-over logic. | Linear Cycles auto-manage scope, track velocity, and roll unfinished issues with a single click. |
| **Linear** | Strategic initiative tracking | VP Engineering, Head of Product | Multiple projects must be linked to a company-level strategic goal. | Initiatives aggregate child project progress into a single leadership-facing dashboard. |
| **Notion** | Cross-functional project hub | Project Manager, Team Lead | Tasks, docs, timelines, and stakeholder comms live in different tools. | Notion database with Kanban, Timeline, and Calendar views centralises all project artefacts. |
| **Notion** | OKR management | Leadership, Strategy team | Quarterly OKRs need to be set, tracked, and reviewed systematically. | OKR database links Objectives to Key Results; Rollups surface aggregate progress automatically. |
| **Miro** | Roadmap planning workshop | Product leadership, PMs | A quarterly roadmap needs stakeholder input before it is finalised. | Miro visual roadmap canvas with TalkTrack for async review and dot-voting for prioritisation. |
| **n8n** | Cross-tool project automation | Ops, Engineering lead | When a Linear issue moves to 'Done', a Notion doc must be created and Slack notified. | n8n workflow triggers on Linear webhook, creates the Notion page, and posts the Slack message — automatically. |
| **Zapier** | Task creation from email | Manager, Account Manager | Important commitments arriving by email need to become tasks in Linear or Notion. | Zapier Agent reads incoming emails, classifies action items, and creates the right task in the right tool. |

---

## Communication, Presentations & Content

> Superhuman dominates email intelligence; Gamma commoditises slide creation; Claude handles written communication at scale; Notion manages the editorial pipeline. The superproduct must let content flow seamlessly: email thread → Notion doc → Gamma deck → LinkedIn post — with maintained brand voice.

| Product | Use Case | Persona | Trigger | Outcome |
|---------|----------|---------|---------|----------|
| **Superhuman** | Inbox zero at speed | Executive, Account Executive | 150+ daily emails are consuming hours and causing important messages to be missed. | Split Inbox, keyboard shortcuts, and AI triage let users process every email in seconds — consistently. |
| **Superhuman** | Voice-consistent email drafting | Sales rep, Exec, Consultant | Outbound emails must sound human and on-brand, not generic AI-generated. | Instant Reply learns the user's written voice from history and generates authentic draft replies. |
| **Gamma** | Investor pitch deck | Founder, CFO | A compelling pitch is needed with no dedicated designer on the team. | Gamma generates a structured, beautifully themed deck from a narrative outline in under five minutes. |
| **Gamma** | Client proposal as a webpage | Consultant, Agency, Sales | A proposal must be shareable without requiring a PDF download or PowerPoint. | Gamma renders proposals as responsive web pages — live, linkable, and trackable for opens. |
| **Claude.ai** | Multi-channel comms at scale | Marketing, Comms, HR | Same message must be adapted for email, Slack, LinkedIn, and press in consistent tone. | Claude generates format-specific variants from a single brief, applying per-channel tone rules. |
| **Notion** | Editorial calendar management | Content team, Marketing | Blog, social, and campaign content must be planned, assigned, and tracked to publish. | Calendar view with Idea → Draft → Review → Published workflow and owner assignments. |
| **Zapier** | Social media distribution pipeline | Marketing Ops | Blog posts need to be automatically converted and distributed across multiple channels. | Zapier Agent reads new Notion pages, reformats for each platform, and schedules posts via channel APIs. |

---

## Automation & Process Orchestration

> Three distinct automation philosophies: n8n (open-source, AI-native, self-hostable), Zapier (breadth-first, accessible, 8,000+ connectors), Claude Computer Use (API-free, UI-level). The superproduct needs a native orchestration layer covering all three modes.

| Product | Use Case | Persona | Trigger | Outcome |
|---------|----------|---------|---------|----------|
| **n8n** | Multi-agent AI pipeline | Platform team, AI engineer | A complex task — research, write, review, publish — must be distributed across specialist agents. | n8n orchestrator agent delegates to researcher, writer, and QA sub-agents; results are aggregated and published. |
| **n8n** | Self-hosted RAG pipeline | Data team, Compliance-heavy org | Sensitive documents must be chunked, embedded, and retrieved without leaving company infrastructure. | n8n wires document ingestion → chunking → vector DB embedding → retrieval using self-hosted models. |
| **n8n** | MCP server for internal tools | Engineering team, Platform eng | Internal APIs need to be exposed to AI agents like Claude or Cursor. | n8n workflow becomes an MCP server; agents can call internal APIs via standard MCP protocol. |
| **Zapier** | Legacy process automation | Ops, Backoffice | Daily tasks span multiple SaaS tools that need connecting but have no in-house dev capacity. | Zapier Copilot builds the connecting workflow from a plain English description in minutes. |
| **Zapier** | Cross-app AI agent | Sales, Customer Success | An AI agent needs to read CRM data, draft a personalised email, and log the activity — all in one flow. | Zapier Agent reasons across HubSpot, Gmail, and Notion to complete the multi-app task autonomously. |
| **Claude.ai** | Legacy desktop automation | Operations, Finance, Legal | Daily tasks run in desktop applications with no public API and no integration options. | Computer Use controls the application's UI directly — data entry, extraction, and cross-app orchestration. |
| **Replit** | Microservice deployment | Developer, DevOps | A small service needs to be built and deployed quickly without infrastructure overhead. | Replit Agent writes the service, handles hosting, and assigns a domain — infrastructure is abstracted away. |
| **Lovable** | Internal tool creation | Ops, domain expert | A business team needs a custom portal or dashboard that no off-the-shelf SaaS provides. | Lovable generates the full-stack internal tool from a natural language spec; GitHub export for production. |

---

## Knowledge Continuity & Organisational Memory

> Every product holds a fragment: Obsidian (personal), Perplexity Spaces (research), Notion (structured), Granola (meetings), Linear (engineering decisions), Superhuman (correspondence), n8n (automation logic). The superproduct's defining advantage is unifying all fragments into one queryable, AI-readable memory layer.

| Product | Use Case | Persona | Trigger | Outcome |
|---------|----------|---------|---------|----------|
| **Obsidian** | Vault as persistent AI context | Knowledge worker, researcher | AI conversations start from zero every time; context is lost between sessions. | The Obsidian vault provides persistent background context; AI agents read your notes before responding. |
| **Claude.ai** | Projects & Memory | Any recurring user | The same user must re-explain their context, preferences, and goals in every new session. | Projects retain all shared files and instructions; Memory persists personal preferences indefinitely. |
| **Perplexity** | Spaces | Research team | The same competitive research gets redone by multiple team members independently. | A shared Space retains all source libraries and prior search threads — the team builds on prior work. |
| **Granola** | Searchable meeting archive | PM, Account Manager, Executive | A decision was made six months ago in a call — nobody remembers the details. | Granola natural-language search returns the exact meeting moment with speaker attribution. |
| **Notion** | Backlink knowledge graph | Entire organisation | Knowledge is captured but not connected — pages are siloed and patterns are invisible. | Bidirectional backlinks create an emergent graph; AI Q&A traverses it to answer cross-domain questions. |
| **Linear** | Engineering decision history | Developer, Tech lead, auditor | Why was this architectural decision made six months ago? The context is lost in Slack. | Every Linear issue retains its full comment thread, status history, and linked design/PR artefacts. |
| **Superhuman** | Semantic email archive | Executive, Account Executive | Important context from past correspondence is buried in a search-hostile inbox. | Ask AI queries the full email history in natural language: 'What was the final price we agreed with Acme?' |
| **n8n** | Workflow execution log | Platform team, Ops | What exactly happened in last Tuesday's automated pipeline, and where did it fail? | n8n's execution history logs every input, output, and branch decision — the automation is fully auditable. |

---
