# Konzept: Loops - kontinuierliche Artefaktoptimierung in aibench

Stand: 1. April 2026
Status: proposed
Autor: Analyse-Session 2026-04-01

Verwandte Dokumente: `konzept.md`, `konzept-artefakt-system.md`, `konzept-domainpacks.md`,
`konzept-decision-control.md`, `konzept-text-context.md`, `konzept-llm-routing.md`, `usecases.md`

---

## Inhaltsuebersicht

- [1. Zielbild & Abgrenzung](#1-zielbild--abgrenzung)
- [2. Warum Loops in aibench Sinn machen](#2-warum-loops-in-aibench-sinn-machen)
- [3. Produktkern: "Loop me" fuer Artefakte](#3-produktkern-loop-me-fuer-artefakte)
- [3a. Multi-Artifakt-Loops als Kernfall](#3a-multi-artifakt-loops-als-kernfall)
- [4. Loops als Erweiterung des bestehenden Artefakt-Systems](#4-loops-als-erweiterung-des-bestehenden-artefakt-systems)
- [5. Objektmodell & Datenhaltung](#5-objektmodell--datenhaltung)
- [6. UX-Modell](#6-ux-modell)
- [7. Laufzeitlogik eines Loops](#7-laufzeitlogik-eines-loops)
- [8. Governance, Guardrails und Autonomie](#8-governance-guardrails-und-autonomie)
- [9. Domainpack-Integration](#9-domainpack-integration)
- [9a. Simulierte Judges vs. echte Outcomes](#9a-simulierte-judges-vs-echte-outcomes)
- [9b. DecisionControl-Loops: die fehlende dritte Dimension](#9b-decisioncontrol-loops-die-fehlende-dritte-dimension)
- [10. Erfolgsmessung](#10-erfolgsmessung)
- [11. Umsetzungsphasen](#11-umsetzungsphasen)
- [12. Nicht-Ziele](#12-nicht-ziele)
- [13. Offene Entscheidungen](#13-offene-entscheidungen)

---

## 1. Zielbild & Abgrenzung

### 1.1 Zielbild

aibench soll keine generische "AI Loop Platform" als zweites Produktmodell neben dem bestehenden
Artefakt-, Graph- und Domainpack-System einfuehren. Stattdessen soll aibench eine klar begrenzte,
nachvollziehbare Form von kontinuierlicher Optimierung ermoeglichen:

> Ein Nutzer kann ein Artefakt oder einen kleinen fachlichen Artefaktverbund in einen kontrollierten
> Verbesserungsmodus versetzen, der wiederholt misst, Vorschlaege erzeugt, Ergebnisse vergleicht und
> unter expliziten Guardrails Verbesserungen umsetzt oder zur Freigabe vorlegt.

Kurzform fuer das Produkt:

> "Loop me" ist kontinuierliche Artefaktoptimierung unter Ziel, Scope, KPI, Guardrails und
> menschlicher Kontrolle.

Diese Kurzform schliesst ausdruecklich auch Multi-Artifakt-Loops ein, sofern sie einen klaren,
fachlich begrenzten Artefaktverbund optimieren und nicht in freie Workflow-Orchestrierung kippen.

### 1.2 Abgrenzung gegen das urspruengliche vntrAI-Loops-Konzept

Vom urspruenglichen Konzept sind fuer aibench vor allem diese Teile anschlussfaehig:

- Goal -> Plan -> Act -> Measure -> Adjust -> Repeat
- sichtbare Iterationshistorie
- kontrollierbare Autonomie
- nachvollziehbare Evaluation und Loop Health
- Chat als Steueroberflaeche fuer laufende Optimierung

Nicht anschlussfaehig als Phase-1-Kern sind:

- ein freies, generisches "Operating System fuer alle Unternehmensprozesse"
- ein von Artefakten geloestes Workflow- oder Agentenmodell
- eine vollstaendige Meta-Loop-Orchestrierung ueber beliebige Unternehmensfunktionen
- ein eigener Loop-Builder, der die bestehende Artefakt- und Domainpack-Logik verdraengt

Anschlussfaehig auch in fruehen Phasen sind dagegen eng gefasste Multi-Artifakt-Loops, wenn sie
fachlich einen gemeinsamen Fall, ein gemeinsames Dokumentbuendel oder einen argumentativen Verbund
abbilden.

### 1.3 Normative Produktregel

Loops in aibench sind keine eigenstaendige Primaerstruktur. Sie sind eine Erweiterung des bestehenden
Artefakt-Systems.

Normativ:

- Ein Loop MUST an mindestens ein fachliches Artefakt oder ein klar definiertes Artefakt-Set gebunden sein.
- Ein Multi-Artifakt-Loop MUST einen expliziten Anchor und eine begrenzte Menge fachlich definierter Rollen
  innerhalb des Artefakt-Sets haben.
- Ein Loop MUST ein explizites Ziel und mindestens ein messbares Bewertungssignal tragen.
- Ein Loop MUST auf bestehenden Run-, Trace-, Lifecycle- und Policy-Mechaniken aufsetzen.
- Ein Loop MUST degradierbar bleiben: bei Tool-, KPI- oder Expert-Ausfall darf der Nutzer das zugrunde
  liegende Artefakt normal weiterbearbeiten.

---

## 2. Warum Loops in aibench Sinn machen

### 2.1 Bestehende Staerken, die Loops anschlussfaehig machen

aibench besitzt bereits zentrale Primitive, auf denen Loops sauber aufsetzen koennen:

- Executable Artifacts mit Action Contracts
- Execution Runs mit sichtbarer Run-Historie
- OperationalModel mit `goal_model` und `execution_plan`
- Artifact Lifecycle mit Timeline, Compare und Restore
- Outcome Checks und Outcome-Tracking
- Domainpacks als fachlicher Steuerungsrahmen
- Chat und Ask-Me als steuerbare Interaktionsschichten
- Guardrails ueber LLM-Routing, Review-Pflichten, Apply Contracts und Human Checkpoints

Die Plattform muss daher keine freie Agentik neu erfinden. Sie muss bestehende Primitive zu einer
kontinuierlichen Verbesserungslogik zusammensetzen.

### 2.2 Produktnutzen

Loops sind fuer aibench vor allem dort wertvoll, wo Artefakte nicht einmalig erzeugt, sondern ueber
Zeit verbessert, ueberprueft und an Outcomes gespiegelt werden sollen.

Typische Beispiele:

- Website- oder Outreach-Artefakte, die auf Conversion oder Response optimiert werden
- Entscheidungspapiere, die ueber Outcome Checks aus spaeteren Ergebnissen lernen
- Support- oder Prozessartefakte, die auf Qualitaet, Bearbeitungszeit oder Konsistenz verbessert werden
- Context- und Text-Artefakte, die ueber Drift-, Qualitaets- und Rebalancing-Zyklen stabilisiert werden
- Klageschrift, Klageerwiderung und simuliertes Urteil als argumentativer Fall-Loop
- Primaerartefakt, Gegenposition und Judge-Artefakt fuer adversariale Qualitaetspruefung

---

## 3. Produktkern: "Loop me" fuer Artefakte

### 3.1 Primitaere Produktfunktion

Die zentrale Funktion ist nicht "Create Loop" im abstrakten Sinn, sondern:

> "Loop me" fuer ein Artefakt.

Der Nutzer aktiviert die Funktion an einem bestehenden Artefakt oder waehrend der Guided Creation eines
Leitartefakts.

In der Produktrealitaet umfasst "Loop me" zwei eng verwandte Modi:

- Single-Artifact-Loop fuer ein einzelnes optimierbares Artefakt
- Multi-Artifakt-Loop fuer einen kleinen, fachlich gekoppelten Artefaktverbund

### 3.2 Minimale Konfiguration

Ein Loop braucht in Phase 1 nur wenige, klare Eingaben:

1. Ziel
2. KPI oder Bewertungssignal
3. Scope der erlaubten Aenderungen
4. Frequenz oder Trigger
5. Autonomiestufe
6. Guardrails

Beispiele:

- "Verbessere diese Landing Page auf mehr Demo-Bookings."
- "Halte dieses Decision Memo aktuell und lerne aus spaeteren Outcome Reviews."
- "Optimiere dieses Support-Playbook auf weniger Eskalationen bei gleicher Antwortqualitaet."

### 3.3 Erlaubte Scope-Formen

Phase 1 sollte nur drei Scope-Formen zulassen:

- einzelnes Artefakt
- Lead-Artifact plus explizit erlaubte Companion-Artefakte
- Artifact plus zugehoeriges Context-Feld

Der zweite Scope-Typ ist kein Randfall, sondern ein echter Kernfall fuer aibench. Gerade in
argumentativen, rechtlichen, strategischen oder Review-lastigen Domaenen reicht ein isoliertes
Artefakt oft nicht aus.

Nicht Phase 1:

- beliebige, offene Graph-weite Loops
- tenant-weite Loops ueber mehrere unabhaengige Workspaces
- autonome Konkurrenz mehrerer Loops um gemeinsame Ressourcen

### 3a. Multi-Artifakt-Loops als Kernfall

### 3a.1 Definition

Ein Multi-Artifakt-Loop optimiert nicht nur ein einzelnes Artefakt, sondern einen kleinen,
fachlich zusammengehoerigen Artefaktverbund mit klaren Rollen.

Beispiele:

- Primaerartefakt + Gegenposition + Judge
- Lead-Artifact + Companion-Artefakte + Outcome-Review
- Textartefakt + Context + Validierungsartefakt

Normativ:

- Ein Multi-Artifakt-Loop MUST einen `anchor_artifact_id` besitzen.
- Jedes zusaetzliche Artefakt im Loop SHOULD eine explizite Rolle besitzen.
- Rollen SHOULD fachlich statt technisch beschrieben werden.

Moegliche Rollen:

- `primary`
- `counterpart`
- `judge`
- `evidence_base`
- `context_companion`
- `review_target`

### 3a.2 Beispiel: argumentativer Litigation-Loop

Ein besonders wichtiger Kernfall ist ein argumentativer Multi-Artifakt-Loop, etwa:

- Klageschrift als `primary`
- Klageerwiderung als `counterpart`
- fiktives AI-Urteil als `judge`

Die Optimierungslogik lautet dann nicht: "optimiere blind die Klageschrift", sondern:

1. Primaerposition erzeugen oder aktualisieren
2. starke Gegenposition simulieren
3. richterliche Bewertung simulieren
4. Schwaechen, offene Angriffe und fehlende Evidenz extrahieren
5. Primaerartefakt gezielt ueberarbeiten

Wichtig: Das AI-Urteil ist hier kein echtes Outcome, sondern ein simuliertes Judge-Artefakt oder
Judge-Run. Es dient als strukturierter Evaluator innerhalb des Loops.

### 3a.3 Warum Multi-Artifakt-Loops Kern und nicht Add-on sind

Viele hochwertige Optimierungsfaelle in aibench sind nicht monologisch, sondern dialogisch oder
adversarial aufgebaut.

Das gilt insbesondere fuer:

- rechtliche Argumentation
- strategische Entscheidungen mit Gegenoptionen
- Review- und Approval-intensive Artefakte
- Dokumente, die auf Gegenpruefung und Abwaegung angewiesen sind

Deshalb duerfen Multi-Artifakt-Loops nicht nur als spaeteres Nice-to-have behandelt werden.
Sie gehoeren konzeptionell in den Produktkern, solange ihr Scope klein, sichtbar und fachlich
begrenzt bleibt.

---

## 4. Loops als Erweiterung des bestehenden Artefakt-Systems

### 4.1 Fachliche Einordnung

Ein Loop ist in aibench kein eigener Dokumenttyp und kein freier Workflow-Knoten. Er ist ein
Steuerungsobjekt ueber einem bestehenden Artefakt oder Artefaktverbund.

Am besten laesst sich ein Loop als Kombination aus vier vorhandenen Ebenen verstehen:

- Ziel- und Interpretationssnapshot im OperationalModel
- fachliche Ausfuehrbarkeit ueber Action Contracts
- konkrete Iteration ueber Execution Runs
- Verlauf und Nachvollziehbarkeit ueber Lifecycle und Trace

Bei Multi-Artifakt-Loops kommt eine fuenfte Ebene hinzu:

- explizite Rollenbeziehungen zwischen mehreren Artefakten innerhalb eines begrenzten Verbunds

### 4.2 Beziehung zu Executable Artifacts

Loops setzen voraus, dass das Zielartefakt fachlich ausfuehrbar oder zumindest auswertbar ist.

Deshalb gilt:

- Artefakte mit `generate`, `refresh`, `validate`, `compare` oder `outcome_check` sind primaere
  Loop-Kandidaten.
- reine Notiz- oder Ablageartefakte ohne sinnvolle Action- oder Evaluationsebene sind keine guten
  Phase-1-Loop-Kandidaten.

Fuer Multi-Artifakt-Loops gilt zusaetzlich:

- mindestens das Primaerartefakt und mindestens ein Evaluations- oder Gegenpositionsartefakt MUST
  fachlich auswertbar oder erzeugbar sein
- ein Judge-Artefakt MAY persistiert werden oder als strukturierter Run-Ausgang vorliegen

### 4.3 Beziehung zum Lifecycle

Jede Iteration eines Loops muss als normaler, lesbarer Bestandteil des Artifact Lifecycle erscheinen.

Der Nutzer soll nicht in ein zweites Admin-System wechseln muessen, um zu verstehen:

- warum eine Aenderung vorgeschlagen wurde
- welche Evidenz oder Metrik dahinter stand
- ob sie angewendet wurde
- wie sich die KPI ueber Iterationen entwickelt hat

---

## 5. Objektmodell & Datenhaltung

### 5.1 Neue Kernobjekte

Fuer Loops reichen in Phase 1 zwei neue fachliche Objekte:

#### A) `loop`

Beschreibt die dauerhafte Optimierungsabsicht.

Minimumfelder:

- `id`
- `workspace_id`
- `graph_id`
- `tenant_id`
- `anchor_artifact_id`
- `member_artifacts_json`
- `artifact_roles_json`
- `status` = `active | paused | completed | archived`
- `goal_json`
- `metric_config_json`
- `scope_json`
- `autonomy_mode`
- `guardrails_json`
- `cadence_json`
- `latest_health_json`

#### B) `loop_iteration`

Beschreibt einen einzelnen Iterationslauf.

Minimumfelder:

- `id`
- `loop_id`
- `iteration_number`
- `trigger_kind`
- `status`
- `operational_model_id` optional
- `artifact_execution_run_id` optional
- `evaluation_json`
- `adjustment_json`
- `outcome_snapshot_json`
- `created_at`

### 5.1a Zuschnitt fuer Multi-Artifakt-Loops

`member_artifacts_json` beschreibt die explizit zum Loop gehoerenden Artefakte.

Beispiel:

```json
[
  {"artifact_id": 101, "role": "primary"},
  {"artifact_id": 102, "role": "counterpart"},
  {"artifact_id": 103, "role": "judge"}
]
```

Damit bleibt der Loop klein, nachvollziehbar und fachlich lesbar. Er wird nicht zu einem diffusen
Graph-weiten Agenten.

### 5.2 Bewusste Wiederverwendung bestehender Daten

Loops sollen kein paralleles Run-System einfuehren.

Normativ:

- konkrete fachliche Arbeit MUST ueber bestehende Artifact Actions und Execution Runs laufen
- jede relevante Aenderung MUST ueber bestehende Trace- und Lifecycle-Mechaniken sichtbar werden
- Loop-spezifische Daten SHOULD moeglichst als Verweise auf vorhandene Objekte gespeichert werden,
  nicht als Duplikat derselben Fachwahrheit

### 5.3 KPI- und Evaluationsebene

Fuer aibench ist eine breite BI- oder Data-Warehouse-Schicht in Phase 1 unnoetig. Es reicht ein
pragmatisches Modell aus drei Bewertungsarten:

- explizite numerische KPI
- strukturierte fachliche Bewertung
- LLM-gestuetztes, aber nachvollziehbares Judge-Signal

Beispiele:

- Conversion-Rate, Antwortzeit, Fehlerquote
- Approval-Rate, Review-Ergebnis, Missing Requirements
- Outcome positiv/negativ, Confidence, Qualitaetsdelta

---

## 6. UX-Modell

### 6.1 Einstiegspunkte

Phase 1 braucht keine eigene Hauptnavigation fuer Loops.

Sinnvolle Einstiegspunkte sind:

- Button "Loop me" im Artifact Overlay
- Kontextmenue-Eintrag in Registry oder Graph
- Guided-Creation-Option bei geeigneten Lead Artifacts
- spaeter: Loop-Template-Vorschlaege auf Workspace-Ebene

Bei Multi-Artifakt-Loops sollte zusaetzlich moeglich sein:

- "Loop this artifact set" aus einem klar selektierten Verbund
- "Add counterpart" oder "Add judge" im Setup eines bestehenden Loops

### 6.2 Setup-Dialog

Der Setup-Dialog sollte bewusst klein bleiben.

Pflichtbloecke:

- Goal
- KPI / Bewertung
- Was darf geaendert werden?
- Wie autonom darf das System handeln?
- Wann soll iteriert werden?
- Wann muss es stoppen oder eskalieren?

Fuer Multi-Artifakt-Loops kommt ein weiterer Pflichtblock hinzu:

- Welche Artefakte spielen welche Rolle?

### 6.3 Sicht im Artifact Overlay

Das Overlay ist der richtige Hauptort fuer Loop-Steuerung.

Ein zusaetzlicher Loop-Bereich soll zeigen:

- Ziel und KPI
- aktueller Loop-Status
- beteiligte Artefakte und ihre Rollen
- letzte Iteration
- naechste geplante Aktion
- Health-Status
- Eingriffe: pausieren, konservativer, aggressiver, nur Vorschlaege, jetzt iterieren

### 6.4 Chat als Steueroberflaeche

Chat bleibt die wichtigste sprachliche Kontrollflaeche.

Beispielbefehle:

- "Pause this loop"
- "Be more conservative"
- "Only suggest, do not apply"
- "Show me why the last change was recommended"
- "Try one exploratory iteration"

Normativ:

- Chat darf einen Loop steuern, aber nicht dessen Guardrails stillschweigend aushebeln.
- Guardrail-relevante Aenderungen muessen sichtbar bestaetigt oder protokolliert werden.

### 6.5 Spaetere Workspace-Sicht

Erst nach einer funktionierenden Artifact-zentrierten Phase 1 ist eine kleine Workspace-Sicht sinnvoll:

- Liste aktiver Loops
- Status und Health
- KPI-Entwicklung
- Overdue / blocked / review required

Das ist eine Loop-Uebersicht, aber noch kein Meta-Loop-Control-Tower.

---

## 7. Laufzeitlogik eines Loops

### 7.1 Standardzyklus

Jeder Loop folgt derselben kontrollierten Schleife:

1. Goal lesen
2. aktuellen Zustand und Kontext sammeln
3. KPI oder Bewertungssignal bestimmen
4. entscheiden, ob Aenderung noetig ist
5. passende Action oder Empfehlung erzeugen
6. je nach Autonomiestufe anwenden oder zur Freigabe vorlegen
7. Resultat und Bewertung protokollieren
8. naechste Iteration planen oder stoppen

Bei Multi-Artifakt-Loops wird Schritt 2 bewusst erweitert:

- Zustand des Primaerartefakts lesen
- Gegenposition, Judge-Sicht oder Companion-Artefakte einbeziehen
- Unterschiede, Angriffsstellen, Bewertungsluecken oder Widersprueche strukturiert erfassen

### 7.2 Erlaubte Iterationstypen

Phase 1 sollte nur wenige Iterationstypen kennen:

- `evaluate_only`
- `suggest_adjustment`
- `execute_adjustment`
- `outcome_review`
- `refresh_and_compare`
- `counterposition_and_judge`

`counterposition_and_judge` ist fuer argumentierende Multi-Artifakt-Loops ein besonders wichtiger
Kernfall: zuerst Gegenposition erzeugen oder aktualisieren, danach strukturierte Bewertung erzeugen.

### 7.3 Adjustment-Logik

Die sogenannte Adjustment Engine muss fuer aibench kein freies Optimierungsgehirn sein. Sie ist in
Phase 1 eine kontrollierte Auswahl vorhandener Mechaniken:

- Parameter oder Prompt-Variation
- andere fachliche Action waehlen (`refresh`, `validate`, `compare`, `derive`)
- Context oder Scope enger setzen
- konservativere oder explorativere Strategie waehlen
- menschliche Rueckfrage ausloesen statt Aktion auszufuehren

Fuer Multi-Artifakt-Loops kommen zwei weitere Mechaniken hinzu:

- Gegenposition gezielt schaerfen statt nur Primaerartefakt zu bearbeiten
- Judge-Sicht aktualisieren, bevor eine Revision am Primaerartefakt vorgeschlagen wird

### 7.4 Loop Health

Jeder Loop sollte einen einfachen Health-Status tragen:

- `healthy`
- `watch`
- `blocked`
- `drifting`
- `review_required`

Health entsteht aus Signalen wie:

- KPI verbessert sich / stagniert / verschlechtert sich
- Iterationen ohne verwertbaren Effekt
- wiederholte Guardrail-Blockaden
- hohe Drift zwischen Text, Context und Outcome
- ausstehende Reviews oder fehlende Daten
- Widersprueche zwischen Primaer-, Gegenpositions- und Judge-Artefakt
- zu starke Abhaengigkeit von einem unzuverlaessigen simulierten Judge

### 7.5 Judge-basierte Iterationen

Fuer viele hochwertige Multi-Artifakt-Loops ist ein Judge-Schritt zentral. Dieser Judge kann in
Phase 1 als simulierte AI-Bewertung vorliegen.

Dabei sind drei Formen zu unterscheiden:

- `judge_run` - eine nicht persistierte strukturierte Bewertung innerhalb einer Iteration
- `judge_artifact` - ein persistiertes Bewertungsartefakt innerhalb des Artefaktverbunds
- `real_outcome` - ein spaeter eingetretenes, externes Ergebnis ausserhalb der Simulation

Normativ:

- Ein simuliertes Judge-Ergebnis MUST klar von einem echten Outcome getrennt werden.
- Ein Loop MAY auf simulierten Judge-Ergebnissen iterieren.
- Ein Loop MUST echte Outcomes gesondert speichern und anders gewichten als simulierte Judge-Signale.

Fuer den Litigation-Fall ist damit klar:

- das fiktive AI-Urteil ist `judge_run` oder `judge_artifact`
- es ist kein `real_outcome`
- es darf zur laufenden Optimierung genutzt werden, aber nicht als bewiesene Wahrheit erscheinen

---

## 8. Governance, Guardrails und Autonomie

### 8.1 Autonomiestufen

Die Produktlogik sollte klar drei Stufen unterscheiden:

- `observe` - nur messen, kein Vorschlag
- `suggest` - Vorschlaege erzeugen, aber nicht anwenden
- `apply_within_guardrails` - innerhalb definierter Grenzen anwenden

Bewusst nicht Phase 1:

- vollautonomes Handeln ohne fachliche Scope- und Review-Grenzen

### 8.2 Guardrails

Jeder Loop braucht sichtbare Guardrails. Beispiele:

- nur bestimmtes Artefaktfeld aenderbar
- keine Ableitung neuer Artefakte ohne Freigabe
- nur innerhalb definierter Confidence- oder KPI-Schwellen anwenden
- bei Policy-Konflikten nur Vorschlag statt Aktion
- bei mehreren erfolglosen Iterationen automatisch pausieren

Fuer Multi-Artifakt-Loops zusaetzlich:

- Gegenposition und Judge duerfen das Primaerartefakt nicht stillschweigend ueberschreiben
- simulierte Judge-Artefakte MUST als Simulation gekennzeichnet bleiben
- ein Loop MUST NOT exklusiv auf einen einzelnen fiktiven Judge optimieren, wenn fachlich mehrere
  Perspektiven noetig sind

### 8.3 Human Checkpoints

Human Checkpoints bleiben integraler Bestandteil der Loop-Mechanik.

Normativ:

- kritische Aenderungen MUST review-faehig bleiben
- Approval- oder Aussenwirkungsrelevante Schritte MUST bestaetigungspflichtig bleiben
- ein Loop MUST jederzeit pausierbar und auf `suggest` herabsetzbar sein

---

## 9. Domainpack-Integration

### 9.1 Warum Domainpacks zentral sind

Loops duerfen in aibench nicht generisch-fachblind arbeiten. Domainpacks geben vor:

- welche Artefakttypen loop-faehig sind
- welche Actions dafuer sinnvoll sind
- welche KPI- oder Bewertungsarten fachlich plausibel sind
- welche Guardrails und Human Checkpoints standardmaessig gelten
- welche Multi-Artifakt-Rollen und adversarialen Muster fachlich erlaubt sind

### 9.2 Neue optionale Domainpack-Hooks

Loops sollten als additive Domainpack-Erweiterung modelliert werden.

Moegliche neue Felder:

- `loop_capable: true|false` pro `artifact_type`
- `loop_templates[]`
- `default_loop_metrics[]`
- `default_loop_guardrails[]`
- `allowed_loop_actions[]`
- `loop_health_rules[]`
- `loop_artifact_roles[]`
- `loop_patterns[]`

`loop_patterns[]` kann etwa Muster wie `primary_counter_judge` oder `lead_companion_review`
beschreiben.

### 9.3 Beispiele

#### Content-orientierte Artefakte

- Ziel: bessere Response oder Conversion
- Actions: `refresh`, `compare`
- Health: stagnierende Performance, starke Drift, fehlende Evidenz

#### DecisionControl-Artefakte

- Ziel: bessere Entscheidungsqualitaet, institutionelles Scoring-Lernen, Portfolio-Kalibrierung
- Primaerartefakte: `investment_memo`, `strategic_decision_doc`, `hiring_decision_doc`, `decision_doc`
- Companion-Artefakte: `options_comparison`, `risk_register`, `research_dataset`, `constraints_brief`
- Actions: `validate`, `compare`, `outcome_check`, `evaluate_only`, `suggest_adjustment`
- Muster: `portfolio_selection`, `stop_continue_pivot`, `portfolio_prioritization`
- Health: fehlende Perspektiven, schwache Scores, negative oder fehlende Outcomes, stagnierende
  Scoring-Guete

#### Argumentative / rechtliche Artefakte

- Ziel: robustere Primaerargumentation unter Gegenposition und Judge-Sicht
- Actions: `generate`, `compare`, `validate`, `counterposition_and_judge`
- Rollen: `primary`, `counterpart`, `judge`
- Health: offene Angriffsstellen, schwache Evidenz, instabile Judge-Bewertung

#### Text/Context-Artefakte

- Ziel: bessere Kohaerenz zwischen Context, Text und Ergebnis
- Actions: `refresh`, `validate`
- Health: starker Drift, offene Missing Requirements, inkonsistente Reviews

---

## 9a. Simulierte Judges vs. echte Outcomes

### 9a.1 Warum diese Trennung normativ noetig ist

Sobald Loops mit Gegenpositionen und Bewertungsinstanzen arbeiten, entsteht leicht eine begriffliche
Verwechslung: Eine simulierte richterliche Bewertung sieht produktlogisch wie ein Urteil aus, ist aber
kein reales Ergebnis der Aussenwelt.

Fuer aibench ist diese Trennung zwingend, weil sonst drei Dinge vermischt werden:

- interne Bewertungsheuristik
- fachliche Review- oder Judge-Sicht
- spaeter eingetretenes reales Outcome

Ein Litigation-Loop mit Klageschrift, Klageerwiderung und AI-Urteil ist deshalb abgedeckt, aber nur
unter dieser klaren Semantik:

- Klageschrift = Primaerartefakt
- Klageerwiderung = Gegenpositionsartefakt
- AI-Urteil = simulierte Judge-Sicht

### 9a.2 Begriffsmodell

#### Simulierter Judge

Ein simulierter Judge ist eine strukturierte, interne Bewertung durch AI.

Er beantwortet zum Beispiel:

- welche Seite aktuell plausibler wirkt
- welche Argumente noch angreifbar sind
- welche Evidenz fehlt
- welche Passagen voraussichtlich nicht tragen

Er ist ein produktiver Evaluator, aber kein Ground Truth.

#### Echtes Outcome

Ein echtes Outcome ist ein externes, spaeter eingetretenes Ergebnis, das nicht nur durch die interne
Loop-Mechanik erzeugt wurde.

Beispiele:

- reales Gerichtsurteil
- tatsaechliche Conversion-Werte
- eingetretenes Projektergebnis
- spaeteres Approval- oder Performance-Ergebnis in der realen Nutzung

### 9a.3 Produktregeln fuer simulierte Judges

Normativ:

- Simulierte Judges MUST im UI als Simulation gekennzeichnet sein.
- Simulierte Judges MUST eine Unsicherheits- oder Confidence-Ebene tragen.
- Simulierte Judges MUST als Evaluator fuer Revisionen nutzbar sein.
- Simulierte Judges MUST NOT als reales Outcome in aggregierten Erfolgsmetriken auftauchen.

### 9a.4 Produktregeln fuer echte Outcomes

Normativ:

- Echte Outcomes SHOULD als gesonderte Outcome-Ereignisse oder Outcome-Artefakte persistiert werden.
- Echte Outcomes MAY spaeter zur Re-Kalibrierung von Loop-Health und Judge-Vertrauen genutzt werden.
- Ein Loop SHOULD sichtbare Unterschiede zwischen "simuliert gut" und "real erfolgreich" machen.

### 9a.5 Implizite Produktchance

Gerade fuer Legal-, Strategy- und DecisionControl-nahe Faelle ist diese Trennung ein Staerkehebel.

Der Nutzer kann in aibench schon vor realen Ergebnissen iterativ bessere Artefakte bauen, ohne dass
das Produkt vorgibt, die reale Welt bereits zu kennen. Sobald spaetere echte Outcomes vorliegen,
kann der gleiche Loop-Typ daraus lernen und die Qualitaet der simulierten Judge-Sicht kritisch spiegeln.

---

## 9b. DecisionControl-Loops: die fehlende dritte Dimension

### 9b.1 Was DC heute kann und wo Loops beginnen

DecisionControl beschreibt heute das Artefakt einer Entscheidung: strukturiertes Kriterienscoring,
Entscheidungspfad-Dokumentation und ein einmaliger `outcome_check` nach einem definierten Zeitraum.

Loops sind die logische Fortsetzung dieser drei Faehigkeiten:

| DC heute | DC + Loops |
|----------|-----------|
| Startup A bewerten und Memo freigeben | Portfolio-Loop: Welche Deals halte, verdopple oder schreibe ich ab? |
| `outcome_check` nach 365 Tagen als Erinnerung | Scoring-Kalibrierung: Welche Kriterien waren praediktiv? |
| Projekt-Status dokumentieren | Stop-Continue-Pivot-Loop alle 90 Tage auf Basis aktueller Daten |
| Produkt-Roadmap priorisieren | Portfoliooptimierung unter Ressourcenbudget und Strategierahmen |

Dieser Schritt schliesst die im DC-Wettbewerbsvergleich noch offenen Dimensionen "Optimierungsloops"
und "Institutionelles Lernen" produktseitig.

### 9b.2 Drei DecisionControl-Loop-Muster

#### Muster 1: `portfolio_selection`

Kontext: Investment, Kapitallokation, Deal-Selektion

Aufbau:

- `primary`: `investment_memo` oder `decision_doc` des Einzelfalls
- `context_companions`: weitere Memos aus dem Portfolio
- `review_target`: frueheres Memo mit inzwischen bekanntem Outcome
- Trigger: neuer Deal, Outcome-Ereignis, regelmaessige Portfolio-Review
- Iterationstyp: `outcome_review`, `evaluate_only`, `suggest_adjustment`

Was der Loop tut:

1. Scoring-Kriterien des aktuellen Memos gegen vergangene Outcomes spiegeln
2. Abweichungen zwischen simulierter Bewertung und realem Ergebnis extrahieren
3. Gewichtungsvorschlaege erzeugen ("Kriterium Marktgroesse war konsistent uebergewichtet")
4. Neues Scoring-Modell zur Freigabe vorschlagen

Guardrails:

- Loop darf Scoring-Modell nur vorschlagen, nie still ueberschreiben
- Jede Kalibrierung braucht explizite Nutzerfreigabe
- `real_outcome` wird als gesondertes Ereignis gefuehrt, nicht mit simulierten Scores vermischt

#### Muster 2: `stop_continue_pivot`

Kontext: Projektportfolio, Produktentwicklung, Ressourcenallokation

Aufbau:

- `primary`: `decision_doc` oder `strategic_decision_doc` zum Projekt
- `context_companions`: Projekt-Status-Artefakte, Pipeline-Daten, aktuelle Roadmap
- Trigger: Kalender (z.B. alle 90 Tage), manuell, KPI-Bruch
- Iterationstyp: `evaluate_only` oder `suggest_adjustment`

Was der Loop tut:

1. Aktuellen Projektstatus gegen gesetztes Ziel und urspruengliche Kriterien lesen
2. Gap zwischen geplanter und tatsaechlicher Entwicklung strukturiert erfassen
3. Empfehlung `stop | continue | pivot` mit Begruendung und Evidenz erzeugen
4. Human Checkpoint ausloesen: Entscheidung liegt beim Nutzer

Was der Loop NICHT tut:

- keinen autonomen Projektstopp ausfuehren
- keine Ressourcen umverteilen ohne explizite Freigabe

Guardrails:

- Autonomiestufe SHOULD standardmaessig `suggest` sein
- `apply_within_guardrails` nur fuer nicht-kritische Statusaenderungen erlaubt
- bei wiederholtem `stop`-Signal nach zwei Iterationen automatisch Human Checkpoint

#### Muster 3: `portfolio_prioritization`

Kontext: Produktentwicklung, Budgetallokation, Massnahmenplanung

Aufbau:

- `primary`: Massnahmenplan oder Priorisierungsartefakt
- `context_companions`: Roadmap-Artefakte, Pipeline-Daten, Partnerbedarfe, Budgetrahmen
- Trigger: manuell, Budgetperiode, grosse Roadmap-Schritte
- Iterationstyp: `evaluate_only`, `suggest_adjustment`

Was der Loop tut:

1. Massnahmen gegen Budget-Constraint und strategische Gewichtung auswerten
2. Konfliktpunkte zwischen Parteien (z.B. Produktmanagement vs. Vertrieb vs. Partner) extrahieren
3. Aufloesung vorschlagen mit expliziten Trade-off-Begruendungen
4. Zur menschlichen Entscheidung vorlegen

Grenzen dieses Musters:

- `portfolio_prioritization` loest keine echten Ressourcenoptimierungsprobleme im mathematischen Sinn
- Budget als Hard Constraint ist in Phase 1 als Guardrail-Wert konfigurierbar, aber nicht als
  linear-optimales Allokationsproblem formuliert
- Dieses Muster bleibt strukturell eine stark gefuehrte `suggest`-Iteration, kein Solver

### 9b.3 Beziehung zu outcome_check und institutionellem Lernen

`outcome_check` ist in DC bereits als pilotierter Einzelimpuls vorhanden (TKT-DC-019).

Loops erganzen diesen Impuls um drei Dimensionen:

- Wiederholung: nicht einmal pruefen, sondern kontinuierlich spiegeln
- Kalibrierung: aus echten Outcomes das Scoring-Modell verbessern
- Portfolio-Sicht: ueber Einzelentscheidungen hinaus systematisch lernen

Konkret:

- `real_outcome` tritt ein → Loop-Trigger ausloesen → `outcome_review`-Iteration starten
- Scoring-Abweichungen aggregieren → Kalibrierungsvorschlag erzeugen → zur Freigabe vorlegen
- Ueber mehrere Entscheidungen: Muster in erfolgreichen vs. gescheiterten Entscheidungen sichtbar
  machen

Dies entspricht der im DC-Konzept als "Phase 4" geplanten Faehigkeit "Institutionelles Lernen" und
koennte durch Loops bereits ab Phase 2 erreichbar sein.

### 9b.4 Normative Einschraenkungen fuer DC-Loops

- Ein DC-Loop MUST NEVER autonom eine Entscheidung treffen oder Ressourcen umverteilen.
- Ein DC-Loop MUST jeden Vorschlag mit Begruendung und Quelleverweis belegen.
- Echte Outcomes MUST als `real_outcome`-Ereignis explizit eingegeben werden — kein automatisches
  Auslesen aus externen Systemen in Phase 1.
- Scoring-Kalibrierungen MUST vom Nutzer explizit bestaetigt werden, bevor sie das aktive
  Scoring-Modell aendern.
- Ein Loop MUST NOT suggerieren, dass sein Ergebnis rechtlich oder regulatorisch bindend ist
  (relevant fuer HR- und Investment-Entscheidungen mit AGG- oder LP-Relevanz).

---

## 10. Erfolgsmessung

### 10.1 Produkt-KPIs fuer Loops

Die wichtigste Frage ist nicht "Wie viele Loops existieren?", sondern ob sie zu besseren Artefakten
und besseren Outcomes fuehren.

Sinnvolle Produktmetriken:

- Anzahl aktiver Loops
- Anteil sinnvoll abgeschlossener oder gesunder Loops
- durchschnittliche KPI-Verbesserung pro Loop
- Iterationen bis zur ersten belastbaren Verbesserung
- Anteil Iterationen mit Review-Blockade
- Anteil Loops, die vom Nutzer aktiv beibehalten statt abgeschaltet werden

### 10.2 UX-Metriken

- Time to first loop setup
- Anteil Loops im Modus `suggest` vs `apply_within_guardrails`
- Anzahl manueller Eingriffe pro Loop
- Hauefigkeit von Pause, Scope-Reduktion und Eskalation

### 10.3 Negativsignale

- viele Iterationen ohne Effekt
- haeufige Guardrail-Verletzungen
- Nutzer schalten Loops schnell wieder ab
- KPI nicht messbar oder unklar
- Loops erzeugen mehr Review-Last als Nutzen

---

## 11. Umsetzungsphasen

### Phase 1 — SPRINT-LOOPS-1: Artifact Loop MVP (Wave DC+Loops)

Ziel:

- "Loop me" fuer einzelne, geeignete Artefakte
- einfache Goal/KPI/Scope/Autonomie-Konfiguration
- Iterationen ueber bestehende Actions und Execution Runs
- Loop-Status und letzte Iterationen im Artifact Overlay sichtbar
- Chat-Kommandos fuer Pause, Moduswechsel und Erklaerung

Sprint-Dokument: `docs/sprints/SPRINT-LOOPS-1.md`
Tickets: TKT-LOOPS-001 bis TKT-LOOPS-006
Parallelitaet: Kann parallel zu SPRINT-DC-1 starten; keine Pack-Coverage-Abhaengigkeit.

Enthaelt bereits:

- die technische Grundlage fuer spaetere Multi-Artifakt-Loops
- Single-Artifact-Loops als lauffaehigen Produktpfad

Nicht enthalten:

- operative Multi-Artifakt-Setups im UI
- adversariales Muster `primary + counterpart + judge` als lauffaehiger Produktpfad
- Portfolio-View
- Loop-uebergreifende Priorisierung
- freie Multi-Loop-Orchestrierung

### Phase 1b — SPRINT-DC-2/3: DC-Loop-Hooks (Wave DC+Loops)

Ziel:

- `loop_capable`, `loop_templates[]`, `loop_patterns[]` in `dc-investment` und `dc-strategy` eintragen
- `portfolio_selection` als Loop-Template in `dc-investment`
- `stop_continue_pivot` als Loop-Template in `dc-strategy`

Tickets: TKT-DC-051 (in SPRINT-DC-2), TKT-DC-052 (in SPRINT-DC-3)

Wichtig:

- Diese Phase schafft die fachliche Verdrahtung in den DC-Packs.
- Sie fuehrt noch keinen vollstaendigen Multi-Artifakt-Setup-Flow im Loop-MVP ein.
- Der in-wave Mehrwert fuer DC liegt primaer in Outcome-getriggerten Einzelartefakt-Loops und in der
  spaeteren Scoring-Kalibrierung, nicht in einem voll ausgebauten adversarialen Multi-Parteien-Loop.

### Phase 1c — SPRINT-DC-5: Outcome→Loop-Trigger und Scoring-Kalibrierung (Wave DC+Loops)

Ziel:

- `real_outcome`-Ereignisse triggern `outcome_review`-Loop-Iteration
- Scoring-Kalibrierungsvorschlaege aus akkumulierten Outcomes erzeugen
- Loop-Health-Verlauf (kumulierte KPI-Entwicklung) im Overlay anzeigen

Tickets: TKT-DC-048, TKT-DC-049, TKT-DC-050

### Phase 2 - Erweiterter Artefakt-Scope und Health-Reife

Ziel:

- groessere oder dynamischere Artifact-Sets als in Phase 1
- bessere Health-Logik
- kleine Workspace-Uebersicht aktiver Loops

### Phase 3 - Domainpack-native Loop Templates (weitere Packs)

Ziel:

- Loop-Templates fuer weitere Artefakttypen jenseits DC
- vorkonfigurierte KPIs und Guardrails pro Pack
- `portfolio_prioritization`-Muster als konfigurierbare Option

### Phase 4 - vorsichtige Portfolio-Sicht

Ziel:

- Uebersicht ueber mehrere Loops in einem Workspace
- Priorisierung nach Health, Wirkung und Review-Last
- noch keine freie Meta-Loop-Agentik

---

## 12. Nicht-Ziele

Dieses Konzept fuehrt bewusst nicht ein:

- keinen generischen Workflow-Builder fuer Unternehmensprozesse
- kein zweites Agenten-Betriebssystem neben Artifacts und Domainpacks
- keine autonome, unternehmensweite Ressourcenorchestrierung
- keine freie Konkurrenz mehrerer Loops um gemeinsame Artefakte in Phase 1
- keine Blackbox-Optimierung ohne Lifecycle-, Trace- und Review-Sichtbarkeit

---

## 13. Offene Entscheidungen

1. Soll ein Loop als eigenes DB-Objekt modelliert werden oder in Phase 1 zunaechst als JSON-Block am
   Artefakt starten?
2. Reicht in Phase 1 ein numerisches KPI-/Judge-Modell oder braucht DecisionControl sofort strengere,
   fachspezifische Bewertungsregeln?
3. Soll `Loop me` nur im Artifact Overlay erscheinen oder auch direkt in Registry und Guided Creation?
4. Welche Autonomiestufe ist als Default sinnvoll: `observe` oder `suggest`?
5. Welche drei bis fuenf Artefakttypen sollen als erste offiziell loop-faehige Typen pilotiert werden?
6. Sollen simulierte Judge-Ergebnisse als eigenes Artefakt persistiert werden oder primaer als
  strukturierter Run-Ausgang bestehen?
7. Welche zusaetzlichen Multi-Artifakt-Patterns sind ueber `lead + companion` und
  `primary + counterpart + judge` hinaus fuer Phase 1 erlaubt, und wie wird ihre Zulassung
  gesteuert (Domainpack-Freischaltung, explizite Konfiguration oder offen)?
8. Sollen echte Outcomes spaeter direkt den simulierten Judge kalibrieren oder zunaechst nur als
  separates Health- und Lernsignal einfliessen?
9. Gilt das Budget als konfigurierbarer Guardrail-Wert im `portfolio_prioritization`-Muster, oder
  wird ein eigenstaendiger `constraints_contract` benoetigt, der an den Loop gebunden werden kann?

---

## Zusammenfassung

Fuer aibench ist nicht das grosse, freie vntrAI-Loops-Zielbild der richtige naechste Schritt, sondern
eine eng integrierte, artefaktgebundene Loop-Funktion.

Der richtige Produktkern lautet:

> aibench erweitert Executable Artifacts um einen kontrollierten Modus kontinuierlicher Verbesserung.
> Ein Loop ist dabei kein zweites Produktmodell, sondern eine ziel-, KPI- und guardrail-gebundene
> Steuerungsschicht ueber bestehende Artifacts, Runs, Lifecycle und Chat.

"Loop me" fuer geeignete Artefakte und kleine, fachlich definierte Artefaktverbuende ist damit die
kleinste, architekturkonforme und zugleich produktstarke Umsetzung der sinnvollen Teile des
urspruenglichen Loops-Konzepts.