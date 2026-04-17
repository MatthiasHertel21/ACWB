# AI Workbench — Konzept: Artefakt-System (Executable Artifacts, Lifecycle, Runs, Contracts, Checkpoints)

Stand: 21. März 2026  
Status: Konsolidiertes Konzept (zusammengeführt aus 7 Quelldokumenten)  
Ersetzt:
- `docs/konzept-add-executable-artifacts.md`
- `docs/konzept-add-artifact-lifecycle.md`
- `docs/konzept-add-action-contracts.md`
- `docs/konzept-add-execution-runs.md`
- `docs/konzept-add-human-checkpoints.md`
- `docs/konzept-add-askme-artifact-progress.md`
- `docs/konzept-add-executable-artifacts-productization-gap.md`

Verwandte Dokumente: `docs/konzept.md`, `docs/konzept-domainpacks.md`,
`docs/konzept-lifecycle-dashboard.md`, `docs/konzept-knowledge-graph.md`, `docs/usecases.md`

---

## Inhaltsübersicht

- [Teil A — Executable Artifacts](#teil-a--executable-artifacts)
- [Teil B — Artifact Lifecycle](#teil-b--artifact-lifecycle)
- [Teil C — Action Contracts](#teil-c--action-contracts)
- [Teil D — Execution Runs](#teil-d--execution-runs)
- [Teil E — Human Checkpoints](#teil-e--human-checkpoints)
- [Teil F — AskMe Artifact Progress](#teil-f--askme-artifact-progress)
- [Teil G — Productization Gap & Implementierungsplan](#teil-g--productization-gap--implementierungsplan)

---

# Teil A — Executable Artifacts

Stand: 17. März 2026

## A.1 Ziel

Dieses Konzept präzisiert, was ein **Executable Artifact** im Kontext von AI Workbench / AIBoard sein soll.

Es beantwortet vier Fragen:

1. Was ist ein Executable Artifact fachlich?
2. Welche Mindestbestandteile muss es tragen?
3. Welche standardisierten Aktionen soll es auslösen oder erlauben?
4. Wo verläuft die Grenze zwischen Artefakt, Domainpack, Execution Run und Human Review?

---

## A.2 Ausgangspunkt

Die bestehende Produktlogik von AIBoard ist bereits klar **artefakt-zentriert**:

- Ergebnisse werden als Artefakte im Graph persistiert.
- Artefakte sind typisiert, verknüpft und qualifizierbar.
- Domainpacks steuern Terminologie, Typen, Qualitätslogik und Ask-Me-Verhalten.
- Research, Kontext, Dateien und Freigaben sind bereits an Artefakte anschließbar.

Was bisher noch fehlt, ist ein explizites Modell dafür, dass ein Artefakt nicht nur Inhalt **enthält**, sondern auch fachlich definierte **Arbeit auslösen** kann.

Genau diese Lücke adressiert das Konzept des Executable Artifacts.

---

## A.3 Begriffsdefinition

Ein **Executable Artifact** ist ein fachlich sichtbares Artefakt, das:

- einen fachlichen Inhalt repräsentiert,
- in einem Wissensgraphen verankert ist,
- Qualität, Evidenz und Provenienz trägt,
- und zusätzlich einen expliziten **Action Contract** besitzt,

der beschreibt,

- welche fachlichen Operationen auf diesem Artefakt möglich sind,
- welche Voraussetzungen dafür gelten,
- welche Wissensquellen und Experten eingebunden werden dürfen,
- und welche Ergebnisse oder Folgeartefakte daraus entstehen können.

Kurzform:

> Ein Executable Artifact ist ein Artefakt mit fachlich definiertem Arbeitsvertrag.

---

## A.4 Systemgrenze

Das Executable Artifact ist **nicht**:

- ein freies Agentensystem ohne fachliche Bindung,
- ein beliebiger Workflow-Knoten,
- ein bloßes Dokument mit Buttons,
- oder ein generischer Automationscontainer.

Die Leitregel lautet:

> Experts, Research, Workflows und Validierung existieren, um Artefakte zu erzeugen, zu verbessern, zu prüfen oder abzuleiten. Nicht umgekehrt.

Dadurch bleibt die Produktlogik artifact-zentriert und kippt nicht in ein agent-zentriertes Toolmodell.

---

## A.5 Mindestbestandteile eines Executable Artifacts

Ein Executable Artifact besteht aus sieben Schichten.

### A.5.1 Fachidentität

- Artefakttyp, fachliches Label, Rolle im Graph, Beziehungen zu Nachbarartefakten

### A.5.2 Arbeitsinhalt

- aktueller Inhalt, strukturierte Detailfelder, Artefaktkontext, offene Lücken

### A.5.3 Wissensbindung

- Quellen und Evidenz, referenzierte Dateien/Datasets, relevante Nachbarartefakte, Domainpack-Typkontext

### A.5.4 Qualitätszustand

- Qualitätsstatus, Missing Requirements, Review-/Freigabestatus, bekannte Qualitätsflags

### A.5.5 Provenienz

- wesentliche Quellenpfade, beteiligte Nutzer/Experts/Systeme, relevante Review- und Änderungsereignisse

### A.5.6 Action Contract

- erlaubte Aktionen, Voraussetzungen pro Aktion, Policy- und Sicherheitsgrenzen, erwartete Ergebnisformen

### A.5.7 Lifecycle-Zustand

Beispielhafte Zustände: `draft`, `context_ready`, `generated`, `under_review`, `validated`, `approved`, `outdated`, `needs_refresh`, `derived`, `archived`

---

## A.6 Standardisierte Artifact Actions

### A.6.1 Generate
Ziel: Neues Artefakt oder belastbarer Erstinhalt wird erzeugt.  
Inputs: Ask-Me-Antworten, Leit-Artefakte, Domainpack-Regeln, bestehender Graphkontext, Research oder Quellen.  
Outputs: initialer Inhalt, neue Graphstruktur, initiale Qualitätsbewertung.

### A.6.2 Refresh
Ziel: Bestehendes Artefakt mit neuer Evidenz, neuem Kontext oder neuen Daten aktualisieren.  
Outputs: aktualisierter Inhalt, Freshness-/Delta-Hinweis, neue offene Fragen oder Konflikte.

### A.6.3 Validate
Ziel: Artefakt gegen Regeln, Evidenz, Konsistenz oder Qualitätskriterien prüfen.  
Outputs: Qualitätsstatus, Missing Requirements, Review-Hinweise, Findings.

### A.6.4 Derive
Ziel: Aus einem Artefakt fachlich sinnvolle Folgeartefakte ableiten.  
Outputs: ein oder mehrere Folgeartefakte, Relationen zum Ursprung, übernommene Kontext- und Evidenzanteile.

### A.6.5 Compare
Ziel: Zwei Versionen oder zwei verwandte Artefakte vergleichbar machen.  
Outputs: Delta-Sicht, neue/entfallene Annahmen, geänderte Evidenzlage, Entscheidungshinweise.

### A.6.6 Review
Ziel: Artefakt erhält explizite fachliche oder qualitätsbezogene Rückmeldung.  
Outputs: Review-Summary, akzeptierte/kritisierte Teile, empfohlene Korrekturen, Vorschlag für Freigabe.

### A.6.7 Outcome Check
Ziel: Artefakt wird gegen spätere Realität, Wirkung oder Folgeereignisse gespiegelt.  
Outputs: Outcome-Review, bestätigte/widerlegte Annahmen, Lernsignal, Refresh- oder Derive-Anstoß.

> Der `Outcome Check` ist der Schritt, der aus einem guten Wissenssystem ein lernendes Arbeitssystem macht.

---

## A.7 Was gehört wohin?

| Ebene | Trägt |
|---|---|
| **Artefakt** | fachliche Identität, aktueller Arbeitsstand, Qualitätszustand, Provenienzanker, sichtbare Actions |
| **Domainpack** | Artefakttypen, Qualitätsregeln, Terminologie, Action-Typen, Ableitungs-/Companion-Pfade, Expert-Rollen |
| **Execution Run** | ausgelöste Action, genutzte Inputs, beteiligte Experts/Tools/Quellen, Ergebnis, Kosten, Findings |
| **Human Check** | Bestätigung kritischer Aktionen, Freigabe von Ergebnissen, normative Entscheidungshoheit |

> Das Artefakt beschreibt die fachliche Arbeitsfähigkeit. Der Run beschreibt die konkrete Ausführung. Der Mensch behält die normative Entscheidungshoheit.

---

## A.8 Action Contract je Artefakttyp

Jeder Artefakttyp soll perspektivisch einen **Action Contract** besitzen, der mindestens beantwortet:

1. Welche Aktionen sind für diesen Typ erlaubt?
2. Welche davon sind nur Vorschlag, welche dürfen direkt ausgeführt werden?
3. Welche Preconditions müssen erfüllt sein?
4. Welche Wissensquellen dürfen oder müssen verwendet werden?
5. Welche Expert-Rollen sind fachlich sinnvoll?
6. Welche Ergebnisformen sind zulässig?
7. Welche Aktionen ändern nur Qualität, welche ändern Inhalt, welche erzeugen neue Artefakte?

### A.8.1 Minimaler Execute-Vertrag

Ein minimaler Execute-Vertrag beschreibt:

1. Welches fachliche Ziel verfolgt die Ausführung?
2. Welche Quellenklassen darf oder muss sie nutzen?
3. Welche Query-/Sammelstrategie soll sie anwenden?
4. Welche Ergebnisformen sind zulässig?
5. Wohin werden Ergebnisse geschrieben (Text, Context, Dataset, Folgeartefakt)?
6. Welche Degradationen sind erlaubt, wenn Quellen fehlen?
7. Wann ist Human Review Pflicht?

Beispielstruktur:

```yaml
action_contract:
  generate:
    label: Stellenbeschreibung erzeugen
    objective: >
      Erzeuge aus Rollenprofil, lokalen HR-Kontexten und aktueller Marktevidenz eine
      Stellenbeschreibung. Ermittle eine aktuelle Gehaltsbandbreite und leite einen
      Nachfrageindex zwischen 0 und 1 ab.
    preconditions:
      required_detail_fields: [standort]
      required_context_types: [rollenprofil]
      minimum_context_state: context_ready
    source_policy:
      allowed_classes: [web, graph_context]
      preferred_classes: [web]
      required_classes: []
      allow_user_connectors: false
    query_strategy:
      mode: contract_guided
      natural_language_hint: >
        Nutze Rollenbezeichnung, Senioritaet, Standort, Arbeitsmodell und Domänenkontext
        fuer mehrere vergleichbare Suchanfragen.
      query_inputs: [artifact_title, artifact_type_label, detail_fields, local_context]
    execution_mode:
      kind: plan_then_execute
      allow_clarify_step: true
      max_steps: 4
    outputs:
      result_kind: artifact_update
      body_sections: [salary_band]
      context_fields: [demand_index, demand_rationale, evidence_summary]
      dataset_outputs: [source_bundle]
    degradation_policy:
      on_missing_sources: continue_without_external_evidence
      on_low_confidence: write_context_warning
    review_policy:
      requires_human_review: false
      require_review_if: [source_conflict]
```

### A.8.2 Authoring-Prinzip

Das Execute-Verhalten wird **im bestehenden Artefakttyp-Authoring** gepflegt — kein separater Editor, keine frei schwebenden Prompt-Dateien.

### A.8.3 Quellenklassen

| Quellenklasse | Fachliche Bedeutung | Mögliche Runtime-Auflösung |
|---|---|---|
| `web` | externe öffentliche Evidenz | Web Search Provider |
| `graph_context` | lokaler und globaler Artefaktkontext | Neighbor-/Typed-Context-Resolver |
| `research_dataset` | bereits persistierte Evidenzbündel | Research Dataset Loader |
| `mail` | interne Kommunikationssignale | Gmail/IMAP-Connector |
| `cloud_docs` | organisationsinterne Dokumente | Google Drive / SharePoint |
| `structured_connector_data` | strukturierte Fremddaten | Sheets, Excel, CRM, ATS |
| `expert_review` | menschliche oder MCP-nahe Fachprüfung | Expert-Delegation / Review-Flow |

### A.8.4 Ausführungsmodi

- **`single_step`**: ein Prompt-Lauf, keine sichtbare Planerstellung, für einfache Generate-/Refresh-Fälle.
- **`plan_then_execute`**: zuerst Mikroplan, dann begrenzte Abarbeitung der Steps.
- **`plan_then_review`**: zuerst Mikroplan, dann Vorschau oder Checkpoint, Ausführung erst nach Bestätigung.

### A.8.5 Agentische Planung

Ein Execute-Lauf darf zu Beginn einen sichtbaren Mikroplan erzeugen. Erlaubte Step-Typen v0.1: `ensure_input`, `search`, `collect_context`, `synthesize`, `clarify`, `write`, `derive`, `delegate`.

Normative Regel:

> Agentik ist in AIBoard nur als begrenzte, nachvollziehbare Plan-in-Execute-Logik zulässig, nicht als freie Autonomie neben Artefaktvertrag, Policy und Human Review.

---

## A.9 Governance- und Sicherheitsprinzipien

1. **Human-in-the-loop für kritische Übergänge** — Freigabe, Ableitung mit Außenwirkung, Policy-relevante Änderungen bleiben bestätigungspflichtig.
2. **Evidence vor Komfort** — Validierungs- und qualitätsrelevante Refresh-Läufe umgehen keine Evidenzpflichten.
3. **Action-Sichtbarkeit** — Nutzer sieht, welche Aktion fachlich ausgeführt wird und worauf sie sich stützt.
4. **Degradierbarkeit statt Blackbox-Fehler** — Bei Tool-/Expertausfällen bleibt das Artefakt verständlich bedienbar.
5. **Undo, Review und Trace bleiben erhalten** — Ausführbarkeit darf Nachvollziehbarkeit nicht schwächen.

---

## A.10 Mapping auf bestehende AIBoard-Bausteine

### Bereits anschlussfähig
- Artefaktmodell und Graphstruktur
- Domainpacks als fachlicher Steuerungsrahmen
- Ask Me als artefaktbezogene Informationsverdichtung
- Research Datasets als persistierbare Wissensassets
- Quality Status, Missing Requirements und Review-Gedanke
- Personal Expert, Spezial-Expert und Delegationsmodell
- Trace-, Undo- und GraphPatch-Mechaniken

### Konzeptionell noch zu ergänzen
- expliziter Action Contract pro Artefakttyp
- sichtbarer gemeinsamer Artifact Lifecycle
- einheitliches Run-Modell für Artefaktaktionen
- systematische Outcome-Checks
- durchgängige Derivation-Logik als fachliche Kernfähigkeit

---

# Teil B — Artifact Lifecycle

Stand: 15. März 2026

## B.1 Ziel

Ein gemeinsames **Lifecycle-Modell für Executable Artifacts** in AIBoard.

Es beantwortet fünf Fragen:

1. Welche fachlichen Zustände durchläuft ein Executable Artifact?
2. Wie werden Actions durch diese Zustände freigeschaltet, eingeschränkt oder blockiert?
3. Wie werden Arbeitsfortschritt, Qualitätslage und Freigabe getrennt?
4. Welche Zustände sind generisch genug für mehrere Domänen?
5. Welche Zustandswechsel brauchen zwingend einen Human Check?

---

## B.2 Leitprinzip: Drei Reifeachsen statt Einheitsstatus

Ein Executable Artifact braucht **kein** einziges Megastatus-Feld. Stattdessen drei fachliche Dimensionen:

1. **Arbeitsreife** — Wie weit ist das Artefakt inhaltlich und kontextuell bearbeitbar?
2. **Qualitätsreife** — Wie belastbar ist das Artefakt fachlich und evidenzseitig?
3. **Freigabereife** — Welchen Governance- oder Veröffentlichungsstatus hat das Artefakt?

Beispiel: Ein Artefakt kann inhaltlich weit entwickelt, qualitativ noch lückenhaft, und organisatorisch noch nicht freigegeben sein.

---

## B.3 Der gemeinsame Lifecycle-Kern

### B.3.1 Draft
Artefakt existiert, ist aber nicht arbeitsfähig für belastbare Ausführung. Erlaubte Actions: `generate`, `ask_for_missing_context`.

### B.3.2 Context Ready
Artefakt hat genug Ausgangskontext für belastbare Arbeit. Erlaubte Actions: `generate`, `refresh`, erste `validate`, begrenztes `derive`.

### B.3.3 Generated
Belastbarer erster inhaltlicher Arbeitsstand existiert. Erlaubte Actions: `refresh`, `validate`, `compare`, `review`, kontrolliertes `derive`.

### B.3.4 Under Review
Artefakt in bewusster Prüf- oder Rückmeldeschleife. Erlaubte Actions: `review`, `validate`, `compare`, `apply_review_changes`.

### B.3.5 Validated
Artefakt fachlich ausreichend geprüft, kein offener kritischer Widerspruch. Erlaubte Actions: `derive`, `approve`-nahe Übergänge, `refresh`, `outcome_check`.

### B.3.6 Approved
Artefakt ist organisatorisch oder fachlich freigegeben. Erlaubte Actions: `derive`, `compare`, `outcome_check`, kontrolliertes `refresh`. `approved` bedeutet nicht „für immer fertig", sondern „der aktuelle Stand ist freigegeben".

### B.3.7 Outdated / Needs Refresh
Artefakt noch relevant, aber nicht mehr aktuell genug. Typische Auslöser: neue Evidenz, abgelaufene Freshness, geänderte Nachbarartefakte. Erlaubte Actions: `refresh`, `compare`, `validate`.

### B.3.8 Derived
Artefakt bewusst aus einem oder mehreren Ursprungsartefakten entstanden. Herkunftsmarkierung im Lifecycle-Kontext.

### B.3.9 Archived
Artefakt historisch relevant, aber kein aktiver Arbeitsgegenstand mehr. Keine normalen Schreib- oder Ableitungsaktionen ohne explizite Reaktivierung.

---

## B.4 Achsen im Detail

### B.4.1 Arbeitsreife
Typisch: `draft` → `context_ready` → `generated` → `outdated` → `archived`

### B.4.2 Qualitätsreife
Typisch: `unknown`, `partial`, `min_viable`, `meets` — anschlussfähig an bestehende `quality_status`-Logik.

### B.4.3 Freigabereife
Typisch: `unapproved`, `in_review`, `approved`, `rejected` — anschlussfähig an bestehende `approval_status`-Logik.

---

## B.5 Action Gating durch Lifecycle

Jede Action braucht drei Prüfungen:

1. Ist sie im Contract dieses Artefakttyps grundsätzlich erlaubt?
2. Ist sie im aktuellen Lifecycle-Zustand sinnvoll oder zulässig?
3. Ist der nötige Human-Check-Modus erfüllt?

Typische Freigabelogik:

| Action | Primäre Lifecycle-Zustände |
|---|---|
| `generate` | `draft`, `context_ready` |
| `refresh` | ab `generated`, besonders `outdated`/`needs_refresh` |
| `validate` | ab `context_ready`, besonders `generated`, `under_review` |
| `derive` | bevorzugt ab `validated` oder `approved` |
| `compare` | ab `generated` |
| `review` | ab `generated`, zentral in `under_review` |
| `outcome_check` | vor allem ab `approved` |

---

## B.6 Human Checkpoints im Lifecycle

### Zwingend menschlich abzusichern
- Übergang in `approved`
- publizierende oder wirksame Ableitungen mit Außenwirkung
- Überschreiben eines bereits freigegebenen Standes
- Akzeptieren kritischer Findings trotz Validierungsproblemen
- Reaktivierung archivierter Artefakte

### Nicht zwingend immer menschlich abzusichern
- Wechsel von `draft` zu `context_ready`
- Erzeugen eines ersten AI-Arbeitsstands
- nicht-destruktive Validierung
- nicht-destruktive Vergleichs- oder Delta-Läufe

> Je stärker eine Action den normativen oder freigegebenen Charakter eines Artefakts verändert, desto höher der Human-Check-Bedarf.

---

## B.7 Refresh und Outcome als normale Lifecycle-Fälle

**Refresh** ist kein Sonderfall, sondern normaler Bestandteil eines lebenden Artefakts.  
Typische Trigger: Freshness abgelaufen, neue Quellen, Input-Artefakt geändert.

**Outcome Check** spiegelt ein Artefakt gegen spätere Realität.  
Typische Trigger: Zeitablauf, Entscheidung umgesetzt, Experiment abgeschlossen.  
Typische Folgen: Artefakt bleibt stabil, wechselt in `needs_refresh`, Annahmen werden bestätigt/widerlegt.

---

## B.8 Domänenstabilität

Das Lifecycle-Modell muss für sehr unterschiedliche Typen funktionieren (Marktanalyse, Decision Doc, Research Dataset, Risiko-Register, Maßnahmenplan). Domänenspezifik kommt primär über Action Contract und Domainpack, nicht über völlig verschiedene Lifecycle-Welten.

---

# Teil C — Action Contracts

Stand: 15. März 2026

## C.1 Ziel

Dieser Teil beschreibt den **minimalen Action Contract** für Executable Artifacts.

Er beantwortet fünf Fragen:

1. Wozu dient ein Action Contract?
2. Welche Bestandteile muss er mindestens enthalten?
3. Welche Teile gehören in das Domainpack, welche in den konkreten Run?
4. Wie werden fachlich sichtbare Actions aus standardisierten System-Actions abgeleitet?
5. Welche Leitplanken verhindern, dass Actions zu unklaren oder gefährlichen Automationen werden?

---

## C.2 Begriffsdefinition

Ein **Action Contract** beschreibt für einen Artefakttyp:

- welche fachlich sichtbaren Aktionen erlaubt sind,
- welches Ziel jede Aktion verfolgt,
- welche Voraussetzungen erfüllt sein müssen,
- welche Wissensquellen, Expertisen und Policies herangezogen werden dürfen,
- und welche Ergebnisformen zulässig sind.

Der Contract gehört zum **Artefakttyp**, nicht zur einzelnen Artefaktinstanz.

---

## C.3 Minimaler Contract-Aufbau

### C.3.1 Action Identity
- fachlicher Name, Zuordnung zu System-Action, fachliches Ziel

### C.3.2 Preconditions
- Mindestkontext, erforderliche Detailfelder, Artefakt-Zustand, Evidence-Minimum, Lifecycle-Zustand

### C.3.3 Knowledge Inputs
- lokaler Graphkontext, globale Typkontexte, Dateien und Quellen, Research Datasets, Ask-Me-Kontext

### C.3.4 Expert and Policy Envelope
- geeignete Expert-Rollen, zulässige Tool-/Connector-Klassen, Review-Pflichten, Policy-/Compliance-Hinweise

### C.3.5 Result Envelope
- Body-Update, strukturierte Feldänderung, Qualitätsbewertung, Missing Requirements, Review-Resultat, Folgeartefakte, Graph-Relationen

### C.3.6 Human Check Mode
- `inform_only`, `review_optional`, `confirm_before_apply`, `approve_before_publish`

---

## C.4 Standardisierte System-Actions vs. fachlich sichtbare Actions

**Standardisierte System-Actions** (klein und stabil): `generate`, `refresh`, `validate`, `derive`, `compare`, `review`, `outcome_check`

**Fachlich sichtbare Actions** (für Nutzer): z.B. `Neue Marktdaten einziehen`, `Schwache Aussagen markieren`, `Strategievorschlag ableiten`

> Im Domainpack wird fachlich gesprochen. Im Systemkern wird standardisiert klassifiziert.

---

## C.5 Was gehört in den Contract, was nicht?

**In den Contract:** fachlicher Name und Ziel, Zuordnung zu System-Action, Preconditions, erlaubte Inputarten, Expert-/Policy-Rahmen, erlaubte Ergebnisformen, Human-Check-Modus.

**Nicht in den Contract:** konkrete Promptformulierungen, konkrete Query-/Retrieval-Heuristiken, konkrete Laufzeitbudgets, konkrete UI-Positionen, genaue technische Fallback-Abläufe.

---

## C.6 Reifegrade eines Action Contracts

- **Stufe A: deklarativ minimal** — Action-Liste, grobe Ziele, einfache Preconditions
- **Stufe B: fachlich belastbar** — Inputarten, Human-Check-Modus, zulässige Ergebnisformen, Expert-/Policy-Rahmen
- **Stufe C: produktionsreif** — fachliche Namen, stabile Preconditions, konsistente Quality/Evidence-Verbindung, klare Derive-Logik

---

## C.7 Beispielhafte Contract-Schnitte

### Market Analysis
- `Erstfassung erzeugen` — braucht ausreichend Zielmarkt- und Fokuskontext.
- `Aktualisieren` — darf nur mit frischer Evidenz oder erkennbarer Delta-Quelle arbeiten.
- `Schwach belegte Aussagen prüfen` — liefert Qualitäts-/Evidenzsignale, keine stillen Inhaltsumschreibungen.
- `Wettbewerbsvergleich ableiten` — darf Folgeartefakte erzeugen, nur mit klarer Relation zum Ursprung.

### Decision Doc
- `Annahmen validieren` — verändert primär Qualitätszustand und Findings, nicht zwingend den Haupttext.
- `Neue Evidenz einziehen` — muss Provenienz und Delta sichtbar halten.
- `Maßnahmenplan ableiten` — ist eine Derive-Action mit Folgeartefakt-Charakter.
- `Outcome Review anfordern` — ist Reaktivierung der Entscheidung gegen spätere Realität.

### Research Dataset
- `Dataset refreshen` — braucht Frische- oder Monitoring-Anlass.
- `Evidence-Vollständigkeit prüfen` — ist streng validierungsorientiert.
- `Claim Graph ableiten` — darf strukturierte Folgeobjekte erzeugen.

---

## C.8 Governance-Prinzipien

1. **So klein wie möglich, so explizit wie nötig**
2. **Fachsprache statt Techniksprache**
3. **Klare Nicht-Erlaubnisse** — der Contract soll auch Grenzen sichtbar machen.
4. **Keine versteckten Auto-Schreibrechte** — kritische Änderungen brauchen klaren Human-Check-Modus.
5. **Evidence und Qualität sind keine Extras**
6. **Domainpacks bleiben der fachliche Steuerungspunkt**

---

# Teil D — Execution Runs

Stand: 15. März 2026

## D.1 Ziel

Dieser Teil beschreibt, wie eine konkrete Action auf einem Executable Artifact als **Execution Run** modelliert werden soll.

---

## D.2 Begriffsdefinition

Ein **Execution Run** ist die konkrete, nachvollziehbare Ausführung einer Action auf einem Artefakt.

Er beschreibt mindestens:

- welche Action ausgeführt wurde,
- auf welchem Zielartefakt oder Zielkontext,
- mit welchen Inputs,
- unter welchen Policies,
- mit welchen beteiligten Experts, Tools und Quellen,
- und mit welchem Ergebnis, welchen Findings und welchen Folgewirkungen.

> Der Action Contract beschreibt, was ein Artefakt grundsätzlich darf. Der Execution Run beschreibt, was im Einzelfall tatsächlich geschehen ist.

---

## D.3 Was ein Run nicht ist

- kein fachlich unabhängiger Workflow-Knoten,
- kein vollständiger Ersatz für `trace_events`,
- keine generische Agenten-Session ohne Artefaktbezug,
- kein unsichtbarer interner LLM-Call ohne Nutzerbedeutung.

> Ein Run ist nur dann produktrelevant, wenn er auf eine fachlich lesbare Artifact Action zurückgeführt werden kann.

---

## D.4 Mindestbestandteile eines Execution Runs

### D.4.1 Run Identity
- Run-Typ oder Run-Kennung, Zielartefakt, referenzierte Action, Startzeitpunkt

### D.4.2 Trigger and Intent
- Auslöser (Nutzeraktion, Ask-Me-Abschluss, Refresh-Anlass, Outcome-Zeitpunkt) und fachliches Ziel

### D.4.3 Input Envelope
- tatsächlich verwendete Inputs: Zielartefakt, Nachbarartefakte, Dateien, Quellen, Ask-Me-Kontext, Nutzeranweisung

### D.4.4 Execution Envelope
- beteiligte Experts, genutzte Tool-Klassen/Connectoren, relevante Policies, Plan-/Step-Bezug, Sicherheitsmodus

### D.4.5 Result Envelope
- Body-Änderung, Qualitätsänderung, Review-Resultat, Folgeartefakte, GraphPatch/Relationseffekte, Delta-/Vergleichsergebnis

### D.4.6 Findings and Degradations
- blockierende Findings, nicht-blockierende Findings, fehlende Evidenz, degradierte Delegation, Tool-Blockierung, Budgetgrenze

### D.4.7 Lifecycle Effects
- neuer Arbeitsreifezustand, neue Qualitätslage, geänderter Freigabestatus, neue Ableitungsbeziehungen

### D.4.8 Audit Envelope
- Referenzen auf Trace-/Patch-Ereignisse, Kosten- und Laufzeitdaten, Provenienzanker, Undo-/Review-Bezug

---

## D.5 Minimaler Ablauf eines Runs

1. **Action auswählen** — Welche fachliche Action ist gemeint?
2. **Zulässigkeit prüfen** — Passen Contract, Lifecycle und Human-Check-Modus?
3. **Inputs bestimmen** — Welche Wissensquellen werden tatsächlich verwendet?
4. **Ausführen** — Mit welchen Experts, Tools und Regeln läuft die Action?
5. **Ergebnis festhalten** — Was wurde erzeugt, verändert, geprüft oder blockiert?
6. **Lifecycle aktualisieren** — Welche Reife- und Statusfolgen ergeben sich?
7. **Audit verankern** — Wie bleibt der Lauf später nachvollziehbar?

---

## D.6 Verhältnis zu anderen Konzepten

| Konzept | Beschreibt |
|---|---|
| **Mikroplan** | den voraussichtlichen Plan, die beabsichtigten Schritte |
| **Execution Run** | den tatsächlich ausgeführten Vorgang, die realen Inputs und Ergebnisse |
| **GraphPatch** | die sichtbare Struktur- und Inhaltsänderung im Arbeitsraum |
| **Trace** | die auditierbare Ereignisspur des Systems |
| **Execution Run** | die fachlich lesbare Klammer: welche Action lief, warum, welche Effekte entstanden |

---

## D.7 Degradationen und Unsicherheit als First-Class-Signal

Ein Run soll explizit ausdrücken können:

- Delegation nicht verfügbar
- Tool-Aufruf policy-blockiert
- Evidenz zu schwach
- Kontext unvollständig
- Budget-/Sicherheitsmodus hat Ausführung eingeschränkt
- Ergebnis brauchbar, aber nur eingeschränkt belastbar

Diese Informationen gehören nicht nur ins Audit, sondern in die fachliche Lesart des Runs.

---

## D.8 Run-Ergebnisformen

- **Schreibender Run**: Erstinhalt erzeugt, Refresh in Body eingearbeitet, Folgeartefakt angelegt
- **Prüfender Run**: Validierungsfindings erzeugt, Qualitätsstatus angepasst
- **Vergleichender Run**: Delta zwischen zwei Ständen, neue/entfallene Annahmen
- **Reaktivierender Run**: Outcome Check ausgelöst, Freshness-Alarm bestätigt

---

## D.9 Run-Fortschrittslogik

- `planned`, `running`, `waiting_for_human_check`, `done`, `blocked`, `degraded`, `failed`, `skipped`

Diese Logik beschreibt den Zustand des **Runs**, nicht den Reifezustand des **Artefakts**.

---

## D.10 Governance und Kosten

Runs müssen anschlussfähig sein an: Kosten-/Laufzeitinformation, Sicherheitsereignisse, Policy-Blockierungen, Quality-Gate-Failures, Undo-/Review-Mechanik.

> Governance darf nicht nur im Hintergrund stattfinden. Der Run ist der richtige Ort, um ihre Wirkung sichtbar zu machen.

---

# Teil E — Human Checkpoints

Stand: 15. März 2026

## E.1 Ziel

Dieser Teil beschreibt die **Human Checkpoints** für Executable Artifacts.

---

## E.2 Leitprinzip

Der Mensch soll nicht jeden Systemschritt bestätigen müssen. Der Mensch soll aber immer dort entscheiden können oder müssen, wo eine Action:

- einen freigegebenen Stand normativ verändert,
- publizierende oder organisationale Wirkung entfaltet,
- Evidenz- oder Qualitätsprobleme bewusst übergeht,
- neue verbindliche Folgeobjekte erzeugt,
- oder in Konflikt mit Governance, Policy oder Review-Lage gerät.

> Human Checkpoints sichern normative Übergänge, nicht jede Hilfsaktion.

---

## E.3 Die vier Grundtypen

### E.3.1 Confirm
Der Mensch bestätigt die Anwendung eines konkreten Vorschlags. Charakter: konkret, arbeitsnah, objektbezogen.

### E.3.2 Review
Der Mensch prüft ein Ergebnis, ohne dass sofort endgültige Freigabe erfolgen muss. Charakter: prüfend, vorbereitend, nicht zwingend final.

### E.3.3 Approve
Der Mensch erklärt einen Stand oder ein Resultat explizit als freigegeben. Charakter: normativ, gate-relevant, organisationsseitig bedeutsam.

### E.3.4 Override
Der Mensch entscheidet bewusst gegen ein Problem-, Warn- oder Governance-Signal. Charakter: risikobehaftet, auditpflichtig, begründungsnah.

---

## E.4 Human Check Mode im Action Contract

| Modus | Bedeutung |
|---|---|
| `inform_only` | Kein echter Checkpoint. System darf informieren, ohne normative Entscheidung einzufordern. |
| `review_optional` | System liefert prüfbares Ergebnis. Mensch kann eingreifen, muss aber nicht zwingend. |
| `confirm_before_apply` | Echter Confirm-Checkpoint. Wirkung tritt erst nach expliziter Bestätigung ein. |
| `approve_before_publish` | Echter Approve-Checkpoint. Ohne Freigabe gilt kein verbindlicher Stand. |

---

## E.5 Checkpoint-relevante Lifecycle-Übergänge

- `generated` → `under_review`
- `under_review` → `validated`
- `validated` → `approved`
- `approved` → bewusst überschriebener neuer Arbeitsstand
- `archived` → reaktiviert für produktive Weiterarbeit
- `outdated` → `refresh` anwenden auf freigegebenen Stand

---

## E.6 Was zwingend menschlich bleibt

- Übergang zu `approved`
- Überschreiben eines bereits freigegebenen Stands
- Ableitungen mit organisatorischer oder externer Wirkung
- Akzeptieren kritischer Findings
- Reaktivierung archivierter oder abgeschlossener Artefakte

## E.7 Was nicht ständig menschlich gebremst werden soll

- nicht-destruktive Analyse oder Validierung
- Compare- und Delta-Läufe
- Generierung eines ersten Entwurfs in `draft`-nahen Zuständen
- Sichtbarmachen von Findings oder offenen Fragen
- Vorbereitende Kontextsammlung ohne direkte Inhaltsanwendung

> Erkenntnisgewinn darf günstig sein. Verbindliche Wirkung darf nicht billig werden.

---

## E.8 Override als sensibler Checkpoint

Override erfordert mindestens:

- sichtbares Problem oder Warnsignal
- bewusste Entscheidung gegen das Signal
- nachvollziehbare Begründung oder Einordnung
- klare Auditierbarkeit im Run-/Trace-Kontext

Override ist keine normale Komfortfunktion, sondern ein bewusstes Governance-Instrument.

---

## E.9 Preview-first als bevorzugtes Muster

Für viele mächtige Actions soll das Muster lauten:

1. Vorschlag erzeugen
2. Preview sichtbar machen
3. Confirm oder Review anbieten
4. erst danach anwenden oder freigeben

Gilt besonders für: Merge, Split, stärkere Refreshes, Derive-Actions mit Folgeartefakten, strukturverändernde Optimierungen.

---

## E.10 Bestehende Approve-Semantik

Bereits heute gilt:
- `confirmed` bedeutet persistiert / real
- `approved` bedeutet menschlich freigegeben

> Blau ist nicht gleich freigegeben. Persistiert ist nicht gleich normativ akzeptiert.

---

# Teil F — AskMe Artifact Progress

Stand: 21. März 2026

## F.1 Zielbild

AskMe für `artifact_gap` soll nicht primär ein Interview mit nachgelagerter Strukturvermehrung sein, sondern ein fokussierter **Artefakt-Fortschrittspfad**.

Der Hauptpfad der Ergebnisse von AskMe muss immer sein:

1. Wie viel der fehlenden Information für ein möglichst vollständiges Artefakt wurde jetzt verfügbar gemacht?
2. Wie sieht das Artefakt mit den verbesserten Inhalten jetzt aus?
3. Wie ist die Einschätzung der Qualität des Ergebnisses?

Neue Artefakte sind in diesem Modell nicht der Default-Ausgang von AskMe, sondern eine begründungspflichtige Ausnahme.

---

## F.2 Problemstellung

Die aktuelle AskMe-Logik erzeugt im `artifact_gap`-Pfad zwei Produktprobleme:

1. Antworten werden zuverlässig in `context_md` gesammelt, aber nicht hinreichend in den Artefakt-Body überführt.
2. Session-Close erzeugt zu schnell strukturelle Folgepfade wie `create_node` oder `split_node`, obwohl die neuen Informationen oft besser im bestehenden Artefakt oder dessen Context aufgehoben wären.

---

## F.3 Leitprinzip

Für `artifact_gap` gilt künftig:

- AskMe optimiert zuerst auf Artefaktfortschritt, nicht auf Strukturvermehrung.
- Jede Fragerunde wird gegen fehlende Informationsdeckung des aktuellen Artefakts bewertet.
- Session-Close liefert nicht nur Summary und Actions, sondern einen konkreten verbesserten Artefaktstand.
- Qualität wird nach jeder relevanten AskMe-Runde als Artefaktqualität sichtbar.

Reihenfolge: erst Deckung fehlender Informationen → dann verbesserter Artefakttext → dann Qualitätseinschätzung → erst danach optionale Strukturvorschläge.

---

## F.4 Soll-Verhalten für `artifact_gap`

### F.4.1 Coverage zuerst

AskMe führt eine explizite Coverage-Sicht:
- `missing_before`, `resolved_now`, `still_missing`, `coverage_delta`, `coverage_ratio`

### F.4.2 Improved Artifact Draft als Pflichtausgang

Sobald genug neue Information vorliegt, erzeugt AskMe standardmäßig einen verbesserten Draft:
- vorhandener Body bleibt Ausgangsbasis
- neue AskMe-Antworten werden mit bestehendem Body und Context fusioniert
- AskMe liefert eine sichtbare Before/After-Sicht oder Preview

### F.4.3 Qualitätsurteil auf Artefaktebene

Nach Erzeugung des verbesserten Drafts:
- `quality_status_before`, `quality_status_after`, `quality_flags_after`, `refinement_stage_after`

---

## F.5 Neuer Hauptpfad auf Session-Close (4 Stufen)

1. Interview zusammenfassen und offene Punkte bestimmen
2. Coverage-Fortschritt gegen fehlende Artefaktinformation berechnen
3. Verbesserten Artefakt-Draft für dasselbe Artefakt erzeugen
4. Qualitätscheck auf dem verbesserten Stand ausführen

Erst danach dürfen optionale Folgeaktionen erzeugt werden.

---

## F.6 Guardrails für neue Artefakte

### Default-Regel
Keine neuen Artefakte nur deshalb, weil ein Aspekt des bestehenden Artefakts ergänzt wurde.

Standardmäßig intern bleiben: Sprache und Tonalität, Positionierung, Attraktivitätsargumente, Zielgruppenansprache, Formulierungshinweise.

### Erlaubte Ausnahmen
Neue Artefakte oder Splits nur wenn:
- ein eigenständiger dauerhafter Arbeitsgegenstand entsteht,
- ein anderer Artefakttyp mit eigener Review-/Execute-Logik wirklich benötigt wird,
- das bestehende Artefakt unlesbar oder fachlich überladen würde,
- Domainpack-Contract explizit ein separates Companion-Artefakt fordert.

`create_node` und `split_node` sind für `artifact_gap` `low-frequency actions`.

---

## F.7 API-Struktur

Erweiterte Close-Response für `artifact_gap`:

```json
{
  "result_path": "artifact_progress",
  "coverage": {
    "missing_before": ["..."],
    "resolved_now": ["..."],
    "still_missing": ["..."],
    "coverage_delta": 0.35,
    "coverage_ratio": 0.7
  },
  "artifact_progress": {
    "artifact_id": 705,
    "body_before": "...",
    "body_after": "...",
    "context_after": "...",
    "updated_fields": ["body", "context_md"]
  },
  "quality_assessment": {
    "quality_status_before": "unknown",
    "quality_status_after": "partial",
    "quality_flags_after": [],
    "refinement_stage_after": "focus",
    "refinement_hint_after": "..."
  },
  "suggested_actions": []
}
```

Neue interne Service-Schritte: `_compute_artifact_gap_coverage(...)`, `_build_improved_artifact_draft_from_askme(...)`, `_rescore_artifact_quality_after_askme(...)`, `_filter_structural_actions_for_artifact_gap(...)`.

---

## F.8 UI-Vorschlag

AskMe zeigt nach Session-Close für `artifact_gap` drei Karten:

1. `Informationsfortschritt`
2. `Verbessertes Artefakt`
3. `Qualitätseinschätzung`

Erst darunter optional: `Weitere mögliche Strukturaktionen`

### Kontext-Tab Verbesserung

Der Tab `Kontext` soll zwei klar getrennte Ebenen zeigen:

1. normaler Arbeitskontext des Artefakts
2. AskMe-Interviewlog als separate, sekundäre Ansicht (standardmäßig zugeklappt)

Inhaltliche Trennung:
- **Verwerteter Kontext**: verdichtete AskMe-Erkenntnisse, Session-Summaries, redaktionell brauchbare Faktenbausteine
- **Interviewlog**: vollständige Q&A-Folge (Audit- und Nachvollziehbarkeitslayer, nicht Primäransicht)

---

## F.9 Umsetzungsvorschlag v1

- **Phase A**: Ergebnispfad umstellen (Coverage, verbesserter Draft, Qualitäts-Rescore)
- **Phase B**: Strukturvorschläge drosseln (`create_node`/`split_node` nur nach strengeren Regeln)
- **Phase C**: UI auf Ergebnis statt Aktionsliste drehen

---

# Teil G — Productization Gap & Implementierungsplan

Stand: 18. März 2026

## G.1 Zielbild v1

Executable Artifacts sollen in AIBoard als reales Produktfeature verfügbar sein.

Für v1:
- Ein Artefakttyp kann mehrere fachlich sichtbare Actions tragen, nicht nur `generate`.
- Sichtbare Actions werden aus dem Domainpack abgeleitet und nicht aus einem hart codierten UI-/Backend-Set.
- Jede konkrete Ausführung erzeugt einen belastbaren Execution Run (historisierbar).
- Human Check, Lifecycle und Action Contract greifen über denselben Ausführungspfad ineinander.
- Das Produkt unterstützt mindestens: `generate`, `refresh`, `validate`, `derive`, `compare`, `review`, `outcome_check`.

---

## G.2 Ist-Stand und Gap-Matrix

| Bereich | Soll | Ist | Gap |
|---|---|---|---|
| Execute-Modell | generischer Execute-Pfad pro `action_key` | `POST /artifacts/{id}/generate` plus Review-/Candidate-Sonderfälle | kein gemeinsamer Runtime-Kern |
| Sichtbare Actions | domainpack-definiert und fachlich benannt | `rewrite`, `text_from_context`, `review` werden hart gebaut | nicht am Domainpack verankert |
| Action-Abdeckung | `generate`, `refresh`, `validate`, `derive`, `compare`, `review`, `outcome_check` | nur `generate`, MCP-`review`, Candidate-Execute/Apply | unvollständiges Executable-Artifact-Modell |
| Run-Persistenz | eigene historisierbare Run-Entität | `latest_execution_run` im `presentation_json` | keine echte Run-Historie |
| Lifecycle | alle Actions im Verlauf lesbar | letzter Lauf und Trace-Anker sichtbar | keine vollständige Run-Serie |
| Authoring | mehrere Actions pro Typ pflegbar | Editor fokussiert nur `generate` | zentrale Produktregel nicht eingehalten |
| Outcome Check | als lernende Rückkopplung verfügbar | kein konkreter End-to-end-Pfad | wesentlicher Konzeptteil fehlt |

---

## G.3 Empfohlene Features (Prioritätsreihenfolge)

### Feature EA-1 — Generic Artifact Action Runtime
Gemeinsamen Execute-Pfad schaffen. Kanonischer Endpoint: `POST /artifacts/{artifact_id}/actions/{action_key}/execute`. Gemeinsamer Resolver für Contract, Preconditions, Source Policy, Execution Mode, Write Target.

### Feature EA-2 — Domainpack-Driven Visible Actions
Hart kodierte Actions durch fachlich sichtbare, domainpack-definierte Actions ersetzen. Backend liefert berechnete Action-Liste pro Artefakt, Frontend rendert fachliche Actions.

### Feature EA-3 — Execution Run Registry
Neue Tabelle `artifact_execution_runs`. Runs als historisierbare First-Class-Entität. `latest_execution_run` nur noch als denormalisierter Snapshot oder Cache.

### Feature EA-4 — Multi-Action Authoring im Domainpack Designer
Editor von `action_contract.generate` auf mehrere Actions pro Typ erweitern.

### Feature EA-5 — Artifact Refresh and Validate v1
Die ersten zwei zusätzlichen System-Actions: `refresh` und `validate`.

### Feature EA-6 — Derive Follow-Up Artifacts
`derive` als echte Artifact-Action. Domainpack kann `derive_*`-Actions definieren.

### Feature EA-7 — Compare and Outcome Check
`compare` auf Action-Niveau heben. `outcome_check` als lernende Rückkopplung produktisieren.

---

## G.4 Implementierungsplan

### Phase 1 — Foundation
- **PR-1**: Generic Artifact Action Contract and Execute Endpoint (EA-1)
- **PR-2**: Domainpack-Driven Visible Actions (EA-2)

### Phase 2 — Run Productization
- **PR-3**: Execution Run Registry and Artifact Run History (EA-3)
- **PR-4**: Run UI and Lifecycle Integration (EA-3)

### Phase 3 — Authoring and First Real Actions
- **PR-5**: Multi-Action Domainpack Authoring (EA-4)
- **PR-6**: Refresh and Validate v1 (EA-5)

### Phase 4 — Derived Work and Learning Loop
- **PR-7**: Derive Follow-Up Artifacts (EA-6)
- **PR-8**: Compare and Outcome Check (EA-7)

---

## G.5 Release-Definition für Executable Artifacts v1

Ein v1-Release gilt erst dann als freigabefähig, wenn:
- mindestens vier reale Action-Typen end-to-end verfügbar sind: `generate`, `refresh`, `validate`, `derive`
- `compare` als fachliche Action sichtbar angeschlossen ist
- `outcome_check` mindestens für einen realen Typ als pilotierter Produktpfad existiert
- Artifact Actions werden aus dem Domainpack gerendert
- Execution Runs sind historisiert und im UI lesbar
- Lifecycle, Apply und Human Check arbeiten über denselben Execute-Kern
- Domainpack-Authoring unterstützt mehrere Actions pro Typ
- die gesamte Kette ist durch Backend- und Frontend-Tests für mindestens einen Pack abgesichert

---

## G.6 Nicht-Ziele für v1

- vollständige freie Workflow-Engine neben dem Artefaktmodell
- generische Tool-Orchestrierung ohne fachliche Bindung
- Cross-Tenant-Run-Orchestrierung oder Expert Exchange
- vollautomatische Outcome-Lernschleifen ohne Human Check
- sofortige Abdeckung aller Domainpacks und aller Typen gleichzeitig
