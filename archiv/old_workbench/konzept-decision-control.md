# Konzept: DecisionControl — aiboard als Entscheidungsintelligenz-Plattform

Stand: 1. April 2026
Status: planned
Autor: Analyse-Session 2026-04-01

Verwandte Dokumente: `konzept.md`, `konzept-domainpacks.md`, `konzept-artefakt-system.md`,
`konzept-ux.md`, `konzept-claudify.md`, `roadmap.md`

---

## Inhaltsübersicht

- [1. Zielbild & strategische Einordnung](#1-zielbild--strategische-einordnung)
- [2. Marktkontext & Positionierung](#2-marktkontext--positionierung)
- [3. Feature-by-Feature Wettbewerbsvergleich](#3-feature-by-feature-wettbewerbsvergleich)
- [4. Top-3 Zielsegmente](#4-top-3-zielsegmente)
- [5. Killer Use Cases](#5-killer-use-cases)
- [6. Produktarchitektur: DecisionControl über Domainpacks](#6-produktarchitektur-decisioncontrol-über-domainpacks)
- [7. Neues Kernelement: Scoring-Modell](#7-neues-kernelement-scoring-modell)
- [8. Neue Artefakttypen](#8-neue-artefakttypen)
- [9. Wave DC — Umsetzungsplan](#9-wave-dc--umsetzungsplan)
- [10. Einordnung in die Gesamt-Roadmap](#10-einordnung-in-die-gesamt-roadmap)
- [11. Machbarkeit & Risiken](#11-machbarkeit--risiken)
- [12. Offene Entscheidungen](#12-offene-entscheidungen)
- [13. Decision Hub — Architektur und Konzept (SPRINT-DC-7)](#13-decision-hub--architektur-und-konzept-sprint-dc-7)
- [14. Confidence-Integration — Konzept (DC-10)](#14-confidence-integration--konzept-dc-10)
- [15. Decision Quality Fields — Konzept (DC-10 / TKT-DC-081)](#15-decision-quality-fields--konzept-dc-10--tkt-dc-081)

---

## 1. Zielbild & strategische Einordnung

### 1.1 Leitidee

aiboard wird um eine **vertikale Produktschicht** erweitert, die strukturierte, nachvollziehbare und lernfähige Entscheidungsprozesse für Unternehmen ermöglicht. Diese Erweiterung wird unter dem Produktnamen **DecisionControl** geführt.

DecisionControl ist kein separates Produkt. Es ist ein **Domainpack-Stack und ein Scoring-Erweiterungsmodul**, das auf der bestehenden aiboard-Infrastruktur aufsetzt und diese um drei Kernfähigkeiten ergänzt:

1. **Strukturiertes Kriterienscoring** — gewichtete, nachvollziehbare Bewertungsmodelle als First-Class-Artefakt
2. **Entscheidungspfad-Dokumentation** — vollständiger Audit-Trail vom ersten Kriterium bis zur Freigabe
3. **Outcome-basiertes Lernen** — Entscheidungsqualität verbessert sich aus eigenen Ergebnissen

### 1.2 Positionierung gegenüber aiboard-Kernprodukt

| Dimension | aiboard (Kern) | DecisionControl (Erweiterung) |
|---|---|---|
| Primärziel | AI-gestützte Wissensarbeit, Artefakterzeugung | Strukturierte, auditierbare Entscheidungsprozesse |
| Primärnutzer | Knowledge Worker, Entwickler, Berater | Investment Manager, Geschäftsführer, HR-Leiter |
| Einstiegsartefakt | `strategy_outline`, `project_plan` | `decision_doc`, `scoring_model`, `options_comparison` |
| Differenzierender Mehrwert | AI-Co-Creation, Graph-Navigation | Scoring-Transparenz, Audit-Trail, Outcome-Tracking |
| Domainpacks | core, innovation, hr, autoren, legal | `dc-investment`, `dc-strategy`, `dc-hr-decision` |

### 1.3 Abhängigkeit von bestehender aiboard-Basis (Stand 1. April 2026)

DecisionControl baut vollständig auf folgenden bereits implementierten Fähigkeiten auf:

| Capability | Status | Wave |
|---|---|---|
| Artefakt-System: `decision_doc`, `options_comparison`, `risk_register`, `solution_space`, `action_plan` | ✅ done | Wave D–F |
| Executable Artifacts: Action Contracts, Plan-then-Execute, `derive`, `compare`, `outcome_check` | ✅ done | Wave F |
| Domainpack v2: Single-File-Contract, Guided Creation, Typed Context | ✅ done | Wave C |
| Deep Research: `research_dataset`, evidence-basierte Artefaktgenerierung | ✅ done | Wave D |
| Collaboration MVP: Multi-Stakeholder-Kommentare, Presence, Attention-Queue | ✅ done | Wave E |
| HR Gold-Path: `stellenausschreibung`-Flow, `structured_extraction` für CVs | ✅ done | Wave F, SPRINT-8.3 |
| Lifecycle Dashboard: Artefakt-Verlauf, Compare/Restore | ✅ done | Wave E |
| LLM Routing v1: tenantfähiges Policy-Routing, 6 Task-Profile | ✅ done | Wave G, SPRINT-7.1 |
| Run-Registry, `refresh`/`validate` Actions | ✅ done | Wave G, SPRINT-8.7 |
| Claudify-0: Projektkarten-Startansicht, User-Memory 1a | ✅ done | Wave K |

**Implementierungsdelta:** Fuer die Gesamtvision bleiben relevant: (a) ein generischer `scoring_contract` inklusive Berechnungslogik, (b) UI fuer gewichtete Bewertungsmatrizen, (c) spaetere Vertical- und Compliance-Erweiterungen fuer Strategie und HR sowie (d) Outcome- und Loop-Orchestrierung auf Basis der bestehenden Artifact- und Run-Mechanik. Fuer MVP 0.1 wird dieser Delta bewusst scharf zugeschnitten: nur Investment, nur bestehende Kernartefakte, kein paralleles Subsystem, keine Loops im ersten Lieferpfad.

### 1.4 MVP 0.1 — bewusster Zuschnitt

DecisionControl startet **nicht** als Drei-Segmente-Wave. MVP 0.1 beweist zunaechst nur einen einzigen, vollstaendigen Wertpfad:

1. `solution_space` fuer Optionen
2. `research_dataset` fuer Evidenz
3. `options_comparison` als scoring-faehige Vergleichsbasis
4. `investment_memo` als fachlicher Hauptoutput
5. `decision_doc` als formale Abschluss- und Freigabeschicht
6. einfacher Outcome-Reminder

Damit gilt fuer MVP 0.1 explizit:

- **Primärsegment:** nur Investment / Kapitalallokation
- **Neue Plattformlogik:** nur generischer `scoring_contract`
- **Neue UI:** nur scoring-faehige Erweiterung in `options_comparison`
- **Nicht Teil des MVP:** `dc-strategy`, `dc-hr-decision`, Multi-Reviewer-Scoring, Loop-Infrastruktur, Outcome-Kalibrierung, institutionelles Lernen

---

## 2. Marktkontext & Positionierung

### 2.1 Marktlücke

Der Decision Intelligence-Markt wird 2025 auf ca. 17–19 Mrd. USD global geschätzt (CAGR 16–20 % bis 2030). Der europäische Anteil beträgt ca. 22–25 %. Die Lücke ist klar:

- **Enterprise-Giganten** (IBM, SAP, Oracle, Microsoft) adressieren Konzerne mit IT-Abteilung — nicht KMU, nicht Mittelstand.
- **Spezialisierte Plattformen** (FICO, Aera, Quantexa) sind vertikal fokussiert (Finanz-Compliance, Supply Chain) und für KMU unerschwinglich.
- **Excel + PowerPoint** sind der reale Wettbewerber — und decken alles bis Funktion 6 ab, aber kein Tracking, kein Lernen, kein Audit-Trail.

DecisionControl adressiert den **unterversorgten Mittelstand** mit einer DSGVO-nativen, europäischen Plattform.

### 2.2 Positionierungsstatement

> DecisionControl ist die erste strukturierte Entscheidungsplattform, die vom ersten Kriterium bis zum Ergebnis-Feedback alles in einem System verbindet — erschwinglich für KMU, ohne Enterprise-IT, DSGVO-nativ, europäisch.

---

## 3. Feature-by-Feature Wettbewerbsvergleich

Bewertungslegende: `●` = stark abgedeckt · `◑` = teilweise / mit Einschränkungen · `○` = nicht vorhanden

### 3.1 Funktionstiefe-Vergleich

| Funktion | Excel / PPT | AlphaSense | FICO | Aera Tech | Cloverpop | NexStrat AI | Workday AI | **DecisionControl** |
|---|---|---|---|---|---|---|---|---|
| **1 Informationsbeschaffung** | ◑ manuell | ● stark | ◑ Finanz | ◑ SC-Daten | ○ | ◑ | ◑ | ● via Deep Research |
| **2 Kriterien & KPIs** | ◑ unstrukturiert | ○ | ● Finanz | ◑ | ◑ | ◑ | ◑ HR | ● gewichtet, auditiert |
| **3 Szenarien** | ◑ manuell | ◑ Research | ◑ Finanz | ● SC-Ops | ◑ | ● Strategie | ○ | ● options_comparison |
| **4 Risikoanalyse** | ◑ manuell | ◑ | ● Finanz | ◑ SC | ○ | ◑ | ◑ | ● risk_register + AskMe |
| **5 Optimierungsloops** | ◑ manuell | ○ | ◑ | ● SC-Automation | ◑ | ◑ | ○ | ● Versions + Collaboration |
| **6 Empfehlung** | ◑ informell | ○ | ● regelbasiert | ● automated | ◑ | ● | ◑ | ● decision_doc + approval |
| **7 Ausführung** | ○ | ○ | ● | ● SC | ○ | ○ | ● HR | ◑ action_plan + derive |
| **8 Tracking** | ○ | ○ | ● | ● SC | ◑ | ○ | ◑ | ◑ Lifecycle Dashboard (● Phase 2) |
| **9 Institutionelles Lernen** | ○ | ○ | ◑ | ◑ SC | ◑ | ○ | ◑ | ◑ konzipiert (● Phase 4) |

### 3.2 Segment-Abdeckungs-Vergleich

| Segment | Excel / PPT | AlphaSense | FICO | Aera | Cloverpop | NexStrat | Workday | **DecisionControl** |
|---|---|---|---|---|---|---|---|---|
| Kapitalallokation | ◑ | ● Research | ◑ | ○ | ◑ | ◑ | ○ | ● Primärsegment |
| Unternehmensstrategie | ◑ | ◑ | ○ | ○ | ● | ● | ○ | ● Primärsegment |
| Personalentscheidungen | ◑ | ○ | ○ | ○ | ◑ | ○ | ● | ● Primärsegment |
| Beschaffung / SCM | ◑ | ○ | ◑ | ● | ◑ | ○ | ○ | ◑ Modul |
| Projektpriorisierung | ◑ | ○ | ○ | ○ | ● | ◑ | ○ | ◑ Modul |
| Compliance | ◑ | ◑ | ● | ◑ | ◑ | ○ | ◑ | ◑ langfristig |

### 3.3 Produktdimensions-Vergleich

| Produktdimension | Excel / PPT | FICO | Cloverpop | NexStrat | **DecisionControl** |
|---|---|---|---|---|---|
| **Audit-Trail** | ○ keine | ● vollständig | ◑ Prozess-Log | ◑ | ● trace_id + approval |
| **Multi-Stakeholder** | ◑ manuell | ◑ | ● | ◑ | ● Collaboration MVP |
| **KMU-Zugänglichkeit** | ● | ○ Enterprise | ◑ | ◑ | ● Self-Serve + Beratung |
| **DSGVO / EU-nativ** | ◑ | ◑ US-Fokus | ◑ US | ◑ US | ● managed EU SaaS |
| **AI-gestützte Recherche** | ○ | ◑ | ○ | ◑ | ● Deep Research |
| **Outcome-Tracking** | ○ | ◑ Finanz | ◑ | ○ | ◑ (● Phase 2) |
| **Institutionelles Lernen** | ○ | ◑ | ◑ | ○ | ◑ (● Phase 4) |
| **Preisrahmen** | frei | $$$$ Enterprise | $$ | $$$ | $ KMU-freundlich |
| **Implementierungsaufwand** | niedrig | sehr hoch | mittel | hoch | niedrig (Self-Serve) |
| **Domainspezifische Templates** | ○ | ● Finanz | ○ | ◑ | ● pro Segment |

### 3.4 Strategische Schlussfolgerung

**DecisionControl gewinnt, wo alle anderen verlieren:** Kein einzelner Wettbewerber deckt heute mehr als 2 Segmente stark ab. FICO dominiert Finanz-Compliance, Aera dominiert Supply Chain, Workday dominiert HR-Prozesse — aber keiner verbindet diese Bereiche, keiner ist für KMU erschwinglich, und keiner bietet den vollständigen Pfad von Kriterium bis Outcome-Lernen.

Der stärkste Differenziator ist nicht ein einzelnes Feature, sondern die **Breite × Tiefe × Zugänglichkeit**-Kombination — kombiniert mit dem strategischen Vorteil, dass der reale Hauptwettbewerber (Excel/PowerPoint) bei Funktion 6 aufhört.

---

## 4. Top-3 Zielsegmente

### Segmentierungslogik

Die Segmentierung folgt der **Art der Entscheidung**, nicht der Unternehmensgröße. Das ermöglicht eine einheitliche Produktplattform mit segmentspezifischen Domainpacks.

### Segment 1: Kapitalallokation & Investment

**Zielgruppe:** VC-Fonds, PE-Teams, Business Angels, Family Offices, M&A-Teams

**Buyer-Pain:** Millionen-Entscheidungen auf Basis von Bauchgefühl, inkonsistenten Excel-Tabellen ohne Versionierung und informellen Team-Diskussionen — ohne nachvollziehbaren Audit-Trail für LPs, Co-Investoren und Regulatoren.

**Warum jetzt:**
1. Höchste Zahlungsbereitschaft im Portfolio — Fehlentscheidungen kosten Millionen
2. Geringster Wettbewerb im Kernbereich (Kriterien + Empfehlung): Excel ist der reale Konkurrent
3. aiboard hat `decision_doc`, `options_comparison`, `research_dataset`, `compare`-Action bereits im MVP
4. Beratungseinstieg sofort möglich: ein Workshop pro Deal-Runde reicht als Erstumsatz

**Domainpack:** `dc-investment`

**MVP-Status:** Primärer MVP-Korridor.

---

### Segment 2: Unternehmensstrategie & Make-or-Buy

**Zielgruppe:** CEOs, Geschäftsführer, Strategieabteilungen, Beiräte, Berater — vorrangig DACH-Mittelstand (50–500 MA)

**Buyer-Pain:** Strategische Weichenstellungen werden mit politischem Konsens statt objektivem Rahmen getroffen — keine Dokumentation für Aufsichtsgremien, keine Vergleichbarkeit über Zeit.

**Warum jetzt:**
1. Größtes Marktsegment mit ~21 Mrd. USD global — am stärksten unterversorgt im Mittelstand
2. `strategy_outline` ist TTFV-KPI von aiboard — das Produkt ist bereits darauf ausgerichtet
3. DSGVO-nativ + europäischer Fokus: klarer Vorteil gegenüber US-Anbietern
4. Referenzwirkung: Ein Mittelständler als Showcase öffnet 10 weitere im DACH-Netzwerk

**Domainpack:** `dc-strategy`

**MVP-Status:** Bewusst nicht Teil von MVP 0.1; Folgephase nach Investment-Beweis.

---

### Segment 3: Personalentscheidungen & Talent

**Zielgruppe:** HR-Leiter, Personalentwickler, Geschäftsführer in KMU, Hiring Manager

**Buyer-Pain:** Stellenbesetzungen laufen über persönliche Eindrücke und undokumentierte Kriterien — AGG-Klagen sind schwer abzuwehren, Entscheidungen sind nicht reproduzierbar.

**Warum jetzt:**
1. EU AI Act + AGG erzeugen regulatorischen Pull: Unternehmen müssen Personalentscheidungen dokumentieren
2. aiboard hat den HR Gold-Path bereits: `stellenausschreibung`-Flow (SPRINT-8.3) ist produktiv
3. Niedrigste Einstiegshürde: jedes KMU hat Personalentscheidungen, kein IT-Projekt nötig
4. `derive`-Action für AGG-konforme Ablehnungsbriefe ist bereits implementiert (Wave F)

**Domainpack:** `dc-hr-decision` (Erweiterung des bestehenden `hr`-Packs)

**MVP-Status:** Bewusst nicht Teil von MVP 0.1; Folgephase nach Investment-Beweis.

---

## 5. Killer Use Cases

### UC-1: Deal-Scoring & Investment-Memo

**Tagline:** Von der Deal-Idee zum LP-fähigen Investment-Memo in unter 30 Minuten

**Segment:** Kapitalallokation · **Domainpack:** `dc-investment`

**Ausgangssituation heute:** Ein Business Angel erhält 3 Startup-Decks pro Woche. Jedes Mal Excel, jedes Mal anders bewertet, kein Vergleich zwischen Deals, kein Audit-Trail für den Syndikats-Partner.

#### Ablauf

1. **Optionen sammeln** — Guided Creation aktiviert `dc-investment` und startet mit `solution_space` + `research_dataset` + `options_comparison`.
2. **Research aufbauen** — Deep Research liefert Markt-, Wettbewerbs- und Team-Evidenz als `research_dataset`.
3. **Scoring durchführen** — `options_comparison` wird um gewichtete Kriterien erweitert. Scores, Begründungen und Evidence-Links leben im selben Vergleichsartefakt.
4. **Memo ableiten** — `investment_memo` fasst Kontext, Bewertungslogik, Scores, Risiken und Empfehlung zusammen.
5. **Entscheidung finalisieren** — `decision_doc` dokumentiert Freigabe und formalen Abschluss.
6. **Outcome erinnern** — ein einfacher Reminder fragt spaeter nach dem realen Ergebnis; kein Loop, kein automatisches Lernen im MVP.

#### UI-Anforderungen

**Screen UC1-1: Deal-Board Startansicht**
- Projektkartenansicht (Wave K, SPRINT-CLAUDIFY-0 ✅) zeigt aktive Deal-Boards
- CTA „Neues Deal-Board starten" → Guided Creation des `dc-investment`-Packs
- Guided Creation erzeugt automatisch: `solution_space` (blau, confirmed) + `research_dataset` (grau, proposed) + `options_comparison` (grau, proposed)
- Graph zeigt die drei Artefakte als verbundenen MVP-Startpfad

**Screen UC1-2: Scoring in `options_comparison` (Overlay)**
- Artefakt-Overlay oeffnet sich bei Klick auf `options_comparison`
- **Kriterien-Tab** (primärer Tab):
  - Tabelle: Kriterium · Beschreibung · Gewichtung (%) · Skala
  - „+ Kriterium hinzufügen" Button
  - Gewichtungs-Summenanzeige: `85 / 100 %` in Amber wenn < 100, Grün wenn = 100
  - Validierungs-Hinweis inline: „Gewichtung muss 100 % ergeben"
  - Pack-Vorlagen als Dropdown: „Investment Standard", „Early Stage", „Growth"
- **Kontext-Tab**: Vergleichszweck, Bewertungslogik, Entscheidungsrahmen
- **Versionen-Tab**: Änderungshistorie mit `scored_by` + Zeitstempel

**Screen UC1-3: Options-Comparison (Overlay)**
- `options_comparison`-Overlay zeigt Matrix-Layout:
  - Zeilen = Kriterien (aus dem eingebetteten `scoring_contract`)
  - Spalten = Deals (max. 5, je eine Karte mit Deal-Name + Logo-Platzhalter)
  - Zellen = Score (1–5) + Begründungsfeld (expandierbar)
- Gewichteter Score wird in Echtzeit unten pro Spalte berechnet: `Σ(score_i × weight_i)`
- Farbkodierung der Zellen: 1–2 = Rot-Ton, 3 = Neutral, 4–5 = Grün-Ton
- Evidence-Link in Zellen: Klick öffnet Snippet aus verknüpftem `research_dataset`
- `quality_state`-Badge oben rechts: „Entscheidungsbereit" (grün) / „Unvollständig" (amber) mit Tooltip
- Rechte Spalte: Rang-Anzeige (1. Deal B — 4,2 Punkte / 2. Deal A — 3,8 Punkte)

**Screen UC1-4: Investment-Memo Generierung**
- Chat-Eingabe oder Button „Investment-Memo erzeugen" triggert Action Contract
- Plan-Panel (3 Steps): Recherche-Konsolidierung → Struktur erzeugen → Memo schreiben
- Memo-Overlay zeigt sections: Executive Summary · Scoring-Zusammenfassung · Risiken · Empfehlung
- Approval-Flow: Großer „Freigeben"-Button oben rechts — 1 Klick, `approval_status = approved`
- Status-Badge nach Freigabe: „Freigegeben · [Datum] · [Name]"

**Screen UC1-5: Board-Export**
- „Exportieren" → Dropdown: „Investment-Memo (PDF)" / „Scoring-Matrix (PDF)" / „Vollständiger Report (PDF)"
- PDF enthält: Deckblatt · Kriterien-Übersicht · Deal-Vergleich als Tabelle · Risikoregister · Empfehlung · Audit-Trail
- DSGVO-Hinweis: „Dieses Dokument enthält vertrauliche Investitionsdaten"

**Demo-Kern:** Drei Startups in `solution_space` sammeln → Research anbinden → in `options_comparison` scoren → `investment_memo` erzeugen → `decision_doc` freigeben → PDF-Export.

**Wow-Moment:** Der Investor sieht zum ersten Mal alle Deals nebeneinander mit denselben Kriterien — und kann einem Co-Investor in einem Satz erklären, warum Deal B gewählt wurde.

**aiboard heute:** `research_dataset` ✅ · `options_comparison` ✅ · `compare`-Action ✅ · `decision_doc` + `approval_status` ✅ · `risk_register` ✅ · `outcome_check` (Pilot) ✅ · Projektkartenansicht ✅

**Noch zu bauen:** Scoring/Gewichtungsmodul · `dc-investment`-Pack-Profil · Matrix-UI in `options_comparison` · Investment-Memo-Export

**Aufwand:** 2–3 Sprints (SPRINT-DC-1 + SPRINT-DC-2)

---

### UC-2: Make-or-Buy Entscheidung

**Status:** Post-MVP-Erweiterung.

**Tagline:** Strategische Weichenstellung mit Stakeholder-Alignment und Board-Dokumentation

**Segment:** Unternehmensstrategie · **Domainpack:** `dc-strategy`

**Ausgangssituation heute:** Ein Mittelständler muss entscheiden: Eigenentwicklung oder Zukauf? Heute: 3 PPT-Präsentationen, 2 Excel-Tabellen, ein Meeting ohne klares Ergebnis, 6 Wochen später noch keine Entscheidung.

#### Ablauf

1. **Entscheidungsrahmen setzen** — `strategy_outline` als Leit-Artefakt. Guided Creation schlägt vor: `strategic_decision_doc`, `risk_register`, `constraints_brief`.
2. **Optionen erarbeiten** — `solution_space`: Option A (Build), B (Buy), C (Partner). Jede Option als Graph-Zweig.
3. **Kriterien & kollaborative Gewichtung** — `make_or_buy_analysis` fungiert als scoring-faehiges Vergleichsartefakt mit Stakeholder-Rollen. Ein separater Typ `make_or_buy_scoring_model` wird nicht eingefuehrt; das fachliche Geruest liegt in `make_or_buy_analysis` plus gemeinsamem `scoring_contract`.
4. **Marktrecherche** — Deep Research: Anbietervergleich, Marktpreise, Referenzprojekte. Gemeinsame Evidenzbasis.
5. **Vergleich & Entscheidung** — `options_comparison` mit Scoring. Perspectives-Checker: alle Rollen beigetragen?
6. **Board-Dokumentation** — `strategic_decision_doc` als Board-Package mit vollständigem Entscheidungspfad.

#### UI-Anforderungen

**Screen UC2-1: Entscheidungs-Setup**
- Guided Creation Dialog: „Welche Art von Entscheidung treffen Sie?"
  - Radio-Auswahl: Make-or-Buy · Investition · Strategische Ausrichtung · Sonstiges
  - Nach Auswahl: automatische Graph-Struktur vorschlagen (grau/proposed)
- Stakeholder-Rollen-Konfiguration im `strategic_decision_doc`-Overlay:
  - Tabelle: Rolle (Finanzen, IT, Legal, Operations) · Zugewiesen an (User-Picker) · Pflicht / Optional
  - Status-Spalte: „Ausstehend" / „Beigetragen" (grün wenn Scoring erfolgt)

**Screen UC2-2: Kollaborative Gewichtungs-Ansicht**
- `make_or_buy_analysis`-Overlay:
  - **Mein Scoring**-Tab: eigene Kriteriengewichtung und Scores
  - **Team-Übersicht**-Tab: Aggregation aller Scores
    - Für jedes Kriterium: Durchschnittsscore + Streuungsindikator
    - Abweichungsmarkierung: bei Scores-Streuung > 1,5 Punkte → Amber-Badge „Diskussionsbedarf"
  - Presence-Indikatoren (Wave E ✅): Avatare zeigen, wer gerade aktiv bewertet
  - Catch-up-Hinweis wenn andere seit meinem letzten Besuch Scores geändert haben

**Screen UC2-3: Options-Comparison mit Multi-Stakeholder-Scores**
- Matrix-Ansicht wie UC-1, zusätzlich:
  - Pro Zelle: mein Score (groß) + Team-Durchschnitt (klein, grau)
  - Filter: „Nur meine Scores" / „Team-Durchschnitt" / „Abweichungen anzeigen"
  - Kommentar-Indikator an Zellen mit offenem Feedback (Kollaboration-MVP ✅)
- Perspectives-Checker als Banner wenn Rollen fehlen: „Finance hat noch nicht bewertet — Entscheidung noch nicht freigabefähig"

**Screen UC2-4: Board-Report Vorschau**
- Dedizierter „Report"-Tab im `strategic_decision_doc`-Overlay
- Live-Vorschau des Board-Reports: alle Abschnitte mit aktuellem Inhalt
- Abschnitte: Entscheidungsrahmen · Beteiligte Stakeholder · Optionenvergleich · Scoring-Ergebnis · Risikoregister · Begründung · Minderheitsvoten
- „Exportieren" → PDF, „Teilen" → Share-Link (konzept-sharing.md ✅)

**Demo-Kern:** Stakeholder-Rollen zuweisen → kollaboratives Scoring → Perspectives-Checker → `strategic_decision_doc` mit Audit-Trail → Board-PDF.

**Wow-Moment:** Der Geschäftsführer sieht, dass alle Stimmen dokumentiert sind und die Entscheidung begründet ist — nicht als Kompromiss, sondern als nachvollziehbares Ergebnis mit vollständigem Pfad.

**aiboard heute:** `strategy_outline` ✅ · `solution_space` + `options_comparison` ✅ · Collaboration MVP ✅ · `decision_doc` + `approval_status` ✅ · Deep Research + `research_dataset` ✅ · `constraints_brief` ✅ · Share-Funktion ✅

**Noch zu bauen:** Multi-Stakeholder-Scoring-Aggregation · Perspectives-Checker · scoring-faehige Spezialisierung von `make_or_buy_analysis` · `dc-strategy`-Domainpack · Board-PDF-Template

**Aufwand:** 2–3 Sprints (SPRINT-DC-1 + SPRINT-DC-3)

---

### UC-3: Kandidaten-Scoring & Einstellungsentscheidung

**Status:** Post-MVP-Erweiterung.

**Tagline:** Vom Stellenprofil zur dokumentierten, AGG-konformen Einstellungsentscheidung

**Segment:** Personalentscheidungen · **Domainpack:** `dc-hr-decision`

**Ausgangssituation heute:** Ein KMU schreibt eine Führungskraft aus. 12 Bewerbungen. Jede Person bewertet nach eigenem Maßstab, Entscheidung fällt im Bauchgefühl-Meeting, Begründung gegenüber abgelehnten Kandidaten unmöglich.

#### Ablauf

1. **Anforderungsprofil definieren** — `rollenprofil` mit Muss-Kriterien und Gewichtung. Einmal definieren, als Vorlage wiederverwendbar.
2. **Stellenausschreibung erzeugen** — Gold-Path (SPRINT-8.3 ✅): Rollenprofil + Marktevidenz → Stellentext + Gehaltsbandbreite.
3. **Kandidaten erfassen** — `structured_extraction`: CVs als Input → `kandidatenprofil`-Artefakte. Vergleichbar durch einheitliches Schema.
4. **Scoring-Matrix** — `candidate_comparison`: Top-Kandidaten, jedes Kriterium mit Begründung und CV-Referenz. Mehrere Interviewer kollaborativ.
5. **Entscheidung dokumentieren** — `hiring_decision_doc`: Gewählter Kandidat, Begründung, Minderheitsvoten. `approval_status = approved`.
6. **AGG-konforme Ablehnungsbriefe** — `derive`-Action (Wave F ✅): `hiring_decision_doc` → Ablehnungsschreiben.

#### UI-Anforderungen

**Screen UC3-1: Stellenprofil & Kriterien**
- `rollenprofil`-Overlay mit zwei Hauptbereichen:
  - **Anforderungen**: Muss-Kriterien / Kann-Kriterien als Bullet-Listen (editierbar)
  - **Scoring-Kriterien**: Tabelle mit Kategorien (Fachlich / Persönlich / Kulturell / Strategisch), Gewichtung und AGG-Hinweis
- AGG-Compliance-Banner: „Folgende Kriterien sind ausgeschlossen: Alter, Geschlecht, Herkunft, Religion" — nicht ausblendbar
- „Vorlage speichern" → Kriterienmodell als wiederverwendbares Template im Pack

**Screen UC3-2: Kandidaten-Übersicht**
- Registry-Ansicht aller `kandidatenprofil`-Artefakte:
  - Karten-Grid oder Tabelle: Name · Position · Eingang-Datum · Status (Noch nicht bewertet / In Bewertung / Abgeschlossen)
  - Filter: Status · Bewertungspfad (offen/abgeschlossen) · Scoring-Vollständigkeit
  - „CV einlesen" → `structured_extraction`-Flow: PDF hochladen → `kandidatenprofil` entsteht
- Batch-Aktion: mehrere Kandidaten auswählen → „Zur Scoring-Matrix hinzufügen"

**Screen UC3-3: Kandidaten-Scoring-Matrix**
- `candidate_comparison`-Overlay:
  - Spalten = Kandidaten (max. 10), Zeilen = Kriterien (aus `rollenprofil`)
  - Zell-Inhalt: Score (1–5) + Begründung (expandierbar) + CV-Referenz (Link auf `kandidatenprofil`)
  - Gewichteter Gesamtscore pro Kandidat (Spalten-Footer), Rang-Anzeige
  - Multi-Reviewer: Tabs „Mein Score" / „Team-Score" / „Abweichungen"
  - AGG-Warnungen inline: wenn Begründungstext verbotene Kriterien enthält → Amber-Hinweis

**Screen UC3-4: Einstellungsentscheidung & Ablehnungsbriefe**
- `hiring_decision_doc`-Overlay:
  - Sections: Gewählter Kandidat (mit Score-Zusammenfassung) · Begründung · Abwägungen · Minderheitsvoten
  - Approval-Flow: HR-Leitung + GF müssen beide `approve` — Zwei-Faktor-Freigabe konfigurierbar
  - Nach Approval: Button „Ablehnungsbriefe erzeugen" (triggert `derive`-Action)
- `derive`-Action Dialog:
  - Vorschau eines Musterbriefs (generiert aus `hiring_decision_doc`)
  - AGG-Compliance-Check automatisch: kein individueller Ablehnungsgrund der verbotene Merkmale nennt
  - Bulk-Versand via Mail-Connector (Wave I) oder Export als ZIP

**Demo-Kern:** `stellenausschreibung` erzeugen → CVs einlesen → Kandidaten-Scoring-Matrix → `hiring_decision_doc` → Ablehnungsbriefe per `derive`-Action generieren.

**Wow-Moment:** Die HR-Leiterin sieht: Alle Kandidaten wurden nach denselben Kriterien bewertet, die Entscheidung ist AGG-konform dokumentiert — und 11 Ablehnungsbriefe schreiben sich in 30 Sekunden.

**aiboard heute:** HR-Domainpack v2 ✅ · `stellenausschreibung` Gold-Path ✅ · `rollenprofil` / `kandidatenprofil` / `interview_scorecard` ✅ · `structured_extraction` ✅ · `options_comparison` ✅ · `decision_doc` + `approval_status` ✅ · `derive`-Action ✅ · Registry-Ansicht ✅

**Noch zu bauen:** gewichtete Erweiterung fuer `interview_scorecard` · `candidate_comparison`-Matrix-Schema · AGG-Compliance-Checker · `dc-hr-decision`-Domainpack-Erweiterung · Zwei-Faktor-Approval-Konfiguration

**Aufwand:** 1–2 Sprints (SPRINT-DC-4)

---

## 6. Produktarchitektur: DecisionControl über Domainpacks

### 6.1 Grundprinzip

DecisionControl ist **kein Monolith** neben aiboard, sondern ein **Pack- und Vertragszuschnitt** auf Basis bestehender aiboard-Bausteine. Fuer MVP 0.1 ist der Einstieg bewusst duenn: ein schlankes `dc-investment`-Pack-Profil plus generischer `scoring_contract`. Weitere Verticals folgen erst nach MVP-Beweis.

```
core-v2 / bestehende Basistypen
  └── dc-investment      (MVP 0.1; duennes Pack-Profil auf `solution_space`, `research_dataset`, `options_comparison`, `investment_memo`, `decision_doc`)
  └── dc-strategy        (Post-MVP)
  └── dc-hr-decision     (Post-MVP)
```

### 6.2 Domainpack `dc-investment` (v2-nahe MVP-Referenzskizze)

```yaml
slug: dc-investment
label: DecisionControl Investment
version: 1.0.0
status: planned
default_locale: de

guided_creation:
  lead_artifact_types:
    - options_comparison

artifact_types:
  - slug: options_comparison
    label: Investment-Vergleich
    purpose: Mehrere Investmentoptionen entlang gewichteter Kriterien vergleichbar machen.
    when_to_use: Wenn mehrere Deals mit derselben Bewertungslogik verglichen werden.
    description: Bestehender Vergleichstyp mit `scoring_contract` als MVP-Kern von DecisionControl.
    class: lead
    is_lead_artifact: true
    relations:
      supports:
        - investment_memo
        - decision_doc
      references:
        - solution_space
        - research_dataset
    creation_blueprint:
      required_companions:
        - solution_space
        - research_dataset
      optional_companions:
        - risk_register
    guided_creation:
      can_start_graph: true
      create_graph_label: Deal-Board starten
      default_graph_title: Investment Decision Board
      graph_skeleton:
        required_artifacts:
          - slug: solution_space
            role: lead
            initial_status: confirmed
          - slug: research_dataset
            relation: references
            initial_status: confirmed
          - slug: options_comparison
            relation: supports
            initial_status: confirmed
    quality_contract:
      checklist:
        - Mindestens 3 Kriterien sind definiert.
        - Die Gewichte ergeben zusammen 100 Prozent.
    askme_contract:
      focus_questions:
        - Welche Kriterien entscheiden ueber den Deal?
        - Welche Evidenz stuetzt den Vergleich?
    detail_fields:
      - key: scoring_template
        label: Scoring Template
```

Wichtige Reuse-Entscheidung fuer `dc-investment`:
- `solution_space`, `research_dataset`, `options_comparison`, `investment_memo` und `decision_doc` werden als bestehende Slugs wiederverwendet.
- `investment_memo` bleibt der kanonische Output-Slug. DecisionControl fuehrt keinen zweiten Memo-Typ mit paralleler Semantik ein.
- MVP 0.1 fuehrt **keinen** separaten Typ `deal_scoring_model` ein; Scoring sitzt direkt im bestehenden Vergleichsartefakt.

### 6.3 Domainpack `dc-strategy` (v2-nahe Kurzübersicht, Post-MVP)

```yaml
slug: dc-strategy
label: DecisionControl Strategie
version: 1.0.0
status: planned
default_locale: de

guided_creation:
  lead_artifact_types:
    - make_or_buy_analysis

artifact_types:
  - slug: make_or_buy_analysis
    label: Make-or-Buy-Analyse
    purpose: Mehrere strategische Optionen strukturiert vergleichen und gewichtet bewerten.
    when_to_use: Bei Build-vs-Buy-, Partner- oder Grundsatzentscheidungen mit mehreren Stakeholdern.
    description: Vergleichsartefakt fuer Optionen, Kriterien, Stakeholder-Beitraege und Abweichungen.
    class: analysis
    relations:
      requires:
        - solution_space
      supports:
        - strategic_decision_doc
      references:
        - constraints_brief
        - risk_register
    creation_blueprint:
      required_companions:
        - solution_space
      optional_companions:
        - constraints_brief
        - risk_register
    quality_contract:
      checklist:
        - Mindestens 2 Optionen sind vergleichbar beschrieben.
        - Kriterien und Gewichte sind transparent dokumentiert.
        - Offene Stakeholder-Beitraege sind sichtbar.

  - slug: strategic_decision_doc
    label: Strategisches Entscheidungsdokument
    purpose: Entscheidung, Begruendung und Minderheitsvoten fuer Board und Leitung festhalten.
    when_to_use: Wenn eine strategische Entscheidung formal freigegeben und kommuniziert werden soll.
    description: Governance-Artefakt fuer Entscheidungspfad, Stakeholder-Rollen und Export.
    class: output
    relations:
      requires:
        - make_or_buy_analysis
      references:
        - constraints_brief
        - risk_register
    quality_contract:
      checklist:
        - Bewertungsgrundlage ist nachvollziehbar verlinkt.
        - Pflicht-Stakeholder sind dokumentiert.
        - Empfehlung und Gegenargumente sind explizit benannt.
    detail_fields:
      - key: stakeholder_roles
        label: Stakeholder Roles
```

Wichtige Reuse-Entscheidung fuer `dc-strategy`:
- `make_or_buy_analysis` ist das scoring-faehige Fachartefakt. Ein separater Typ `make_or_buy_scoring_model` wird nicht eingefuehrt.
- `solution_space`, `constraints_brief`, `risk_register` und bestehende `decision_doc`-Semantik werden weiterverwendet.

### 6.4 Domainpack `dc-hr-decision` (v2-nahe Kurzübersicht, Post-MVP)

```yaml
slug: dc-hr-decision
label: DecisionControl HR Decisions
version: 1.0.0
status: planned
default_locale: de

guided_creation:
  lead_artifact_types:
    - candidate_comparison

artifact_types:
  - slug: candidate_comparison
    label: Kandidatenvergleich
    purpose: Mehrere Kandidaten entlang definierter Hiring-Kriterien vergleichbar bewerten.
    when_to_use: Nach CV-Sichtung und Interview-Schleifen vor der finalen Auswahlentscheidung.
    description: Matrixartefakt fuer Scores, Begruendungen, AGG-Hinweise und Team-Abweichungen.
    class: analysis
    relations:
      requires:
        - rollenprofil
        - kandidatenprofil
      references:
        - interview_scorecard
        - hr_richtlinie
      supports:
        - hiring_decision_doc
    creation_blueprint:
      required_companions:
        - rollenprofil
        - kandidatenprofil
      optional_companions:
        - interview_scorecard
        - hr_richtlinie
    quality_contract:
      checklist:
        - Alle Kandidaten nutzen dieselben Kernkriterien.
        - Begruendungen sind evidenzbasiert und AGG-konform.
        - Fehlende Bewertungen sind sichtbar.

  - slug: hiring_decision_doc
    label: Hiring-Entscheidung
    purpose: Auswahl, Begruendung und Freigabepfad fuer eine Besetzungsentscheidung festhalten.
    when_to_use: Wenn aus bewerteten Kandidaten eine formale Einstellungsentscheidung entsteht.
    description: Governance-Artefakt fuer Auswahlentscheidung, Minderheitsvoten und Folgekommunikation.
    class: output
    relations:
      requires:
        - candidate_comparison
      references:
        - kandidatenprofil
        - rollenprofil
    action_contract:
      derive:
        label: Ablehnungsschreiben erzeugen
        outputs:
          result_kind: derived_artifacts
    quality_contract:
      checklist:
        - Bewertungsgrundlage ist nachvollziehbar verlinkt.
        - Hiring Manager und HR sind als Freigaberollen dokumentiert.
        - Folgekommunikation ist aus der Entscheidung ableitbar.
    detail_fields:
      - key: approver_roles
        label: Approver Roles
      - key: minority_votes
        label: Minority Votes
```

Wichtige Reuse-Entscheidung fuer `dc-hr-decision`:
- `rollenprofil`, `kandidatenprofil` und `interview_scorecard` werden aus `hr-v2` wiederverwendet und erweitert.
- Es werden **keine** parallelen Slugs `role_profile` oder `candidate_profile` eingefuehrt.

### 6.5 Reuse- und Migrationsentscheidungen

1. `investment_memo` wird als bestehender kanonischer Output-Typ wiederverwendet; notwendige DC-spezifische Felder oder Templates werden ueber Pack-Konfiguration und Migration bestehender Relationen angebunden.
2. `options_comparison` bleibt die technische Vergleichsbasis; DecisionControl fuehrt scoring-faehige Fachspezialisierungen ein, keine zweite parallele Vergleichslogik.
3. Im HR-Bereich werden die bestehenden Typen `rollenprofil`, `kandidatenprofil` und `interview_scorecard` gezielt erweitert statt englische Paralleltypen zu schaffen.
4. `artifact_outcome` bleibt das plattformweite Outcome-Datenmodell gemaess `konzept.md`; DecisionControl definiert darauf aufbauende Review-Zeitpunkte und UI-Flows, aber kein proprietaeres Nebenmodell.
5. Falls bestehende Relationen fuer `investment_memo` oder `decision_doc` im Universal/Core-Bestand nicht ausreichen, erfolgt die Erweiterung ueber kontrollierte Pack-Migration statt ueber neue, semantisch konkurrierende Slugs.

---

## 7. Neues Kernelement: Scoring-Modell

Das **Scoring/Gewichtungsmodul** ist der zentrale neue Plattformbaustein von DecisionControl. Es erweitert das bestehende Artefaktsystem um strukturierte, numerische Bewertungsmodelle und versorgt Investment-, Strategie- und HR-Flows mit einem gemeinsamen Fachvertrag.

### 7.1 Datenmodell-Erweiterung

```json
{
  "scoring_contract": {
    "type": "weighted_criteria",
    "version": 1,
    "criteria": [
      {
        "id": "c_team",
        "label": "Gründerteam",
        "weight": 0.35,
        "scale": "1-5",
        "description": "Erfahrung, Komplementarität, Track Record"
      }
    ],
    "weight_validation": "sum_must_equal_1"
  },
  "scores": {
    "option_a": {
      "c_team": {
        "value": 4,
        "rationale": "Erfahrenes Team, 2× Exit",
        "evidence_ref": "ref:artifact:123",
        "scored_by": "user:42",
        "scored_at": "2026-04-01T10:00:00Z"
      }
    }
  },
  "computed": {
    "option_a": {
      "weighted_score": 3.95,
      "completeness": 1.0,
      "computed_at": "2026-04-01T10:00:00Z"
    }
  }
}
```

### 7.2 Schnittstellenrahmen

Die konkrete API-Signatur wird in `SPRINT-DC-1` gegen die bestehende Artifact- und Action-Runtime aus `SPRINT-8.7` finalisiert. Bevorzugt ist eine Loesung, die den bestehenden Execute-/Validate-Pfad erweitert statt ein zweites paralleles Runtime-System einzufuehren.

Moegliche v1-Schnittstellen:

```
POST /artifacts/{id}/scoring/criteria         → Kriterien definieren/aktualisieren
POST /artifacts/{id}/scoring/score            → Score fuer eine Option oder einen Reviewer eintragen
GET  /artifacts/{id}/scoring/computed         → Berechnete Scores abrufen
POST /artifacts/{id}/scoring/aggregate        → Multi-Reviewer-Aggregation berechnen
POST /artifacts/{id}/actions/validate         → scoring-aware Quality-Gate ausfuehren
POST /artifacts/{id}/actions/refresh          → Recompute / Rebalance ausloesen
```

### 7.3 Scoring-Engine

- `weighted_score = Σ(criteria_score_i × weight_i)`
- `completeness = count(scored_criteria) / count(total_criteria)`
- Alle Score-Einträge tragen `trace_id` und `scored_by`
- Scores sind nicht überschreibbar — neue Version erzeugt neuen Eintrag (Audit-Trail)
- Multi-Reviewer: `aggregate_score = avg(scorer_weighted_scores)` + Streuungsmetrik

### 7.4 Quality-Gate

```
quality_state = "decision_ready" wenn:
  completeness >= 0.8
  weight_sum == 1.0
  min_options >= 2
  risk_register vorhanden (wenn scoring_contract.require_risk_register = true)
  required_perspectives alle beigetragen (wenn stakeholder_roles konfiguriert)
```

`decision_ready` ist dabei kein zweites globales Statussystem, sondern ein fachlicher Qualitaetszustand, der auf bestehende `quality_status`-, Review- und Lifecycle-Achsen anschliessen muss.

---

### 7.5 LLM Score-Assist

**LLM Score-Assist** ergaenzt das Scoring-Modell um eine KI-gestuetzte Erstbefuellung der Scoring-Eintraege. Das LLM liest die Kriterien des `scoring_contract`, analysiert den verfuegbaren Artefakt- und Recherche-Kontext und schlaegt pro Kriterium einen Score-Eintrag vor. Der Mensch reviewt und schreibt Werte bei Bedarf manuell um.

#### Flow

1. Nutzer triggert `suggest_scores`-Action auf einem Scoring-Artefakt (z. B. `deal_scorecard`).
2. Backend laedt `scoring_contract.criteria` aus dem Domainpack-Typ des Artefakts.
3. `_assemble_scoring_fill_prompt(criteria, context_text)` baut einen strukturierten Prompt: Kriterien-Labels, Skalen-Grenzen und -Beschreibungen, verfuegbarer Kontext (Recherche-Datensaetze, `artifact_files`, Graph-Kontext).
4. LLM gibt ein JSON-Array zurueck: `[{option_key, option_label, criterion_key, value, rationale, evidence_ref, confidence}]`
5. Parser validiert `option_key` und `criterion_key` gegen die aktuelle Matrix; `upsert_score_entry` schreibt jeden gueltigen Eintrag mit `scored_by: "llm:<model_id>"`, `confidence` und `trace_id`.
6. UI zeigt Vorschlaege als ausstehend markiert ("AI-Vorschlag") — Nutzer akzeptiert oder verwirft pro Zeile.

#### Invarianten

- Bestehende Human-Scores werden **nicht** ueberschrieben (Opt-in-Override erforderlich).
- Jeder LLM-Score traegt `scored_by: "llm:<model_id>"` und ein `confidence`-Feld.
- Audit-Trail ist identisch zu manuellen Scores; `scored_by`-Wert unterscheidet die Herkunft.
- Fehlendes Kriterium im LLM-Output → Score bleibt leer, kein Fehler, kein Partial-Rollback.
- Fehlende oder ungueltige `option_key`-/`criterion_key`-Kombinationen werden verworfen und im Response als `skipped` ausgewiesen.

#### Action-Contract-Erweiterung

```yaml
action_contract:
  suggest_scores:
    label: AI Score-Vorschlag
    objective: >
      Befuelle leere Scoring-Kriterien mit KI-gestuetzten Vorschlaegen
      basierend auf verfuegbarem Artefakt- und Recherche-Kontext.
    preconditions:
      required_context_types: [research_dataset]
      minimum_context_state: none
    source_policy:
      allowed_classes: [graph_context, research_dataset, artifact_files]
      preferred_classes: [research_dataset]
    output_schema:
      type: score_suggestions
      fields: [option_key, option_label, criterion_key, value, rationale, evidence_ref, confidence]

#### V1-Response-Contract

Die technische V1-Antwort von `POST /artifacts/{id}/scoring/suggest` ist bewusst an das bestehende Score-Entry-Modell ausgerichtet:

```json
{
  "suggestions": [
    {
      "option_key": "candidate_a",
      "option_label": "Candidate A",
      "criterion_key": "fachkompetenz",
      "value": 4,
      "rationale": "Erfuellt die Muss-Anforderungen im Stellenprofil belastbar.",
      "evidence_ref": "artifact:812#requirements",
      "confidence": 0.82
    }
  ],
  "skipped": [
    {
      "option_key": "candidate_x",
      "criterion_key": "unknown",
      "reason": "unknown_option_or_criterion"
    }
  ],
  "trace_id": "llm-score-suggest:123"
}
```
```

#### Implementierungs-Delta (TKT-DC-071)

| Teil | Modul | Beschreibung |
|------|-------|-------------|
| A | `backend/app/services/prompt_assembler.py` | `_assemble_scoring_fill_prompt(criteria, context_text)` |
| B | `backend/app/services/decision_scoring.py` | LLM-Response-Parser + `upsert_score_entry` mit `scored_by="llm:..."` |
| C | `backend/app/routes/artifact_routes.py` + `artifact_action_contract.py` | `suggest_scores`-Action registrieren; `POST /artifacts/{id}/scoring/suggest` |
| D | `frontend/src/components/ArtifactDecisionSupportPanel.tsx` | AI-Badge pro Kriterium-Zeile, Accept / Reject per Vorschlag |

---

### 7.6 Scorecard-Chat — Lesen und Argumentieren

**Scorecard-Chat** eroeffnet eine KI-gestuetzte Diskussionsebene direkt am Scoring-Artefakt. Der Nutzer kann einzelne Eintraege erklaeren lassen, die Einschaetzung hinterfragen oder mit dem LLM argumentieren, ohne die Scoring-UI zu verlassen. Das LLM kennt dabei die vollstaendige Scoring-Matrix als strukturierten Kontext.

#### Motivation

Der generische Artefakt-Chat injiziert heute nur `body` und `context_md` in den Prompt — die Kriterien, Gewichte, Pro-Option-Scores und Rationale aus `scoring_contract` + `scores` sind fuer das LLM unsichtbar. Damit kann das LLM keine fundierten Erklaerungen oder Gegenargumente zu konkreten Scorings liefern.

#### Lese-Modus: Erklaerung eines Scoring-Eintrags

Einstiegspunkt: "Ask AI"-Button pro Kriterium-Zeile in `ArtifactDecisionSupportPanel`. Triggert `handleStartAskMe` mit vorausgefuellter Seed-Message:

```
Erklaere Kriterium "[label]" (Gewicht [weight]%) fuer Option "[option_label]":
  aktueller Score [value]/[scale_max], Rationale: "[rationale]"
```

Das LLM erhaelt zusaetzlich den vollstaendigen `SCORING MATRIX:`-Block (s. u.) und kann die Einschaetzung im Kontext aller anderen Kriterien und Optionen diskutieren.

#### Schreib-Modus: Argumentieren und Score-Update

Der Nutzer kann im Chat argumentieren, warum ein Score zu hoch oder zu niedrig ist. Das LLM antwortet mit einer Gegenabwaegung. Nur wenn die Antwort zusaetzlich einen strukturierten `proposed_score_update`-Block liefert, zeigt die UI einen Accept-CTA. Bei Zustimmung nutzt die UI den bestehenden Score-Write-Pfad `POST /artifacts/{id}/scoring/score` mit erweiterter Payload und dokumentiert die Chat-Message-ID als `discussion_ref` im Score-Eintrag.

Invarianten fuer den Schreib-Modus:
- LLM schlaegt Score-Aenderungen **nur vor** — kein automatisches Schreiben
- Nutzer bestaetigt explizit vor dem Uebernehmen
- `scored_by` bleibt `"human"` (oder wird auf `"human:chat-assisted"` gesetzt), `discussion_ref` zeigt auf Chat-Message-ID

#### Maschinenlesbarer Chat-Vorschlag

Damit der Schreib-Modus implementierbar bleibt, darf die UI nur auf einem strukturierten Vorschlag operieren:

```json
{
  "answer_md": "...argumentative Antwort fuer den Nutzer...",
  "proposed_score_update": {
    "option_key": "candidate_a",
    "option_label": "Candidate A",
    "criterion_key": "fachkompetenz",
    "value": 3,
    "rationale": "Das Stellenprofil priorisiert Fuehrung weniger stark als bisher angenommen.",
    "confidence": 0.74
  }
}
```

Fehlt `proposed_score_update`, bleibt der Chat rein lesend und es erscheint kein Accept-Dialog.

#### Prompt-Erweiterung: SCORING MATRIX Block

`assemble_answer_prompt()` erhaelt einen neuen Injektionspfad fuer Artefakte mit `scoring_contract`:

```
SCORING MATRIX ([artifact_type] — [artifact_title]):
  Kriterien: [n], Gewichte: [w1%, w2%, ...]
  Optionen: [opt1, opt2, ...]

  | Kriterium         | Gew. | [opt1] | [opt2] | Rationale (opt1)        |
  |-------------------|------|--------|--------|-------------------------|
  | [criterion.label] |  25% |  4/5   |  2/5   | "[rationale text]"      |
  ...

  Completeness: [x]%  |  scored_by: human / llm / mixed
```

Dieser Block wird aus `resolve_decision_support()` serialisiert und in `assemble_answer_prompt()` als `SCORING MATRIX:`-Sektion eingefuegt, wenn `_decision_control` in der `presentation_json` vorhanden ist.

#### Implementierungs-Delta (TKT-DC-072)

| Teil | Modul | Beschreibung |
|------|-------|-------------|
| A | `backend/app/services/prompt_assembler.py` | `_inject_scoring_matrix(presentation_json)` — serialisiert Kriterien × Optionen-Tabelle; Integration in `assemble_answer_prompt()` |
| B | `backend/app/routes/artifact_routes.py` | bestehenden `POST /artifacts/{id}/scoring/score`-Pfad um `discussion_ref` erweitern |
| C | `frontend/src/components/ArtifactDecisionSupportPanel.tsx` | "Ask AI"-Button pro Kriterium-Zeile mit Seed-Message; Accept-Dialog nur bei `proposed_score_update` |

---

### 7.7 Criteria-Extraction aus Domainpack-Vorgaben und Stellenprofil

**Criteria-Extraction** leitet die `scoring_contract.criteria` einer konkreten Scorecard automatisch aus zwei Quellen ab:

1. **Domainpack-Vorgaben** — der Ziel-Artefakttyp (`candidate_scorecard`, spaeter weitere Scorecards) definiert `scoring_contract` als Vorlage mit Basis-Kriterien und Gewichts-Empfehlungen; diese werden als Startwerte uebernommen.
2. **Stellenprofil / Job-Description** — der Nutzer gibt ein `job_description`- oder `rollenprofil`-Artefakt als Quelle an; das LLM liest `requirements`, `success_criteria` und `team_fit` aus dem Body und schlaegt abgeleitete, rollenspezifische Kriterien mit Gewichten vor.

#### Motivation

`candidate_scorecard` in `dc-hr-decision` hat heute 5 hard-codierte Kriterien (fachlich / fuehrung / kultur / region / digital). Fuer jede Stelle sind andere Schwerpunkte relevant — ein Engineering-Role-Profil gewichtet `digital` und `fachlich` anders als eine Sales-Fuehrungsposition. Die Domainpack-Kriterien sind Defaults, keine Pflicht.

#### Flow

1. Nutzer oeffnet ein neues `candidate_scorecard`- (oder `interview_scorecard`-) Artefakt.
2. System prueft: Domainpack-Typ hat `scoring_contract.criteria`? → als Draft laden.
3. Nutzer triggert `extract_criteria`-Action **auf der Ziel-Scorecard** und waehlt ein `job_description`- oder `rollenprofil`-Artefakt als `source_artifact_id`.
4. Backend laedt den Body des Stellenprofils; `_assemble_criteria_extraction_prompt(body_text, base_criteria)` baut Prompt.
5. LLM gibt JSON-Array zurueck: `[{ criterion_key, label, weight, scale, description }]`; Gewichte-Summe muss 1.0 ergeben.
6. Parser validiert (3 ≤ n ≤ 8 Kriterien, Summe = 1.0 ±0.01, keine doppelten Keys).
7. UI zeigt Kriterien-Draft als editierbare Tabelle mit Gewichts-Schiebereglern — Nutzer passt an und uebernimmt.
8. Uebernommene Kriterien ersetzen den `scoring_contract.criteria`-Eintrag des Ziel-Artefakts (persistiert via `PATCH /artifacts/{id}/scoring/contract`). Wenn bestehende Scores dadurch inkompatibel werden, liefert der Write-Pfad zunaechst `409 scoring_conflict`; nur mit explizitem `drop_incompatible_scores: true` wird persistiert.

#### Action-Contract-Erweiterung (dc-hr-decision)

```yaml
# artifact_type: candidate_scorecard / interview_scorecard
action_contract:
  extract_criteria:
    label: Scoring-Kriterien ableiten
    objective: >
      Leite gewichtete Scoring-Kriterien fuer dieses Scorecard-Artefakt
      aus den Anforderungen und Erfolgskriterien eines Quell-Stellenprofils ab.
    preconditions:
      minimum_context_state: none
    source_policy:
      allowed_classes: [artifact_body]
      preferred_classes: [artifact_body]
      allowed_artifact_types: [job_description, rollenprofil]
    output_schema:
      type: criteria_draft
      fields: [criterion_key, label, weight, scale, description]
      constraints:
        min_criteria: 3
        max_criteria: 8
        weight_sum: 1.0
```

#### Invarianten

- Domainpack-Kriterien sind immer der Fallback — werden niemals geloescht ohne expliziten Nutzer-Override.
- LLM-Vorschlag wird als Draft angezeigt, nicht direkt persistiert.
- Gewichts-Summe == 1.0 wird frontend- und backendseitig validiert.
- Persistierung scheitert standardmaessig mit `409 scoring_conflict`, wenn bestehende Scores inkompatibel werden; nur explizites `drop_incompatible_scores: true` erlaubt das Entfernen inkompatibler Score-Eintraege.
- Jede Uebernahme von Kriterien erhoeht die artefaktlokale `scoring_contract.version` um 1.

#### Implementierungs-Delta (TKT-DC-073)

| Teil | Modul | Beschreibung |
|------|-------|-------------|
| A | `backend/domainpacks/dc-hr-decision/domainpack.v2.yaml` | `action_contract.extract_criteria` auf `candidate_scorecard` / `interview_scorecard` |
| B | `backend/app/services/prompt_assembler.py` | `_assemble_criteria_extraction_prompt(body_text, base_criteria)` |
| C | `backend/app/services/decision_scoring.py` | Criteria-Draft-Parser + Validator (sum=1.0, 3≤n≤8) |
| D | `backend/app/routes/artifact_routes.py` | `POST /artifacts/{id}/criteria/extract` (mit `source_artifact_id`) + `PATCH /artifacts/{id}/scoring/contract` (mit `drop_incompatible_scores`) |
| E | `frontend/src/components/ArtifactDecisionSupportPanel.tsx` oder neuer `CriteriaDraftPanel` | Editierbare Kriterien-Tabelle mit Gewichts-Schiebereglern und Uebernehmen-Button |

---

### 7.8 Domainpack-Produktisierung und Demo-Konsistenz

Die drei DC-9-Funktionen duerfen **nicht** entlang der aktuellen Demo-Beispiele hartcodiert bleiben. Alle fachlich relevanten Eigenschaften muessen im Domainpack oder in davon abgeleiteten Runtime-Vertraegen ausdrueckbar sein. Dazu gehoeren insbesondere:

- `scoring_contract` inklusive Kriterien, Gewichten, Skalen und `min_options`
- action-spezifische Source-Policies fuer `suggest_scores` und `extract_criteria`
- Quelle/Ziel-Semantik fuer artefaktbasierte Kriterien-Extraktion
- optionale Prompt-/Output-Contracts fuer Score-Vorschlaege und Chat-Vorschlaege

#### Produktisierungsanforderungen

1. **Schema-Vollstaendigkeit** — Das Domainpack-v2-Schema muss die fuer DC-9 benoetigten Action-Felder validieren koennen. Ein Konzeptfeld, das nicht im Schema beschreibbar ist, ist fuer DC-9 nicht produktionsreif.
2. **Editor-Faehigkeit** — Der Domainpack-Editor muss `scoring_contract` und die relevanten `action_contract`-Teile strukturiert bearbeiten koennen oder mindestens einen expliziten Raw-YAML-Fallback ohne Datenverlust anbieten.
3. **Seed-Konsistenz** — Demo-Seeds duerfen Kriterien-Keys und Gewichte nicht lokal definieren, wenn der Ziel-Typ bereits ein `scoring_contract` im aktiven Domainpack besitzt.
4. **Drift-Schutz** — Tests muessen absichern, dass Domainpack und Demo-Daten nicht auseinanderlaufen.

#### Implementierungs-Delta (TKT-DC-074)

| Teil | Modul | Beschreibung |
|------|-------|-------------|
| A | `backend/app/schemas/domainpacks.py` | Domainpack-v2-Schema fuer DC-9-Action-Felder erweitern |
| B | `frontend/src/components/domainpack-designer/forms/*` | Structured Editing oder verlustfreier Raw-Fallback fuer `scoring_contract` / `action_contract` |
| C | `backend/scripts/seed_demo_fastbreak.py` + weitere Seeds | Scorecards und Kriterien aus Runtime-Domainpack lesen statt lokal hardcoden |
| D | `backend/tests/*` | Drift-Schutz zwischen Domainpack und Demo-Seeds |

---

## 8. Neue Artefakttypen

### 8.1 Netto neue Typen

Fuer **MVP 0.1** ist kein neuer Business-Artefakttyp zwingend erforderlich. Der erste Lieferpfad arbeitet bewusst mit bestehenden Artefakten und fuehrt nur einen generischen `scoring_contract` als Plattformvertrag ein.

**Post-MVP-Kandidaten (ursprüngliche Planung):**

| Artefakttyp | Pack | Beschreibung |
|---|---|---|
| `strategic_decision_doc` | dc-strategy | Strategische Entscheidung mit Stakeholder-Rollen und Exportpfad |
| `make_or_buy_analysis` | dc-strategy | Scoring-faehige Make-or-Buy-Analyse auf Basis bestehender Vergleichslogik |
| `candidate_comparison` | dc-hr-decision | Kandidaten-Vergleichsmatrix mit gewichteten Scores und AGG-Checks |
| `hiring_decision_doc` | dc-hr-decision | Einstellungsentscheidung mit Multi-Role-Approval |
| `rejection_letter` | dc-hr-decision | AGG-konformes Ablehnungsschreiben als abgeleitetes Folgeartefakt |

**Decision-Hub-Typen (SPRINT-DC-7):**

*Decision Candidate Artifacts* — bewertet genau eine Option (`min_options: 1`, `is_decision_candidate: true`):

| Artefakttyp | Pack | Beschreibung |
|---|---|---|
| `deal_scorecard` | dc-investment | Bewertet einen Deal entlang der 5 Investment-Kriterien (team/market/product/traction/risk) |
| `option_scorecard` | dc-strategy | Bewertet eine strategische Option entlang der 5 Strategie-Kriterien |
| `candidate_scorecard` | dc-hr-decision | Bewertet einen Hiring-Kandidaten entlang der 5 HR-Kriterien |
| `job_description` | dc-hr-decision | Lead-Artefakt im Hiring-Projekt; kein Scoring, dient als Ankerpunkt |

*Decision Artifacts* — aggregiert N Kandidaten (`is_decision_artifact: true`):

| Artefakttyp | Pack | Kandidaten-Typ | Beschreibung |
|---|---|---|---|
| `investment_committee_decision` | dc-investment | `deal_scorecard` | Formale IC-Entscheidung über N bewertete Deals |
| `strategic_committee_decision` | dc-strategy | `option_scorecard` | Formale Strategieentscheidung über N bewertete Optionen |
| `hiring_selection_decision` | dc-hr-decision | `candidate_scorecard` | Formale Einstellungsentscheidung über N bewertete Kandidaten |

### 8.2 Explizit wiederverwendete Basistypen

| Artefakttyp | Herkunft | Rolle in DecisionControl |
|---|---|---|
| `investment_memo` | universal/core bzw. innovation-Bestand | Kanonischer Output fuer UC-1; wird fachlich geschaerft, nicht ersetzt |
| `decision_doc` | bestehende Kernlogik | Governance-Basis fuer Strategie- und HR-Entscheidungen |
| `options_comparison` | bestehende Kernlogik | Technische Vergleichsbasis fuer scoring-faehige Matrix-Ansichten |
| `rollenprofil` | `hr-v2` | Eingangstyp fuer Hiring-Kriterien und Rollenrahmen |
| `kandidatenprofil` | `hr-v2` | Zieltyp fuer CV-Extraktion und Bewertungsreferenz |
| `interview_scorecard` | `hr-v2` | Wiederverwendbarer Kriterien- und Bias-Guardrail fuer Hiring-Scoring |

---

## 9. Wave DC — MVP-first Umsetzungsplan

### 9.1 Einordnung in die Roadmap

Basierend auf der aktualisierten Roadmap (Stand 4. April 2026) ist der Status der vorausgehenden Sprints:

- `SPRINT-7.1` LLM Routing v1 — **done** ✅
- `SPRINT-8.7` Run-Registry, Refresh, Validate — **done** ✅
- `SPRINT-8.5` Execute Rollout über alle Packs — **done** ✅

Wave DC startet jetzt **MVP-first**. Der erste Lieferpfad ist:

1. `SPRINT-DC-1` — generischer Scoring-Kern auf `options_comparison`
2. `SPRINT-DC-2` — Investment-Gold-Path
3. `SPRINT-DC-5` — MVP-Closeout: Export, Outcome, Onboarding, Pilot-Readiness

`SPRINT-DC-3`, `SPRINT-DC-4` und `SPRINT-LOOPS-1` bleiben geplant, folgen aber ausdruecklich erst nach dem MVP-Nachweis.

### 9.1a Loop-Positionierung

Loops bleiben strategisch wichtig, sind aber **kein Bestandteil von MVP 0.1**. Der Grund ist bewusst produktstrategisch: Der erste Nachweis soll zeigen, dass strukturierter Vergleich plus Scoring plus Memo bereits echten Nutzwert liefert. Erst danach lohnt es sich, Outcome→Loop-Trigger, Kalibrierung und institutionelles Lernen auf diesen Pfad zu setzen.

Post-MVP gilt deshalb:

1. `SPRINT-LOOPS-1` liefert die technische Loop-Basis.
2. `TKT-DC-051` haengt Investment-Hooks an diese Basis.
3. `TKT-DC-048` bis `TKT-DC-050` verbinden manuelle Outcomes mit Outcome→Loop und Kalibrierung.
4. Strategy- und HR-spezifische Loop-Muster folgen erst mit ihren Verticals.

### 9.2 Sprint-Übersicht Wave DC

```
── Wave G (laufend) ────────────────
   SPRINT-8.5   Execute Rollout     ← Voraussetzung: Pack-Coverage für DC-Typen

── Wave K (parallel) ───────────────
   SPRINT-REFACTOR-APP / BACKEND
   SPRINT-CLAUDIFY-1 / CLAUDIFY-2

── Wave DC (neu) ───────────────────
  SPRINT-DC-1  Scoring Engine + Kern-UI
  SPRINT-DC-2  dc-investment + UC-1 Gold-Path
  SPRINT-DC-5  MVP Closeout: Export, Outcome, Pilot-Readiness
  SPRINT-DC-3  Post-MVP: dc-strategy
  SPRINT-DC-4  Post-MVP: dc-hr-decision
  SPRINT-DC-6  Outcome Review Phase 2 + Kalibrierung
  SPRINT-DC-7  Decision Hub: cross-project Aggregation + Visualisierung
  SPRINT-LOOPS-1  Post-MVP: Loop Foundations + Outcome→Loop
```

Operative Lesart:
- MVP 0.1 besteht aus `SPRINT-DC-1`, `SPRINT-DC-2` und `SPRINT-DC-5`.
- Strategy und HR bleiben Teil der Produktlinie, werden aber erst nach MVP priorisiert.
- Loops werden bewusst als nachgelagerter Differenzierungshebel aktiviert.

---

### MVP-Sprintfolge

| Sprint | Fokus | Lieferungen | Aufwand |
|---|---|---|---|
| DC-1 | Scoring Foundation | `scoring_contract`, Matrix-UI, `decision_ready`, `scoring_summary` | ~9 Tage |
| DC-2 | Investment MVP | `dc-investment`, Guided Creation, scoring-faehige `options_comparison`, `investment_memo`, Demo-Tenant | ~12 Tage |
| DC-5 | MVP Closeout | robuster Export, Outcome-Reminder, Onboarding, TTFV, Pilot-Readiness | ~8–10 Tage |

**MVP 0.1 Gesamt:** ca. **29–31 Entwicklungstage**.

### Post-MVP-Folge

| Sprint | Fokus | Lieferungen | Aufwand |
|---|---|---|---|
| DC-3 | Strategy Expansion | `dc-strategy`, Multi-Stakeholder-Scoring, Board-Report | ~13 Tage |
| DC-4 | HR Expansion | `dc-hr-decision`, AGG-Guidance, Hiring-Entscheidungen | ~8–9 Tage |
| LOOPS-1 | Loop Foundations | Loop-Core, Outcome→Loop, Kalibrierung, Health-Verlauf | ~7–10 Tage |

Damit bleibt die Gesamtvision erhalten, aber der erste shipbare Nachweis wird radikal verkleinert.

---

## 10. Einordnung in die Gesamt-Roadmap

DecisionControl folgt jetzt der kanonischen Reihenfolge aus `roadmap.md` als **MVP-first-Wave**:

```
### Wave DC — DecisionControl MVP-first
SPRINT-DC-1  generischer Scoring-Kern auf `options_comparison`
SPRINT-DC-2  Investment-Gold-Path
SPRINT-DC-5  MVP-Closeout: Export, Outcome, Pilot-Readiness

danach:
SPRINT-DC-3  Strategy-Expansion
SPRINT-DC-4  HR-Expansion
SPRINT-LOOPS-1  Loop Foundations + Outcome→Loop + Kalibrierung
```

**Parallelität:** DecisionControl bleibt gegen aktive Overlay- und Runtime-Hotpaths zu schneiden, aber Loops sind kein Paralleltrack mehr zum MVP.

**Abhängigkeit:** `SPRINT-8.5` ist abgeschlossen; Pack-Coverage blockiert den MVP daher nicht mehr. Die eigentliche Restriktion fuer MVP-Arbeit liegt jetzt in sauberer Wiederverwendung bestehender Artefakt- und Overlay-Pfade.

**Hinweis zu Loops:** `real_outcome` wird im MVP nur manuell erfasst. Erst danach werden Outcome→Loop-Trigger und Kalibrierung aufgesetzt.

---

## 11. Machbarkeit & Risiken

### 11.1 Positivbewertung

- **Technische Basis ist produktionsreif.** Alle Wave A–G-Features sind done. Das ist keine Papierarchitektur.
- **Kritischer Delta ist klar umrissen.** Das Scoring-Modul in SPRINT-DC-1 ist der groesste Plattform-Neubau. Hinzu kommen jedoch klar abgrenzbare Folgearbeiten fuer Aggregation, Export-Orchestrierung, HR-Compliance und Outcome-Review-Anschluss.
- **HR Gold-Path reduziert UC-3-Aufwand drastisch.** `stellenausschreibung` + `derive` + `structured_extraction` sind produktiv. UC-3 ist in 1–2 Sprints lieferbar.
- **Domainpack Designer ist produktiv** (Wave C). Neue Packs können ohne Code-Deployments erstellt und iteriert werden.

### 11.2 Risiken

| Risiko | Schwere | Wahrscheinlichkeit | Gegenmaßnahme |
|---|---|---|---|
| SPRINT-8.5 dauert länger als erwartet | Mittel | Mittel | DC-1 kann vorbereitet werden (Schema-Design, UI-Prototyping) während 8.5 läuft |
| Scoring-Matrix-UI unterschätzt (DC-007) | Hoch | Mittel | Tabellarische v1 ohne Chart starten; visuelle Enhancements in DC-5 |
| Multi-Stakeholder-Aggregation komplex (DC-024/025) | Hoch | Hoch | v1 = einfacher Durchschnitt + Streuungsanzeige; Konsens-Algorithmus in Phase 2 |
| PDF-Export-Qualität (DC-018/040) | Mittel | Mittel | Template-Engine in DC-2 evaluieren (Empfehlung: Weasyprint — DSGVO-konform, Open Source) |
| Konzept driftet vom Domainpack-v2-Vertrag weg | Hoch | Mittel | DC konsequent auf `artifact_types`, `creation_blueprint`, `quality_contract`, `action_contract` und Reuse bestehender Slugs abbilden |
| Pilotkunden noch nicht identifiziert | Hoch | Hoch | Waehrend MVP 0.1: Akquise von 2–3 Investment-Pilotkunden starten |
| Domainpack-Authoring-Aufwand unterschätzt | Mittel | Niedrig | Pro Pack 2–3 Tage einplanen; Pack-Designer produktiv verfügbar |

### 11.3 Nicht-technische Voraussetzungen

| Voraussetzung | Verantwortlich | Status |
|---|---|---|
| Pricing-Modell definieren | Geschäftsleitung | offen |
| Pilotkunden identifizieren (2–3 pro Segment) | Vertrieb | offen |
| Demo-Materialien (Beispieldaten für 3 Demo-Tenants) | Produkt/Redaktion | offen |
| Vertriebskanal klären (Beratung vs. Self-Serve) | Geschäftsleitung | offen |

---

## 12. Offene Entscheidungen

| # | Frage | Optionen | Empfehlung |
|---|---|---|---|
| OE-1 | Eigener Produktname „DecisionControl" oder aiboard-Feature-Linie? | Separates Branding vs. Feature | Separates Branding für Go-to-Market; technisch ein Produkt |
| OE-2 | Scoring-Skala standardisieren? | 1–5 universal vs. segmentspezifisch | 1–5 als Standard, pack-überschreibbar |
| OE-3 | Multi-Stakeholder-Aggregation v1 | Einfacher Durchschnitt vs. gewichtetes Konsensmodell | Durchschnitt + Streuungsanzeige; kein Konsens-Zwang |
| OE-4 | PDF-Export: welche Template-Engine? | Puppeteer vs. Weasyprint vs. SaaS-PDF-API | Weasyprint (DSGVO-konform, Open Source, keine externe API) |
| OE-5 | Outcome-Tracking: in DC-5 oder Phase 2? | Shared `artifact_outcome` sofort anbinden vs. spaeter | Shared Datenmodell in DC-5 anbinden, reichere Review-UI in Phase 2 |
| OE-6 | Welches Segment zuerst pitchen? | Investment vs. HR (niedrigstes Risiko) vs. Strategie | Investment für ersten Pitch, HR als Begleit-Demo |
| OE-7 | Preispunkt | €49/User/Monat vs. €299/Workspace vs. Deal-basiert | €299/Workspace/Monat (Investment), €99/Workspace (HR/Strategie) |
| OE-8 | Wann startet DC-1? | Vollstaendig nach SPRINT-8.5 vs. in 1A/1B teilen | DC-1A parallel vorbereiten, DC-1B erst nach SPRINT-8.5 aktivieren |
| OE-9 | Zwei-Faktor-Approval für HR: technisch oder organisatorisch? | Platform-enforced vs. Prozessanweisung | Platform-enforced (konfigurierbar) für Compliance-Argumentation |

---

## 13. Decision Hub — Architektur und Konzept (SPRINT-DC-7)

### 13.1 Motivation

Die bislang implementierten Scoring-Artefakte (`options_comparison`, `make_or_buy_analysis`,
`candidate_comparison`) vergleichen mehrere Optionen *innerhalb eines einzelnen Projekts*.
Die reale Entscheidungspraxis erfordert jedoch häufig einen Vergleich über Projektgrenzen hinweg:

- Ein Investment Committee bewertet drei Deals, jeder in einem eigenen Projekt
- Eine Hiring-Entscheidung liegt zwar in einem Projekt, fließt aber in workspace-weite HR-Übersichten ein
- Eine Strategieentscheidung aggregiert Optionen aus einem Analyseprojekt

Das **Decision Hub**-Muster löst dies: Ein speziell markiertes Projekt (`graph_role="decisions_hub"`)
nimmt formale Entscheidungsartefakte auf, die Scoring-Kandidaten aus *beliebigen* Projekten
des Workspace aggregieren.

### 13.2 Grundschema: Decision Artifact + Decision Candidate Artifact

Das Kernprinzip: Der Pack definiert **zwei aufeinander bezogene Artefakttypen**:

```
Decision Candidate Artifact          Decision Artifact
(z.B. deal_scorecard)                (z.B. investment_committee_decision)
  │                                    │
  │  bewertet EINE Option              │  aggregiert N Kandidaten
  │  min_options: 1                    │  source_artifacts: [id1, id2, ...]
  │  is_decision_candidate: true       │  is_decision_artifact: true
  │  candidate_artifact_type_for: →    │  candidate_artifact_type: ←
  │                                    │
  └────────── hart gekoppelt ──────────┘
              (durch Pack-Vertrag)
```

**Workspace-Struktur:**
```
Workspace
├── Projekt A  (normales Analyseprojekt)
│     └── deal_scorecard              ← Decision Candidate
├── Projekt B  (normales Analyseprojekt)
│     └── deal_scorecard              ← Decision Candidate
├── Projekt C  (normales Analyseprojekt)
│     └── deal_scorecard              ← Decision Candidate
└── Entscheidungs-Hub  (graph_role="decisions_hub")
      └── investment_committee_decision  ← Decision Artifact
            source_artifacts: [A.scorecard, B.scorecard, C.scorecard]
```

**Zwei Aggregationsmuster, eine Mechanik:**

| Pattern | Wann | Beispiel |
|---|---|---|
| Cross-Project | Jede Option ist ein eigenes Projekt | Investment: 3 Deal-Projekte → Committee Decision im Hub |
| Single-Project | Alle Optionen im selben Projekt | HR/Strategy: N Scorecards + Decision im gleichen Projekt |

`source_artifact_ids[]` funktioniert identisch — unabhängig ob gleiche oder andere Projekte.

### 13.3 Pack-Vertrag: Zwei neue YAML-Keywords

**An Scorecard-Artefakttypen:**
```yaml
- slug: deal_scorecard
  is_decision_candidate: true
  candidate_artifact_type_for: investment_committee_decision
  scoring_contract:
    min_options: 1    # Exakt eine Option: der Deal/Kandidat selbst
    criteria: [...]   # identisch zu options_comparison
```

**An Decision-Artefakttypen:**
```yaml
- slug: investment_committee_decision
  is_decision_artifact: true
  candidate_artifact_type: deal_scorecard
  generation_contract:
    body_outline: [decision, rationale, conditions, follow_up]
```

**Konsistenzregel** (validiert durch `test_domainpack_contracts.py`):
Jeder `is_decision_artifact`-Typ muss einen `candidate_artifact_type` referenzieren,
dessen Slug im gleichen Pack `is_decision_candidate: true` trägt.

### 13.4 Scorecard-Artefakte: min_options=1

Der konzeptuelle Unterschied zu `options_comparison`:

- `options_comparison`: vergleicht N Optionen *nebeneinander* in einer Matrix (min_options: 2)
- `deal_scorecard` u.a.: bewertet *exakt eine* Option; die Option ist implizit das Artefakt
  selbst (bzw. das zugehörige Projekt); `min_options: 1`

Beide Typen verwenden dieselbe `decision_scoring.py`-Engine und dieselbe `_decision_control`-Datenstruktur.

**Scoring-Kriterien bleiben pack-identisch zu den bestehenden Vergleichsartefakten:**

| Scorecard-Typ | Pack | Kriterien | Identisch zu |
|---|---|---|---|
| `deal_scorecard` | dc-investment | team / market / product / traction / risk | `options_comparison` |
| `option_scorecard` | dc-strategy | strategicfit / cost / speed / risk / scalability | `make_or_buy_analysis` |
| `candidate_scorecard` | dc-hr-decision | fachlich / fuehrung / kultur / region / digital | `candidate_comparison` |

`options_comparison`, `make_or_buy_analysis`, `interview_scorecard` und `candidate_comparison`
bleiben unverändert für den intra-project Optionsvergleich.

### 13.5 Decision-Artefakt: Datenhaltung und Schichten

Das Decision-Artefakt hat drei inhaltliche Schichten, alle in `presentation_json`:

**Schicht 1 — Textueller Inhalt (body):**
Pack-definierte sections, z.B.:
- dc-investment: `decision / rationale / conditions / follow_up`
- dc-hr-decision: `selection / justification / dissent / next_steps`

**Schicht 2 — Kandidaten-Referenzen:**
```json
{
  "_decision_control": {
    "source_artifacts": [
      { "artifact_id": 123, "graph_id": 45, "graph_name": "FabricAI",
        "artifact_title": "FabricAI Deal Scorecard" },
      { "artifact_id": 124, "graph_id": 46, "graph_name": "Isra Vision",
        "artifact_title": "Isra Vision Deal Scorecard" }
    ]
  }
}
```
Persistierung via normalem Artifact-PATCH auf `presentation_json` — kein neues DB-Feld.
Auswahl der Kandidaten erfolgt manuell durch den Nutzer im Candidates-Tab.

**Schicht 3 — Vergleichsdaten (read-time, nie persistiert):**
Der Client ruft über `GET /workspaces/{id}/decision-candidates?decision_artifact_type=...`
die Roh-Scores aller Kandidaten ab. Vergleichsberechnungen (insbesondere What-if) finden
rein client-seitig statt.

### 13.6 Frontend: 3-Tab-Artefakt

Für `is_decision_artifact`-Typen zeigt `ArtifactDecisionSupportPanel` drei Tabs:

| Tab | Inhalt |
|---|---|
| **Decision** | Textinhalt (decision/rationale/conditions) — bestehender Content-Editor |
| **Candidates** | Workspace-weiter Picker (`DecisionCandidateSelector`); persistiert `source_artifacts[]` |
| **Analysis** | 5 Grafik-Typen + What-if-Sliders (`DecisionCompareCharts`) |

Für alle anderen Scoring-Artefakte bleibt das bisherige Layout unverändert.

**Technisches Detail — is_decision_artifact-Erkennung im Frontend:**
Das Frontend ermittelt zur Laufzeit, ob ein Artefakttyp `is_decision_artifact: true` ist.
Lösungsweg: die Domainpack-Artefakttyp-Metadaten werden entweder über die bestehende
Graph-/Pack-Response mitgeliefert oder beim Artifact-Create aus dem Pack-Vertrag
in `presentation_json` persistiert. Entscheidung in TKT-DC-064.

### 13.7 Visualisierung: 5 Chart-Typen

Alle Charts verwenden Recharts (`^2.15.0`, bereits installiert):

| # | Typ | Kernaussage | Recharts-API |
|---|---|---|---|
| 1 | Heatmap-Tabelle | Stärken/Schwächen pro Kandidat × Kriterium | CSS-Farbklassen (kein JS-Chart) |
| 2 | RadarChart | Profil-Vergleich: Stärken-Polygon je Kandidat | `RadarChart`, `Radar`, `PolarGrid` |
| 3 | Grouped BarChart | Kriterienvergleich nebeneinander | `BarChart`, `Bar` (grouped) |
| 4 | Bubble Chart | Score × Score-Gap × Stärken-Anzahl | `ScatterChart`, `Scatter`, `ZAxis` |
| 5 | Waterfall | Delta zur Nummer 1 pro Kriterium | `ComposedChart`, `Bar` (stacked/offset) |

Heatmap-Schwellen: ≤2.0 → `.dc-cell--low` (rot), 2.1–3.4 → `.dc-cell--mid` (gelb), ≥3.5 → `.dc-cell--high` (grün).

### 13.8 What-if-Gewichtungsslider

- Ein Slider pro Kriterium (0–100)
- Automatische Normierung: `effective_weight[k] = slider[k] / Σ slider`
- Live-Rekalkulation: `what_if_score = Σ(raw_score[k] × effective_weight[k])`
- Rang-Badge aktualisiert sich live; animierter Rangwechsel sichtbar
- „Reset to pack defaults" stellt Originalgewichte wieder her
- **Keine Persistierung**: reine Exploration, kein Commit in Scoring-Daten

### 13.9 graph_role: decisions_hub

```python
# backend/app/models/models.py
graph_role: Mapped[str | None] = mapped_column(String(60), nullable=True)
# Erlaubte Werte: None (normales Projekt) | "decisions_hub"
```

- Anlage: manuell durch den Nutzer (Auswahl „Decisions Hub" im Projekt-Erstellen-Dialog)
- Frontend: Hub-Projekte erhalten ein dediziertes Icon in der Projektliste
- Ein Workspace kann mehrere Hub-Projekte haben
- Der Hub erbt den Domainpack des Workspace

### 13.10 Neue API-Endpunkte (SPRINT-DC-7)

```
GET /workspaces/{id}/decision-candidates?decision_artifact_type=investment_committee_decision
  → { candidates: [{ artifact_id, graph_id, graph_name, decision_ready,
                      raw_scores: { team: 4.0, market: 3.5, ... },
                      weighted_score, top_criterion }] }

POST /graphs (bestehend, erweitert)
  Request: { workspace_id, name, domainpack_slug?, graph_role?: "decisions_hub" }

PATCH /graphs/{id} (bestehend, erweitert)
  Request: { graph_role?: "decisions_hub" | null }
```

### 13.11 Demo-Struktur (fastbreak.one, SPRINT-DC-7)

**ws_investment / dc-investment (Cross-Project-Pattern):**
```
├── FabricAI             → deal_scorecard  (team=4, market=4, product=5, traction=3, risk=3)
├── Isra Vision          → deal_scorecard  (team=3, market=3, product=3, traction=5, risk=4)
├── VoigtlandTech KG     → deal_scorecard  (team=5, market=2, product=4, traction=2, risk=5)
└── Investment Decisions ⚖  → investment_committee_decision (source: alle 3)
```

**ws_strategy / dc-strategy (Single-Project-Pattern):**
```
├── Markteintritt DACH
│     ├── option_scorecard: Direktvertrieb DE  (sf=4, c=3, sp=4, r=3, sc=4)
│     ├── option_scorecard: Partnernetz AT     (sf=3, c=4, sp=5, r=4, sc=3)
│     ├── option_scorecard: Lizenznehmer CH    (sf=2, c=5, sp=3, r=5, sc=2)
│     └── strategic_committee_decision (source: alle 3 option_scorecards)
└── Strategy Decisions ⚖
```

**ws_hr / dc-hr-decision (Single-Project-Pattern):**
```
├── VP Engineering Hiring
│     ├── job_description
│     ├── candidate_scorecard: Anna Becker   (fach=5, fü=4, ku=4, re=3, di=5)
│     ├── candidate_scorecard: Thomas Vogel  (fach=4, fü=5, ku=3, re=5, di=3)
│     ├── candidate_scorecard: Mei Lin Zhang (fach=4, fü=3, ku=5, re=3, di=5)
│     └── hiring_selection_decision (source: alle 3 candidate_scorecards)
└── HR Decisions ⚖
```

---

## 14. Confidence-Integration — Konzept (DC-10)

### 14.1 Ausgangslage und Motivation

DC-9 führt das `confidence`-Feld für LLM-generierte Score-Einträge ein (`suggest_scores`-Response und `proposed_score_update`). Das Feld ist jedoch isoliert: Es fließt weder in den `weighted_score` ein, noch wird es aggregiert, noch ist es am `decision_ready`-Gate beteiligt, noch wird es in der UI sichtbar gemacht.

Die Folge: Ein Entscheidungsartefakt kann `decision_ready = true` melden, obwohl alle zugrunde liegenden Scores LLM-generiert sind, keiner durch Evidenz belegt ist und das Band zwischen Kandidat 1 und Kandidat 2 statistisch unsicher ist. Die Entscheidungsqualität ist nicht sichtbar.

**DC-10 behebt das** durch drei aufeinander aufbauende Erweiterungsebenen:

1. **Score-Level:** Jeder Scoreeintrag kennt seine Verlässlichkeitsquelle.
2. **Kriterium-Level:** Systematisch unzuverlässige Kriterien werden geflaggt.
3. **Entscheidungs-Level:** Die Rangfolge ist stabil oder trägt ein explizites Unsicherheitsband.

### 14.2 Ebene 1 — Score-Level Confidence

**Scope:** `ScoringScoreEntry`

#### Felder

```
ScoringScoreEntry:
  confidence:        float | null   # 0.0–1.0; null = unbewertet
  confidence_source: enum           # llm | evidence_gap | human | human_override_llm
```

#### Quellen und Semantik

| `confidence_source` | Wann | Confidence-Wert |
|---|---|---|
| `llm` | LLM hat den Score gesetzt und selbst eine Schätzung geliefert | direkt aus LLM-Response übernommen |
| `evidence_gap` | Score vorhanden, aber kein `evidence_ref` referenziert | automatisch `0.5` oder LLM-Wert falls dieser <= `0.5` |
| `human` | Mensch hat Score manuell eingetragen, keine Selbsteinschätzung | `null` (nicht bewertet) |
| `human_override_llm` | Mensch hat LLM-Vorschlag durch eigenen Wert ersetzt | Confidence zurücksetzen auf `null` |

**Invariante:** Human-Scores erben niemals die Confidence eines überschriebenen LLM-Scores. Die DC-9-Invariante „Human-Scores werden nie automatisch überschrieben" gilt symmetrisch auch für Confidence-Werte.

#### Prompt-Änderung

`_assemble_scoring_fill_prompt` muss `confidence` als Pflichtfeld einfordern. Bei `confidence < 0.7` ist eine `rationale`-Erweiterung um die Unsicherheitsursache zu verlangen (z. B. „keine öffentlichen Umsatzzahlen verfügbar").

#### Evidence-Gap-Detektion

In `decision_scoring.py` beim Einpflegen eines Scores (`upsert_score_entry`). Das bestehende Score-Entry-Format verwendet `evidence_artifact_id: int | None` (kein `evidence_ref`):
```python
if not entry.get("evidence_artifact_id"):
    entry["confidence_source"] = "evidence_gap"
    entry["confidence"] = min(entry.get("confidence") or 0.5, 0.5)
elif str(entry.get("scored_by") or "").startswith("llm:"):
    entry.setdefault("confidence_source", "llm")
```

Hinweis: `normalize_scores()` in `decision_scoring.py` baut Score-Eintraege mit expliziten Feldern neu auf. `confidence` und `confidence_source` muessen dort explizit ergaenzt werden, sonst werden sie beim ersten Recalc verworfen.

### 14.3 Ebene 2 — Kriterium-Level Aggregate Confidence

**Scope:** `ScoringComputed`

#### Metrik

```
criterion_confidence(k) = mean(confidence(s) for s in scores
                               where s.criterion_key == k
                               and s.confidence is not None)
```

Kriterien ohne einen einzigen bewerteten Score erhalten `null`.

#### Neue Felder

```
ScoringComputed:
  criteria_confidence:     dict[str, float | null]   # pro criterion_key
  low_confidence_criteria: list[str]                 # < min_criterion_confidence
```

#### Konfiguration (in `ScoringContract`)

```
ScoringContract:
  min_criterion_confidence:            float = 0.6    # optional; pack-überschreibbar
  confidence_band_alpha:               float = 0.3    # Skalierung des Unsicherheitsbands (Ebene 3)
  require_min_criterion_confidence:    bool  = false  # hartes Gate statt Warning
```

#### `decision_ready`-Gate-Erweiterung

Das Gate bleibt standardmaessig weich — es erzeugt eine strukturierte **Warning**, kein hartes Blockier-Signal:
```json
"decision_ready_warnings": {
  "low_confidence_criteria": ["traction", "risk"]
}
```

Packs koennen via `require_min_criterion_confidence: true` das Gate zu einem harten Kriterium hochstufen.

### 14.4 Ebene 3 — Decision-Level Confidence und Ranking-Stabilitaet

**Scope:** `ScoringComputed` (Decision-Artefakte)

#### Unsicherheitsband pro Option

Die Normalisierung durch `criteria_weight_sum` entspricht der bestehenden `compute_scoring`-Logik und muss beibehalten werden:

```
alpha  = scoring_contract.confidence_band_alpha   # default: 0.3
conf_i = score_i.confidence if not None else 0.5  # konservative Substitution

score_high(o) = sum(score_i.value * weight_i * (1 + (1 - conf_i) * alpha)) / criteria_weight_sum
score_low(o)  = sum(score_i.value * weight_i * (1 - (1 - conf_i) * alpha)) / criteria_weight_sum
```

Bei `confidence = 1.0` gilt `score_high == score_low == weighted_score`. Bei `confidence = 0.5` entsteht ein +/-15%-Band (mit `alpha = 0.3`).

#### Ranking-Stabilitaet

Nur relevant wenn `min_options >= 2`. Bei Decision-Artefakten mit weniger als zwei bewerteten Optionen wird `confidence_gap = null` gesetzt.

```
ranking_stable  = (score_low(rank_1) > score_high(rank_2))
confidence_gap  = score_low(rank_1) - score_high(rank_2)   # negativ = Ueberlappung
```

#### Neue Felder

```
ScoringComputed.options[]:
  score_high:        float
  score_low:         float
  option_confidence: float | null   # Durchschnitt aller nicht-null Confidence-Werte der Option

ScoringComputed:
  decision_confidence: float | null   # einfacher Durchschnitt der nicht-null option_confidence-Werte
  ranking_stable:      bool
  confidence_gap:      float | null   # null wenn < 2 bewertete Optionen; negativ bei Ueberlappung Rang 1 <-> Rang 2
```

#### Semantik fuer die Entscheidungsfreigabe

| Zustand | `decision_ready` | Empfehlung |
|---|---|---|
| `ranking_stable = true`, `decision_confidence >= 0.7` | true | freigeben |
| `ranking_stable = true`, `decision_confidence < 0.7` | true + Warning | freigeben, Hinweis auf LLM-dominierte Scores |
| `ranking_stable = false`, `confidence_gap > -0.1` | true + Warning | „Kandidaten statistisch gleichauf — weitere Evidenz empfohlen" |
| `ranking_stable = false`, `confidence_gap <= -0.1` | true + Warning (stark) | „Rangfolge nicht stabil — zusaetzliche menschliche Beurteilung erforderlich" |

Ranking-Instabilitaet ist **kein hartes Gate** im MVP (DC-10). Entscheidungstraeger sollen informiert, nicht blockiert werden.

### 14.5 Datenmodell-Zusammenfassung

```
ScoringScoreEntry:
  + confidence:                          float | null
  + confidence_source:                   "llm" | "evidence_gap" | "human" | "human_override_llm" | null

ScoringContract:
  + min_criterion_confidence:            float = 0.6
  + confidence_band_alpha:               float = 0.3
  + require_min_criterion_confidence:    bool  = false

ScoringComputed:
  + criteria_confidence:                 dict[str, float | null]
  + low_confidence_criteria:             list[str]
  + decision_ready_warnings:             dict                   # z. B. {"low_confidence_criteria": [...]}
  + decision_confidence:                 float | null            # nur fuer decision_artifacts
  + ranking_stable:                      bool                   # nur fuer decision_artifacts
  + confidence_gap:                      float | null           # null wenn < 2 bewertete Optionen
  per option:
    + score_high:                        float
    + score_low:                         float
    + option_confidence:                 float | null
```

**Hinweis zu `normalize_scores`:** Die Funktion in `decision_scoring.py` baut Eintraege mit explizit aufgefuehrten Feldern neu auf. `confidence` und `confidence_source` muessen dort explizit ergaenzt werden, sonst werden sie beim Recalc stillschweigend verworfen. Dies ist Teil des Scope von TKT-DC-077.

**Hinweis zu `DomainpackV2ScoringContract`:** Das Pydantic-Modell hat `model_config = ConfigDict(extra="forbid")`. Die drei neuen Contract-Felder muessen dort als optionale Felder deklariert werden (TKT-DC-080), sonst schlaegt die Pack-Validierung fuer bestehende Packs mit den neuen Feldern fehl.

### 14.6 Prompt-Aenderungen

| Komponente | Aenderung |
|---|---|
| `_assemble_scoring_fill_prompt` | `confidence: float` als Pflichtfeld in jedem Score-Objekt; bei `confidence < 0.7` zusaetzlich `uncertainty_reason: str` verlangen |
| `_inject_scoring_matrix` | Confidence-Spalte in die Matrix aufnehmen (`[!]`-Marker fuer LLM-Scores ohne Evidence-Ref), damit Scorecard-Chat und Criteria-Extraction Evidenzluecken sehen |
| Scorecard-Chat System-Prompt | Niedrige Confidence per Kriterium explizit benennen, damit Chat-Antworten gezielt auf Nacherfassungsbedarf hinweisen koennen |

### 14.7 UI-Aenderungen

#### Score-Zellen-Ebene
- Confidence-Indikator pro Score-Zelle: Farbkodierung (gruen >= 0.8, gelb 0.6–0.8, rot < 0.6) als kleiner Punkt oder Opacity-Stufe
- Tooltip: `confidence: 0.74 (llm) — keine Evidence-Referenz`

#### Kriterium-Zeilen-Ebene
- Warning-Chip in der Kopfzelle des Kriteriums wenn `criterion_key in low_confidence_criteria`
- Text: "Low confidence — evidence missing"

#### `DecisionVerdictView`
- Ranking-Stability-Badge an Kandidatenkarten: `Stable` (gruen) | `Close call` (gelb) | `Unstable` (rot)
- Wenn `ranking_stable = false`: Inline-Erklaerung mit `confidence_gap`-Wert
- `decision_confidence` als summarischer Wert in der Verdict-Kopfzeile

#### `DecisionCompareCharts`
- Unsicherheitsflasche im Balken-Chart: `score_low … score_high` als Schraffur hinter dem Balken
- What-if-Slider-Erweiterung: optionaler Schwellenwert-Schieberegler fuer `confidence_band_alpha` (explorativer Modus)

### 14.8 Abgrenzungen

- **Confidence vs. Dispersion:** `dispersion` (aus Multi-Reviewer) misst Meinungsunterschiede zwischen Bewertern. Confidence misst Datenverlässlichkeit einer einzelnen Bewertung. Beide Metriken sind orthogonal und stehen nebeneinander.
- **Human Gateway:** Human-Scores erhalten Confidence nur per freiwilliger Selbstauskunft ueber ein optionales `self_confidence`-Feld im Accept-Dialog. Kein automatisches Ueberschreiben.
- **Scope DC-10:** Nur lesendes Confidence-Tracking und Visualisierung. Confidence-basierte Automatisierungen (z. B. „wenn Confidence < 0.5, automatisch re-suggest") sind explizit Out-of-Scope fuer DC-10.
- **DC-9-Kompatibilitaet:** Das `confidence`-Feld in `suggest_scores` (DC-9 §7.5) wird direkt uebernommen. Keine Breaking Changes. DC-10 erweitert, ersetzt nicht.

### 14.9 Sprint-Zuordnung

| Ticket | Inhalt |
|---|---|
| TKT-DC-076 | Datenmodell: Felder in `ScoringScoreEntry`, `ScoringComputed`, `ScoringContract` |
| TKT-DC-077 | Scoring-Engine: Evidence-Gap-Detektion, Criterion-Confidence-Aggregation, Uncertainty-Band, Ranking-Stability |
| TKT-DC-078 | Prompt-Integration: `confidence` als Pflichtfeld, Confidence-Spalte in Scoring-Matrix |
| TKT-DC-079 | UI: Score-Zellen-Indikator, Criterion-Warning, Stability-Badge, Confidence-Band in Charts |
| TKT-DC-080 | Domainpack Hardening: Schema fuer `min_criterion_confidence`, `confidence_band_alpha`, Demo-Seeds mit Confidence-Werten |
| TKT-DC-081 | Decision Quality Fields: `decision_statement`, `hard_constraints`, `decision_deadline`, `responsible_owner`, edges zu `action_plan` + `stakeholder_map` |

---

## 15. Decision Quality Fields — Konzept (DC-10 / TKT-DC-081)

### 15.1 Zielbild

Ein `decision_doc` ohne klar formulierte Entscheidungsfrage, ohne Rahmenbedingungen und ohne Verantwortlichkeit für die Umsetzung ist ein Dokument ohne Anker. DC-10 erweitert das `decision_doc` um vier neue Metadaten-Felder und zwei neue Beziehungskanten, die den Entscheidungsprozess strukturell vollständiger machen — unabhängig vom Confidence-Tracking.

### 15.2 Neue detail_fields in `decision_doc`

| Feld | Typ | Pflichtfeld-Label | Beschreibung |
|---|---|---|---|
| `decision_statement` | textarea | ja (Advisory) | Die konkrete Entscheidungsfrage: Was wird entschieden, mit messbarem Erfolgskriterium |
| `hard_constraints` | textarea | nein | Harte Rahmenbedingungen: Budget, Fristen, regulatorische Grenzen — unveränderliche Leitplanken |
| `decision_deadline` | date | nein | Datum, bis zu dem die Entscheidung getroffen sein muss |
| `responsible_owner` | text | nein | Person(en), die für die Implementierung der Entscheidung verantwortlich sind (post-decision) |

Bestehende Felder bleiben unverändert: `review_due`, `decision_owner`, `outcome_notes`, `lessons_learned`.

**Rationale für Advisory statt hartem Gate:** Das `decision_statement`-Feld soll beim Erstellen eines `decision_doc` sofort ausfüllbar sein, ohne den Workflow zu blockieren. Ein hartes Gate (`decision_ready = false`) würde bestehende Workflows brechen. Das Advisory-Modell (Pflichtfeld-Label im UI ohne Backend-Validierung) liefert 80 % des Nutzwerts ohne Migration.

### 15.3 Neue Beziehungskanten aus `decision_doc`

| Von | Nach | Edge-Type | Min | Max | Semantik |
|---|---|---|---|---|---|
| `decision_doc` | `action_plan` | `requires` | 0 | 1 | Post-Decision-Umsetzungsplan — wird nach Entscheidung angelegt |
| `decision_doc` | `stakeholder_map` | `informs` | 0 | 1 | Stakeholder-Karte, die die Entscheidung rahmt oder kommuniziert |

Beide Kanten sind optional (min: 0), um Rückwärtskompatibilität zu gewährleisten.

### 15.4 LLM-Guidance-Erweiterung

Die `llm_guidance` des `decision_doc` in `types.yaml` wird um drei neue Pflichtabschnitte erweitert:

- **Decision statement** — die konkrete Entscheidungsfrage mit messbarem Erfolgskriterium
- **Hard constraints** — Budget, Fristen, regulatorische Grenzen, technische Nicht-Verhandelbarkeiten
- **Responsible owner** — wer für die Umsetzung nach der Entscheidung verantwortlich ist

Der AskMe-Pfad (`ask_me_service.py` via `domainpack_loader.py::llm_guidance`) liefert diese Guidance automatisch, wenn ein User über AskMe ein `decision_doc` erstellt oder überarbeitet.

### 15.5 Abgrenzungen

- **decision_statement vs. Body-Freitext:** Das Feld ergänzt den Artefakt-Body, ersetzt ihn nicht. Der Body bleibt die primäre Inhaltsebene; das Feld ist strukturiertes Metadatum.
- **responsible_owner vs. decision_owner:** `decision_owner` = wer entscheidet. `responsible_owner` = wer umsetzt. Beide können identisch sein, müssen es aber nicht.
- **hard_constraints vs. constraints_brief:** `constraints_brief` ist ein eigener Artefakttyp. Das Feld `hard_constraints` ist eine komprimierte Zusammenfassung direkt am `decision_doc` — kein Ersatz für den vollständigen Typ.
- **action_plan-Kante:** Die Kante zeigt auf einen Post-Decision-Umsetzungsplan. Pre-Decision-Vorbereitungsaufgaben können ebenfalls in einem `action_plan` liegen — in dem Fall sind beide Kanten (vor + nach Entscheidung) zulässig.

### 15.6 Sprint-Zuordnung

| Ticket | Inhalt |
|---|---|
| TKT-DC-081 | Umsetzung aller vier detail_fields, zwei beziehungsregeln, llm_guidance-Update |
