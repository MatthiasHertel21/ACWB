# vntrAI – Konzeptdokument

> Reverse-Engineering des Konzepts aus dem Live-Codestand  
> Stand: April 2026 · Geeignet als Blaupause für vertikale Anwendungen auf Basis der vntrAI-Plattform

---

## Inhaltsverzeichnis

1. [Anwendungsidee](#1-anwendungsidee)
2. [Zielgruppe & Positionierung](#2-zielgruppe--positionierung)
3. [Kern-Konzepte & Primitive](#3-kern-konzepte--primitive)
4. [Feature-Module im Überblick](#4-feature-module-im-überblick)
5. [Kern-Usecases](#5-kern-usecases)
6. [Architektur](#6-architektur)
7. [Datenmodell-Grundstruktur](#7-datenmodell-grundstruktur)
8. [Erweiterbarkeit & Ableitbarkeit](#8-erweiterbarkeit--ableitbarkeit)

---

## 1. Anwendungsidee

### Kern-Vision

**vntrAI** ist eine **KI-Team-Plattform**: Nutzer bauen sich ein virtuelles Team aus konfigurierbaren KI-Experten auf und setzen dieses Team für konkrete Arbeitsaufgaben ein – von schnellen Fachfragen bis zu mehrstufigen Strategieprojekten.

Die zentrale Analogie ist die eines **internen Beratungs- und Ausführungsteams**, das jederzeit verfügbar ist, sich spezialisieren lässt und keine Kapazitätsgrenzen kennt.

### Drei Betriebsmodi der Plattform

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   KONVERSATION          AUTOMATION          VALIDIERUNG         │
│                                                                 │
│   Dialogbasierter       Strukturierte       Wissenschaftliche   │
│   Wissensaustausch      Workflow- & Agen-   Hypothesen- und     │
│   mit KI-Experten       ten-Ausführung      Ideenprüfung        │
│                                                                 │
│   Think Tank            Workflows           Validation Lab      │
│   Idea Lab              Agenten             Synthetic Users     │
│   Deep Research         Automationen        Experiment-Design   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Was vntrAI nicht ist

- Kein klassischer Chatbot (Chat ist nur einer von vielen Modi)
- Kein generisches LLM-Wrapper-Tool (jede KI-Einheit hat Persönlichkeit, Wissen, Werkzeuge)
- Kein reines Projektmanagement-Tool (KI führt aktiv aus, nicht nur dokumentiert)

---

## 2. Zielgruppe & Positionierung

### Primäre Zielgruppe

| Segment | Bedarf |
|---|---|
| **Startups & Gründer** | Strategieberatung, Marktvalidierung, Pitch-Vorbereitung ohne externe Berater |
| **Innovation-Teams** | Ideenentwicklung, Hypothesentests, Marktforschung mit KI-Unterstützung |
| **Produktmanager** | Anforderungsanalyse, User Research, Prozessmodellierung |
| **Strategen & Führungskräfte** | Marktanalysen, Entscheidungsunterstützung, Projektbegleitung |
| **Forschungsabteilungen** | Literaturrecherche, Signalauswertung, strukturierte Experimente |

### Positionierung

vntrAI positioniert sich zwischen:
- **Generischen KI-Assistenten** (zu generisch, kein Teamkonzept, kein Workflow)
- **Enterprise Process Automation** (zu technisch, kein natürlichsprachiger Zugang, keine KI-native Architektur)

Das Alleinstellungsmerkmal: **KI-Personas mit Wissen + autonome Ausführung + Validierungsinfrastruktur** in einer integrierten Plattform.

---

## 3. Kern-Konzepte & Primitive

Diese fünf Grundkonzepte sind die Bausteine aller Features:

### 3.1 Experte (Expert)

Ein **Experte** ist eine vollständig konfigurierbare KI-Persona:

```
Expert
  ├── Identität:        Name, Titel, Avatar (Bild oder Emoji)
  ├── Verhalten:        system_prompt, tone_of_voice, creativity_level
  ├── Wissen:           context, expert_knowledge[], expert_files[], datasets[]
  ├── Werkzeuge:        tools[] (web_search, gmail, drive, github, mcp…)
  ├── Fähigkeiten:      expertise_areas[], strengths[]
  ├── Modell:           llm_model (pro Experte wählbar: Gemini, GPT-5, …)
  └── Regeln:           knowledge_rules[] (condition → action)
```

**Expertentypen**: Subject Matter Expert · Coordination Expert · Synthetic User

Experten sind die „Mitarbeiter" – sie führen Aufgaben aus, beantworten Fragen, verkörpern Personas. Alle anderen Konzepte nutzen Experten als Ausführungsschicht.

### 3.2 Agent

Ein **Agent** ist eine autonome, zielorientierte KI-Einheit:

```
Agent
  ├── Ziel:             goal_prompt (Was soll erreicht werden?)
  ├── Basis-Experte:    primary_expert_id
  ├── Autonomie:        autonomy_level + policy_config {
  │                       autonomy, constraints, escalation, kill_switch
  │                     }
  ├── Team:             agent_experts[], agent_workflows[], agent_datasets[]
  └── Output-Vorlagen:  agent_canvas_templates[]
```

Agenten unterscheiden sich von Experten durch **eigenständige Planung und Ausführung**: Der Agent erstellt einen strukturierten Plan, führt ihn durch, lernt daraus und eskaliert bei Unsicherheit an den Menschen.

**Ausführungsloop**: `Ziel → Plan generieren → Tasks ausführen → Decision Points → Learnings`

### 3.3 Workflow

Ein **Workflow** ist ein strukturierter, linearer Arbeitsprozess:

```
Workflow Template
  └── Tasks[] {
        name, prompt, expert_id,
        order_index, human_in_loop,
        tools[], datasets[], integrations[]
      }
```

Workflows sind reproduzierbar und teilbar. Sie können manuell oder automatisch (durch E-Mail-Trigger, Zeitplan) gestartet werden. Jede Ausführung ist eine isolierte **Instanz** mit eigenem Status.

### 3.4 Knowledge (Wissen)

Wissen ist das Gedächtnis der Plattform. Es gibt drei Ebenen:

```
Organization Knowledge Pool    ← Geteiltes Org-Wissen (alle Experten zugänglich)
  └── Expert Knowledge         ← Experten-spezifisches Wissen
        └── Agent Knowledge    ← Agent-spezifische Learnings (aus Ausführungen)
```

Wissen kann manuell erstellt, aus Dokumenten importiert, von URLs gescrapt oder automatisch aus Agenten-Sessions extrahiert werden. Es wird als Kontext in LLM-Prompts injiziert.

### 3.5 Ressourcen-Ökosystem

Alle Kernentitäten sind durch ein gemeinsames **Ressourcen-Modell** verbunden:

```
Jede Entität (Expert, Agent, Workflow, Projekt, …) kann haben:
  ├── Datasets        (strukturierte Datensätze als Kontext)
  ├── Integrations    (Gmail, Drive, GitHub, MCP)
  ├── Files           (hochgeladene Dokumente)
  ├── Knowledge       (Wissenseinträge)
  └── Canvas Templates (strukturierte Output-Vorlagen)
```

Dieses konsistente Ressourcen-Muster macht die Plattform kompositionell: Ressourcen können zwischen Entitäten geteilt, zugewiesen und entzogen werden.

---

## 4. Feature-Module im Überblick

### 4.1 Think Tank (Wissenskonversation)

**Kernidee**: Ein persistenter, multi-expertenbasierter Gesprächsraum.

| Funktion | Beschreibung |
|---|---|
| Multi-Experten-Konversation | Beliebig viele Experten gleichzeitig in einer Conversation |
| Echtzeit-Streaming | Antworten erscheinen live per Zeichen-für-Zeichen-Streaming |
| Deep Research | KI-gestützte Webrecherche mit verifizierbaren Quellen-Citations |
| Datei-Upload | Dokumente als Gesprächskontext hochladen |
| Kontext-Badges | Wissensbausteine aus der Plattform direkt in Nachrichten referenzieren |
| Guided Mode | Strukturierter Gesprächsmodus für geführte Analysen |
| PDF-Export | Gesamte Conversation als PDF exportieren |
| Source Registry | Trust-basiertes Quellen-Management mit Domain-Konfiguration |

### 4.2 KI-Experten-Bibliothek

**Kernidee**: Verwaltung und Konfiguration aller KI-Teammitglieder.

| Funktion | Beschreibung |
|---|---|
| Expert Concierge | KI-generierte Expertenprofile aus freier Beschreibung |
| Wissensverwaltung | Wissensregeln, Dateien, Datasets pro Experte |
| Kategorie-Manager | Experten nach eigenen Fachkategorien organisieren |
| Import / Export | Portable Expertenprofile als JSON für Workspace-Transfer |
| Klonen | Bestehende Experten als Ausgangsbasis duplizieren |

### 4.3 KI-Agenten

**Kernidee**: Autonome Ausführungseinheiten mit Human-in-the-Loop-Kontrolle.

| Funktion | Beschreibung |
|---|---|
| Start-Wizard | 7-Schritt-Assistent für Session-Konfiguration (Inputs, Kontext, Dateien, Integrationen, Deliverables, KI-Matching, Bestätigung) |
| Live-Planansicht | Echtzeit-Statusanzeige des KI-generierten Ausführungsplans |
| Decision Points | Agent eskaliert bei Unsicherheit mit Handlungsalternativen zur Auswahl |
| Guardrails | Budget-Limits, Max-Aktionen, Kill-Switch, Eskalationsschwellen |
| Lernendes System | Erkenntnisse aus Sessions werden automatisch extrahiert und gespeichert |
| Canvas-Outputs | Strukturierte Ergebnisse auf definierten Output-Vorlagen |
| Policy-Config | Granulare Kontrolle: welche Aktionen brauchen Freigabe, welche nicht |

### 4.4 Workflows

**Kernidee**: Reproduzierbare, exportierbare Arbeitsprozesse.

| Funktion | Beschreibung |
|---|---|
| Template-Bibliothek | Wiederverwendbare Workflow-Vorlagen durchsuchen und starten |
| KI-Generierung | Workflows aus natürlichsprachlicher Beschreibung erzeugen |
| Variablen-System | Dynamische Input-Variablen in Task-Prompts |
| Readiness-Check | KI-Analyse der Task-Prompts vor Ausführung |
| Human-in-the-Loop | Pro Task konfigurierbare Freigabe-Gates |
| Export: PDF/TXT/Drive | Workflow-Ergebnisse in verschiedene Formate exportieren |
| Marketplace | Workflows kaufen und verkaufen |

### 4.5 Automationen

**Kernidee**: Ereignisgesteuerte Workflow-Ausführung ohne manuellen Start.

| Trigger | Beschreibung |
|---|---|
| E-Mail-Trigger | Gmail-Posteingang mit Filterregeln (Absender, Betreff, Labels, Anhang) |
| Zeitbasiert | Stündlich, täglich, wöchentlich, monatlich oder beliebiges Cron-Pattern |

### 4.6 Projekte

**Kernidee**: KI-geführte Mehrstufenprojekte mit Gedächtnis, Pivots und Kollaboration.

| Funktion | Beschreibung |
|---|---|
| Phasen-Plan | KI generiert strukturierten Plan mit Phasen und Tasks |
| Projekt-Gedächtnis | Kontext wird über die gesamte Projektlaufzeit akkumuliert |
| Pivot-System | KI empfiehlt Strategiewechsel; Advance / Loop / Branch zwischen Phasen |
| Journey Canvas | Visueller Phasengraph mit Pivot-Nodes und Abstammungs-Verfolgung |
| Risikobewertung | Automatische Phasenrisiko-Berechnung |
| Öffentliches Sharing | Projekte per Link öffentlich teilbar (ohne Login) |
| Kollaboration | Teammitglieder per E-Mail-Einladung |

### 4.7 Validation Lab

**Kernidee**: Wissenschaftlich strukturierte Produktideen- und Markthypothesenvalidierung mit KI.

| Funktion | Beschreibung |
|---|---|
| Validation Concierge | KI-Wizard erstellt vollständiges Validierungsprojekt aus Beschreibung |
| Hypothesen-Tracking | Bestätigung/Ablehnung durch gemessene Evidenz |
| Synthetic User Panels | KI-Personas als simulierte Zielgruppen-Teilnehmer |
| Dimension-Scores | Multidimensionale Bewertung der Idee (0–100 je Dimension) |
| Experiment-Batch | Mehrere Experimente gleichzeitig ausführen |
| Interview-Leitfäden | KI generiert strukturierte Interview-Scripts |
| Lifecycle | Planning → Ongoing → Completed → Archived |

### 4.8 Idea Lab

**Kernidee**: Geführte Ideenentwicklung mit automatischem Live-Scoring.

| Funktion | Beschreibung |
|---|---|
| Stream Types | Orgweit konfigurierbare Konversationstypen mit Ziel, System-Prompt und Bewertungsdimensionen |
| Live-Scoring | Automatische Kriterien-Bewertung nach jeder Nutzereingabe |
| Konfidenz-Verlauf | Scoring-History zeigt Entwicklung der Idee über Gesprächsverlauf |

### 4.9 Process Mapping

**Kernidee**: Visueller Geschäftsprozess-Editor mit KI-Begleitung.

| Funktion | Beschreibung |
|---|---|
| Interaktiver Canvas | React-Flow-basierter Prozessknoteneditor |
| Ressourcen-Verknüpfung | Nodes mit Experten, Agenten, Workflows, Synthetic Users verlinken |
| Process Map Chat | KI-Assistent kennt den Prozess und schlägt Verbesserungen vor |
| Scouts | KI-Spezialisten analysieren oder führen einzelne Prozessknoten aus |

### 4.10 Wissensmanagement

**Kernidee**: Zentrales, strukturiertes Organisationswissen als KI-Kontext.

| Funktion | Beschreibung |
|---|---|
| Knowledge Hub | Wissenseinträge mit Levels (novice → thought_leader) |
| Organization Knowledge Pool | Geteiltes Wissen für alle Experten der Org |
| Bulk-Import | Massenimport aus CSV oder Text |
| Knowledge Transfer | Wissen zwischen Experten und Agenten übertragen |
| Datasets | Strukturierte Datensätze (Text-Chunks, Dateien, URLs) als Kontext-Lieferanten |
| Source Registry | Trust-bewertete Quellen mit Citation-Tracking |

### 4.11 Synthetic Users

**Kernidee**: KI-generierte Zielgruppenpersonas für User Research und Simulationen.

| Funktion | Beschreibung |
|---|---|
| Persona-Generierung | Aus demografischen / psychografischen Parametern vollständige Personas erzeugen |
| Persona-Attribute | Alter, Beruf, Werte, Pain Points, Ziele als strukturierte Daten |
| Einsatz | In Validation Lab Panels, Think Tank Conversations, Agenten-Teams |

### 4.12 Marketplace

**Kernidee**: Interner Marktplatz für KI-Ressourcen-Austausch.

| Funktion | Beschreibung |
|---|---|
| Handelbare Ressourcen | Workflow Templates, Agent Templates |
| Credits-Kaufabwicklung | Erwerb über Plattform-Credits |
| Seller Dashboard | Eigene Listings verwalten |
| KI-Beschreibungen | Automatisch generierte Marktplatz-Beschreibungen |

### 4.13 Integrationen

**Kernidee**: Externe Werkzeuge als native Tool-Calls für Experten und Agenten.

| Integration | Fähigkeiten |
|---|---|
| Gmail | E-Mails lesen, schreiben, OAuth Watch für Trigger |
| Google Drive | Dateien lesen/schreiben, Dokumente parsen |
| GitHub | Repository-Zugriff, Code-Analyse |
| MCP | Beliebige externe Tools über Model Context Protocol |
| Web Search | Perplexity-basierte Websuche mit Quellen |
| Web Scrape | URL-Inhalt zu Markdown |

### 4.14 Plattform-Infrastruktur

| Modul | Beschreibung |
|---|---|
| Multi-Tenancy | Organisations-Workspaces mit Rollen (super_admin / org_admin / org_member) |
| Credits-System | Pay-per-Use-LLM-Kosten, Wallets, Transaktionshistorie |
| Subscription | Stripe-basierte Pläne mit Modul-Zugangskontrolle |
| Intelligence Score | Reifegradmesser des KI-Teams (Seniority-Level-Progression) |
| Onboarding | Geführter Einführungsflow mit Milestones und Credit-Boni |
| Admin Panel | Nutzer, Module, Modell-Preise, News, Stage-Transfer |
| Internationalisierung | Deutsch / Englisch (react-i18next) |

---

## 5. Kern-Usecases

### UC-01: Schnelle Fachfrage im Team

**Akteur**: Nutzer mit bestehendem KI-Team  
**Einstieg**: Dashboard-Suchfeld oder Think Tank  
**Flow**:
1. Nutzer tippt Frage in Dashboard → System erkennt Frage-Intent → öffnet Think Tank mit vorausgefülltem Prompt
2. Relevante Experten sind der Conversation zugewiesen (oder werden hinzugefügt)
3. Experten antworten live-streamend mit ihrer individuellen Perspektive
4. Nutzer vertieft per Dialog; optionale Deep-Research (Webquellen) wird ergänzt
5. Conversation wird gespeichert; Erkenntnisse können als Wissen exportiert werden

**Wert**: Sofortiger Zugang zu multidisziplinärem Fachwissen ohne Scheduling-Overhead

---

### UC-02: Wiederkehrende Aufgabe automatisieren

**Akteur**: Nutzer der regelmäßig gleichartige Aufgaben hat (z. B. wöchentlicher Marktreport)  
**Einstieg**: Workflow-Bibliothek → Template auswählen oder erstellen  
**Flow**:
1. Workflow-Template mit Tasks, Experten-Rollen und Tool-Zugang konfigurieren
2. Automation anlegen: Trigger (z. B. jeden Montag 08:00) → Workflow
3. Bei Aktivierung: Tasks werden sequenziell mit den zugewiesenen Experten ausgeführt
4. Human-in-the-Loop Gates ermöglichen gezielte manuelle Eingriffe
5. Ergebnis wird in My Work angezeigt; Export nach PDF, TXT oder Google Drive

**Wert**: Reproduzierbare KI-Arbeit ohne täglichen manuellen Aufwand

---

### UC-03: Strategieprojekt durchführen

**Akteur**: Produkt- oder Strategie-Verantwortlicher  
**Einstieg**: Projekte → Neues Projekt anlegen  
**Flow**:
1. KI generiert aus Beschreibung ein Projektbriefing und einen strukturierten Phasenplan
2. Experten werden dem Projekt zugewiesen; Risikobewertung pro Phase
3. Tasks werden iterativ von Experten ausgeführt; Ergebnisse akkumulieren
4. Am Ende jeder Phase: KI bewertet ob Fortfahren, Iterieren oder Pivot
5. Entscheidungslog und Journey Canvas dokumentieren den Projektverlauf
6. Projekt kann per Share-Link öffentlich geteilt werden

**Wert**: KI als aktiver Mitarbeiter in unternehmensrelevanten Vorhaben, nicht nur als Hilfsmittel

---

### UC-04: Produktidee validieren

**Akteur**: Gründer oder Produktmanager mit neuer Idee  
**Einstieg**: Idea Lab (Quick-Check) → Validation Lab (structured)  
**Flow**:
1. **Idea Lab**: Nutzer startet einen Stream (z. B. „Pitch-Prüfung"), beschreibt Idee; KI bewertet in Echtzeit anhand definierter Dimensionen (Marktgröße, Differenzierung, Machbarkeit, …)
2. **Validation Lab**: Validation Concierge generiert vollständiges Validierungsprojekt mit Hypothesen und Experiment-Design
3. Synthetic User Panels simulieren Zielgruppen-Feedback
4. Experimente werden individuell oder als Batch ausgeführt
5. Dimension-Scores und Konfidenz-Level zeigen Gesamtbewertung
6. Interview-Leitfäden für echte Validierung werden generiert

**Wert**: Strukturierte Validierungsarbeit in Stunden statt Wochen ohne externe Marktforschungsmandante

---

### UC-05: Autonomen Agenten beauftragen

**Akteur**: Fortgeschrittener Nutzer mit komplexer, mehrstufiger Aufgabe  
**Einstieg**: Agenten → Agent auswählen → Session starten  
**Flow**:
1. Start-Wizard: Aufgabenbeschreibung, Kontext, Dateien, Integrationen, erwartete Deliverables konfigurieren
2. KI-Matching schlägt passende Experten, Workflows und Ressourcen vor
3. Agent generiert strukturierten Ausführungsplan
4. Tasks werden autonom ausgeführt; Tool-Calls (Websuche, Drive, Gmail) integriert
5. Bei Unsicherheit: Decision Points mit Handlungsalternativen → Nutzer wählt
6. Ergebnis-Canvases, Learnings und Session-Protokoll als Output

**Wert**: Delegierbare komplexe Aufgaben an KI mit definierter Autonomiegrenze und Kontrollpunkten

---

### UC-06: Geschäftsprozess modellieren und optimieren

**Akteur**: Operations Manager oder Business Analyst  
**Einstieg**: Process Mapping → Neue Map anlegen  
**Flow**:
1. Prozessschritte als Nodes anlegen; Verbindungen (Bridges) definieren
2. Nodes mit Experten, Agenten oder Workflows verknüpfen (Ressourcen-Links)
3. KI-Assistent (Process Map Chat) analysiert den Prozess und gibt Optimierungsvorschläge
4. Scouts prüfen oder führen einzelne Prozessknoten aus
5. Map exportierbar und in Orgkontext teilbar

**Wert**: KI-gestützte Prozessoptimierung mit direktem Bezug zu ausführbaren KI-Ressourcen

---

## 6. Architektur

### 6.1 Überblick

vntrAI folgt einer **BaaS-zentrierten Drei-Schicht-Architektur** ohne dedizierten Application-Server:

```
┌──────────────────────────────────────────────────────────────┐
│  BROWSER                                                     │
│  React 18 SPA (Vite + TypeScript + Tailwind CSS)             │
│  ┌──────────────┐  ┌────────────────┐  ┌──────────────────┐ │
│  │ React Router │  │ TanStack Query │  │ Supabase Realtime│ │
│  │ ~55 Routen   │  │ (Server State) │  │ (WS Streaming)   │ │
│  └──────────────┘  └────────────────┘  └──────────────────┘ │
└──────────────────────────────┬───────────────────────────────┘
                               │ HTTPS
┌──────────────────────────────▼───────────────────────────────┐
│  SUPABASE (BaaS)                                             │
│  ┌──────────────────┐  ┌────────────┐  ┌───────────────────┐│
│  │ PostgreSQL 14    │  │ Auth (JWT) │  │ Storage (Buckets) ││
│  │ ~130 Tabellen    │  │ GoTrue     │  │ workflow-files…   ││
│  │ RLS gesichert    │  │ Email Hooks│  │                   ││
│  └──────────────────┘  └────────────┘  └───────────────────┘│
│  ┌──────────────────────────────────────────────────────────┐│
│  │  Edge Functions (Deno) · 89 Funktionen                   ││
│  │  ┌─────────────┐  ┌──────────────┐  ┌─────────────────┐ ││
│  │  │ LLM-Calls   │  │ Integrationen│  │ Plattform-Svc.  │ ││
│  │  │ Execution   │  │ Gmail/Drive  │  │ Stripe/Sched.   │ ││
│  │  └─────────────┘  └──────────────┘  └─────────────────┘ ││
│  └──────────────────────────────────────────────────────────┘│
└──────────────────────────────┬───────────────────────────────┘
                               │
┌──────────────────────────────▼───────────────────────────────┐
│  EXTERNE DIENSTE                                             │
│  OpenRouter / OpenAI / Anthropic / Google · Stripe           │
│  Perplexity (Websearch) · Gmail / Drive / GitHub / MCP       │
└──────────────────────────────────────────────────────────────┘
```

### 6.2 Frontend-Stack

| Technologie | Zweck |
|---|---|
| React 18 + TypeScript + Vite | SPA, typsicheres Rendering |
| React Router v7 (~55 Routen) | Client-Side Routing |
| TanStack React Query v5 | Server-State-Management (kein Redux/Zustand) |
| shadcn/ui + Radix UI | Accessible UI-Komponenten |
| Tailwind CSS | Utility-first Styling |
| next-themes | Light/Dark-Mode |
| react-i18next | DE/EN-Internationalisierung |
| @xyflow/react | Interaktive Graphen (Process Mapping, Journey Canvas) |
| recharts | Dashboard-Charts und Score-Visualisierungen |
| jspdf / docx / pptxgenjs / exceljs | Multi-Format-Export |
| framer-motion | UI-Animationen |
| react-hook-form + zod | Formular-Validierung |

**State-Strategie**: Ausschließlich React Query für Server-State; kein globaler Store. Lokaler UI-State per `useState`. Alle 106 Custom Hooks folgen dem Pattern `useQuery` + `useMutation` + Cache-Invalidierung.

### 6.3 Backend-Schicht (Edge Functions)

89 Deno-basierte Edge Functions in vier Kategorien:

| Kategorie | Anzahl | Beispiele |
|---|---|---|
| **KI-Ausführung** | ~15 | `execute-agent`, `execute-workflow`, `execute-project` |
| **Generierung** | ~14 | `generate-expert`, `generate-workflow`, `generate-validation-project` |
| **KI-Analyse** | ~9 | `chat-with-experts`, `deep-research`, `idea-lab-chat` |
| **Wissensmanagement** | ~9 | `process-knowledge`, `bulk-import-knowledge`, `transfer-knowledge` |
| **Validierung** | ~6 | `run-validation-experiment`, `design-validation-experiments` |
| **Integrationen** | ~6 | `gmail`, `google-drive`, `mcp-client`, `manage-credentials` |
| **Plattform** | ~16 | `stripe-webhook`, `scheduler-automations`, `poll-email-triggers` |

**Interne Function-zu-Function-Kommunikation** bildet einen impliziten DAG:
```
execute-agent
  └── generate-agent-plan
  └── execute-agent-plan
        ├── execute-workflow
        │     └── web-search / google-drive / gmail
        ├── chat-with-experts
        │     └── deep-research → web-search / web-scrape
        └── process-agent-knowledge
```

### 6.4 LLM-Schicht

**Zentrale Abstraktion** (`_shared/llm-config.ts`): 5 Provider hinter einer einheitlichen API.

```
Provider-Hierarchie:
  lovable    → Entwicklung (Lovable AI Gateway)
  openrouter → Produktion (Standard)
  openai     → Direktzugriff (optional)
  anthropic  → Direktzugriff (optional)
  google     → Direktzugriff (optional)
```

**Drei Qualitätsstufen**:
- `fast` – Gemini 2.0 Flash / GPT-4o-mini (schnell, günstig)
- `balanced` – Gemini Pro 1.5 / GPT-4o (Standard)
- `powerful` – Gemini 2.5 Pro / Claude 3.5 Sonnet (komplex)

**Automatisches Fallback**: Bei Ausfall eines Providers wird der nächste in der Hierarchie verwendet (`callLLMWithFallback`).

**Per-Experte-Modellwahl**: Jeder Experte und Agent kann ein individuelles LLM-Modell haben – granulares Kosten-/Qualitätsmanagement.

### 6.5 Authentifizierung & Autorisierung

| Aspekt | Lösung |
|---|---|
| Auth-Provider | Supabase GoTrue (JWT, OAuth, Magic Links) |
| Token-Storage | localStorage mit Auto-Refresh |
| Datenbankzugriff | Row-Level Security (RLS) auf allen Tabellen |
| Rollenmodell | `super_admin` / `org_admin` / `org_member` |
| Rollen-Lookup | SQL-Hilfsfunktionen: `is_org_member`, `get_user_org_role`, `has_org_permission` |
| JWT in Edge Functions | Manuell geprüft (nicht durch Supabase-Infrastruktur) |
| Email Branding | Custom `auth-email-hook` mit React-Email-Templates |

### 6.6 Echtzeit

LLM-Antworten werden über einen **Datenbank-Polling-basierten Pseudo-Streaming**-Ansatz realisiert:

1. Edge Function schreibt Nachricht in DB-Tabelle
2. Supabase Realtime (`LISTEN/NOTIFY`) sendet INSERT-Event per WebSocket
3. Browser rendert neue Daten sofort

Vorteil: Kein separater WebSocket-Server; vollständig ins Supabase-Ökosystem integriert. Nachteil: Keine echte Token-für-Token-Streaming-Latenz.

### 6.7 Credits & Monetarisierung

```
Nutzer-Wallet
  └── credit_transactions (jeder LLM-Call: -cost)
        └── cost_history (model, cost, task_id, session_id)

Modell-Preise: ai_model_pricing (admin-konfigurierbar)
Subscription:  subscription_plans → module_subscriptions (Feature-Freischaltung)
Payments:      Stripe (Checkout, Customer Portal, Webhooks)
```

---

## 7. Datenmodell-Grundstruktur

### Organisations-Layer (Multi-Tenancy)

```
organizations
  └── organization_members (role: super_admin | org_admin | org_member)
        └── profiles (Benutzer)
```

Alle Ressourcen haben `organization_id` + `user_id`. RLS-Policies regeln Sichtbarkeit:
- Eigene Ressourcen: `user_id = auth.uid()`
- Organisations-Ressourcen: `is_org_member(auth.uid(), organization_id)`
- Öffentlich: `is_public = true`

### Ressourcen-Layer

```
organizations
  ├── experts         → expert_knowledge, expert_files, expert_datasets
  ├── agents          → agent_sessions   → agent_plan_tasks, agent_decisions
  ├── workflows       → workflow_tasks   → (result im task gespeichert)
  ├── projects        → project_tasks    → project_results, project_memory
  ├── validation_projects → validation_experiments → validation_experiment_results
  ├── idea_lab_sessions   → idea_lab_messages, idea_lab_criteria_scores
  ├── process_maps    → process_map_nodes → process_map_element_links
  └── organization_knowledge_pool
```

### Interaktions-Layer

```
conversations → messages (Realtime), conversation_files, conversation_runs
datasets      → dataset_chunks, dataset_files, dataset_urls
sources       → source_citations, source_verifications
```

### Plattform-Layer

```
subscriptions, wallets, credit_transactions, ai_model_pricing
platform_modules, module_subscriptions, subscription_plans
notifications, user_favorites, onboarding_bonuses
```

---

## 8. Erweiterbarkeit & Ableitbarkeit

### Konzeptionelle Extension Points

vntrAI ist so strukturiert, dass es als Plattform für vertikale Aplikationen dient. Die wichtigsten Erweiterungspunkte:

#### 8.1 Neue Experten-Typen

Die Expert-Entität ist der universelle Ausführungsprimitive. Neue Fachdomänen entstehen durch:
- Neue `expert_categories`
- Domänenspezifische `system_prompt`-Templates
- Spezialisierte `knowledge_rules`
- Eigene Tool-Sets (`tools[]`)

**Beispiel**: Pharmakovigilanz-Domäne – PV-Signal-Bewerter, Medical-Writer, Regulatory-Analyst als vorkonfigurierte Experten-Templates

#### 8.2 Neue Workflow-Templates

Workflows sind domänenspezifische Prozesse. Durch Starter-Templates (`seed-starter-resources`) können beim Onboarding einer neuen Org vollständige Workflow-Bibliotheken vorinstalliert werden.

#### 8.3 Neue Agenten-Templates

Agenten-Templates definieren autonome Einheiten für spezifische Domänenaufgaben. Die Policy-Config ermöglicht strikte Compliance-Guardrails für regulierte Branchen.

#### 8.4 Neue Canvas-Templates

Canvas-Templates definieren strukturierte Output-Formate. Domänenspezifische Vorlagen (z. B. Assessment-Berichte, regulatorische Dokumente, klinische Zusammenfassungen) lassen sich ohne Code-Änderungen hinzufügen.

#### 8.5 Validation Lab für spezifische Hypothesen-Typen

Stream Types (Idea Lab) und Validierungs-Dimensionen sind vollständig konfigurierbar. Domänenspezifische Bewertungskriterien (z. B. Safety-Score, Compliance-Score) können ohne Code-Änderungen definiert werden.

#### 8.6 MCP-Integration für Domänen-Tools

Das MCP-Protokoll erlaubt die Anbindung beliebiger externer Tools als native Agent-Fähigkeiten. Domänenspezifische Systeme (Literaturdatenbanken, ERP, LIMS, etc.) können über MCP-Server angebunden werden, ohne vntrAI-Code zu ändern.

### Ableitungs-Pattern für vertikale Anwendungen

```
vntrAI (Generische KI-Team-Plattform)
  │
  ├─► Fachdomäne: Pharmakovigilanz
  │     Erweiterungen: PV-Experten-Templates, Signal-Assessment-Workflows,
  │     GVP-konforme Validierungsdimensionen, MCP-Anbindung Literaturdatenbank
  │
  ├─► Fachdomäne: Legal Tech
  │     Erweiterungen: Juristen-Personas, Vertragsprüfungs-Workflows,
  │     Compliance-Agenten, Canvases für juristische Dokumente
  │
  ├─► Fachdomäne: Software-Entwicklung
  │     Erweiterungen: Dev-Experten, Code-Review-Workflows, GitHub-Integration,
  │     Agenten mit Code-Ausführungstools
  │
  └─► Fachdomäne: Marktforschung
        Erweiterungen: Research-Experten, Survey-Workflows, erweiterte
        Synthetic-User-Panels, Analysedimensionen
```

### Technische Erweiterungssicherheit

- **Neue DB-Tabellen**: Additive Migrationen; RLS-Muster ist etabliert und reproduzierbar
- **Neue Edge Functions**: Unabhängige Deno-Funktionen; keine Infrastrukturänderungen
- **Neue UI-Module**: Feature-Domain-Muster (`components/[domain]/`) ist konsistent
- **Neue LLM-Provider**: Einzige Änderung in `_shared/llm-config.ts`
- **Neue Integrationen**: Neue Edge Function + `integrations`-DB-Eintrag + Frontend-Seite

---

## Zusammenfassung: vntrAI als Plattform-Blaupause

| Dimension | Kern-Entscheidung |
|---|---|
| **Anwendungsparadigma** | KI-Team-Metapher: Experten als Mitarbeiter, nicht als Tools |
| **Ausführungsmodell** | Drei Modi: Dialog (Think Tank), Automation (Workflow/Agent), Validierung (Validation Lab) |
| **Architekturprinzip** | BaaS-First: Supabase als vollständiger Backend-Ersatz, Edge Functions für Business-Logik |
| **State-Management** | React Query ohne globalen Store; RLS als einziger Autorisierungs-Layer |
| **LLM-Strategie** | Provider-agnostisch mit automatischem Fallback; per-Experte Modellwahl |
| **Erweiterbarkeit** | Domänen-Templates (Experten, Workflows, Canvases) + MCP für externe Tools |
| **Monetarisierung** | Credits-System (Pay-per-LLM-Call) + Subscription (Feature-Freischaltung) |
| **Multi-Tenancy** | Organisation + persönlicher Workspace; RLS auf Datenbankebene |
