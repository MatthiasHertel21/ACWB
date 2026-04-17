# Konzept-Add: Human Checkpoints

Stand: 15. März 2026  
Status: Zielbild / Anschlusskonzept  
Verwandte Dokumente: `docs/konzept-add-action-contracts.md`, `docs/konzept-add-artifact-lifecycle.md`, `docs/konzept-add-execution-runs.md`, `docs/konzept-ux.md`, `docs/konzept.md`, `docs/usecases.md`

## 1. Ziel

Dieses Anschlusskonzept beschreibt die **Human Checkpoints** für Executable Artifacts in AIBoard.

Es beantwortet fünf Fragen:

1. Wann darf das System eigenständig helfen, und wann muss der Mensch normativ entscheiden?
2. Welche Arten von Human Checkpoints braucht das Produkt?
3. Wie verhalten sich Checkpoints zu Action Contract, Lifecycle und Execution Run?
4. Welche Entscheidungen sind reine Arbeitsbestätigung und welche sind fachliche oder organisatorische Freigaben?
5. Wie bleibt Human-in-the-loop produktiv, statt zum reinen Bremsmechanismus zu werden?

Dieses Dokument bleibt bewusst auf **Konzeptniveau**. Es definiert keine finale UI und kein finales Rechteschema.

---

## 2. Problemstellung

Executable Artifacts dürfen nicht in zwei problematische Extreme kippen:

1. **Zu wenig menschliche Kontrolle**  
   Das System schreibt, leitet ab, publiziert oder überschreibt zu viel ohne bewusste Entscheidung.

2. **Zu viel manuelle Reibung**  
   Jede kleine Aktion braucht Bestätigung, obwohl sie nur vorbereitend, vergleichend oder nicht-destruktiv ist.

Human Checkpoints sind deshalb kein pauschales „immer bestätigen“, sondern eine gezielte Antwort auf die Frage:

> An welchem Punkt endet Assistenz, und an welchem Punkt beginnt normative Entscheidung?

---

## 3. Leitprinzip

Der Mensch soll nicht jeden Systemschritt bestätigen müssen.  
Der Mensch soll aber immer dort entscheiden können oder müssen, wo eine Action:

- einen freigegebenen Stand normativ verändert,
- publizierende oder organisationale Wirkung entfaltet,
- Evidenz- oder Qualitätsprobleme bewusst übergeht,
- neue verbindliche Folgeobjekte erzeugt,
- oder in Konflikt mit Governance, Policy oder Review-Lage gerät.

Kurzform:

> Human Checkpoints sichern normative Übergänge, nicht jede Hilfsaktion.

---

## 4. Was ein Human Checkpoint ist

Ein **Human Checkpoint** ist ein definierter Entscheidungspunkt, an dem ein Mensch:

- eine vorgeschlagene Action bestätigt,
- ein Ergebnis bewertet,
- eine Freigabe erteilt oder verweigert,
- einen Konflikt bewusst akzeptiert,
- oder eine automatische Fortsetzung stoppt, umlenkt oder einschränkt.

Ein Checkpoint ist damit nicht nur eine UI-Interaktion, sondern eine **normative Schwelle** im Arbeitsmodell.

---

## 5. Was kein Human Checkpoint ist

Kein echter Human Checkpoint sind:

- rein informative Hinweise,
- nicht-destruktive Vorschauen,
- automatische Kontextsammlung ohne Folgewirkung,
- bloße Statusanzeige,
- oder technische Sicherheitsstopps ohne menschliche Wahlmöglichkeit.

Leitregel:

> Ein Human Checkpoint liegt nur dann vor, wenn der Mensch tatsächlich eine relevante fachliche oder organisatorische Entscheidung trifft.

---

## 6. Die vier Grundtypen von Human Checkpoints

Für AIBoard werden vier Grundtypen vorgeschlagen.

### 6.1 Confirm

Der Mensch bestätigt die Anwendung eines konkreten Vorschlags.

Typische Fälle:

- vorgeschlagene Inhaltsänderung anwenden
- abgeleitetes Folgeartefakt tatsächlich anlegen
- Split-/Merge-Vorschlag übernehmen
- Refresh auf freigegebenem Inhalt bewusst einspielen

Charakter:

- konkret
- arbeitsnah
- meist objektbezogen

### 6.2 Review

Der Mensch prüft ein Ergebnis, ohne dass sofort eine endgültige Freigabe erfolgen muss.

Typische Fälle:

- Review-Findings sichten
- Validierungsprobleme prüfen
- Delta oder Vergleich interpretieren
- Expert-Ergebnis einordnen

Charakter:

- prüfend
- vorbereitend
- nicht zwingend final entscheidend

### 6.3 Approve

Der Mensch erklärt einen Artefaktstand oder ein Resultat explizit als freigegeben.

Typische Fälle:

- Artefakt als `approved` freigeben
- Dataset als voll gewichtbar freigeben
- Ergebnis für nachgelagerte Schritte öffnen

Charakter:

- normativ
- gate-relevant
- organisationsseitig bedeutsam

### 6.4 Override

Der Mensch entscheidet bewusst gegen ein Problem-, Warn- oder Governance-Signal.

Typische Fälle:

- kritische Findings bewusst akzeptieren
- eingeschränkten Run trotzdem anwenden
- Quality-Gate-Verstoß temporär übergehen
- bereits freigegebenen Stand bewusst überschreiben

Charakter:

- risikobehaftet
- auditpflichtig
- begründungsnah

---

## 7. Verhältnis zu Human Check Mode im Action Contract

Der Action Contract legt bereits fest, welche Checkpoint-Intensität eine Action grundsätzlich braucht.

Die dort eingeführten Modi bleiben der richtige Minimalrahmen:

- `inform_only`
- `review_optional`
- `confirm_before_apply`
- `approve_before_publish`

Das Human-Checkpoint-Konzept ergänzt diese Modi um ihre fachliche Bedeutung.

### 7.1 `inform_only`

Kein echter Checkpoint.  
Das System darf den Nutzer informieren, ohne eine normative Entscheidung einzufordern.

### 7.2 `review_optional`

Das System liefert ein prüfbares Ergebnis.  
Der Mensch kann eingreifen, muss es aber nicht vor jeder nicht-kritischen Nutzung tun.

### 7.3 `confirm_before_apply`

Ein echter Confirm-Checkpoint.  
Die Wirkung tritt erst nach expliziter Bestätigung ein.

### 7.4 `approve_before_publish`

Ein echter Approve-Checkpoint.  
Ohne Freigabe darf das Ergebnis nicht als verbindlicher oder nachgelagert nutzbarer Stand gelten.

---

## 8. Verhältnis zum Artifact Lifecycle

Human Checkpoints stehen nicht losgelöst neben dem Lifecycle, sondern markieren kritische Übergänge.

### Typische Checkpoint-relevante Übergänge

- `generated` → `under_review`
- `under_review` → `validated`
- `validated` → `approved`
- `approved` → bewusst überschriebener neuer Arbeitsstand
- `archived` → reaktiviert für produktive Weiterarbeit
- `outdated` → `refresh` anwenden auf freigegebenen Stand

Nicht jeder Zustandswechsel braucht denselben Checkpoint-Typ.  
Gerade deshalb ist die Trennung zwischen Confirm, Review, Approve und Override wichtig.

---

## 9. Verhältnis zum Execution Run

Der Run beschreibt die konkrete Ausführung.  
Der Human Checkpoint beschreibt, an welcher Stelle ein Mensch diesen Lauf bestätigt, freigibt, stoppt oder übersteuert.

Ein Run sollte daher ausdrücken können:

- ob ein Checkpoint erforderlich war,
- welcher Typ von Checkpoint verlangt wurde,
- ob er erfüllt, verweigert oder umgangen wurde,
- und welche Wirkung diese Entscheidung auf Ergebnis und Lifecycle hatte.

Leitregel:

> Kein normativ relevanter Run ohne sichtbare Human-Checkpoint-Semantik.

---

## 10. Welche Entscheidungen zwingend menschlich bleiben sollen

Die folgenden Fälle sollten konzeptionell nicht still automatisiert werden.

### 10.1 Freigabe eines Artefaktstands

Der Übergang zu `approved` ist immer ein echter Human Checkpoint.

### 10.2 Überschreiben eines bereits freigegebenen Stands

Freigegebener Inhalt darf nicht still transformiert werden.  
Entweder erfolgt Bestätigung, oder die Veränderung führt in einen neuen unapproved Arbeitsstand.

### 10.3 Ableitungen mit organisatorischer oder externer Wirkung

Wenn Folgeartefakte verbindliche Planung, Entscheidung oder Kommunikation vorbereiten, braucht die Ableitung mindestens einen Confirm- oder Approve-Punkt.

### 10.4 Akzeptieren kritischer Findings

Wenn Validierung oder Review ein relevantes Problem markieren, darf dessen Ignorieren nicht unsichtbar geschehen.

### 10.5 Reaktivierung archivierter oder abgeschlossener Artefakte

Solche Reaktivierungen verändern den Arbeitsraum bewusst und sollen daher nicht als stiller Nebeneffekt auftreten.

---

## 11. Welche Entscheidungen nicht ständig menschlich gebremst werden sollen

Damit das System produktiv bleibt, sollten folgende Fälle typischerweise keinen harten Vorab-Checkpoint benötigen:

- nicht-destruktive Analyse oder Validierung
- Compare- und Delta-Läufe
- Generierung eines ersten Entwurfs in `draft`-nahen Zuständen
- Sichtbarmachen von Findings oder offenen Fragen
- Vorbereitende Kontextsammlung ohne direkte Inhaltsanwendung

Leitregel:

> Erkenntnisgewinn darf günstig sein. Verbindliche Wirkung darf nicht billig werden.

---

## 12. Human Checkpoints und bestehende Approve-Semantik

Das Modell muss an die bestehende AIBoard-Semantik anschließen.

Bereits heute gilt konzeptionell:

- `confirmed` bedeutet persistiert / real
- `approved` bedeutet menschlich freigegeben

Diese Trennung bleibt zwingend.

Der Human Checkpoint darf deshalb nie mit bloßer Persistenz verwechselt werden.

Wichtig:

> Blau ist nicht gleich freigegeben. Persistiert ist nicht gleich normativ akzeptiert.

---

## 13. Preview-first als bevorzugtes Muster

Für viele mächtige Actions ist weder stilles Auto-Apply noch sofortige Freigabe sinnvoll.  
Das bevorzugte Muster soll daher häufig lauten:

1. Vorschlag erzeugen
2. Preview sichtbar machen
3. Confirm oder Review anbieten
4. erst danach anwenden oder freigeben

Das gilt besonders für:

- Merge
- Split
- stärkere Refreshes
- Derive-Actions mit Folgeartefakten
- strukturverändernde Optimierungen

Dieses Muster hält Human-in-the-loop produktiv, statt nur restriktiv zu wirken.

---

## 14. Override als besonders sensibler Checkpoint

Override ist konzeptionell der teuerste Human Checkpoint.

Er sollte mindestens voraussetzen:

- sichtbares Problem oder Warnsignal
- bewusste Entscheidung gegen das Signal
- nachvollziehbare Begründung oder Einordnung
- klare Auditierbarkeit im Run-/Trace-Kontext

Typische Override-Fälle sind:

- trotz schwacher Evidenz fortfahren
- trotz Quality-Gate-Problem freigeben
- trotz Konfliktlage oder Policy-Hinweis anwenden

Override ist keine normale Komfortfunktion, sondern ein bewusstes Governance-Instrument.

---

## 15. Mehrstufige Checkpoints

Nicht jede wichtige Action endet in genau einem Bestätigungspunkt.  
Sinnvoll ist oft eine zweistufige Logik:

1. **Confirm** für die konkrete Anwendung
2. **Approve** für den freizugebenden Ergebnisstand

Beispiel:

- Ein Refresh wird bewusst angewendet
- das Ergebnis ist danach aber noch nicht automatisch freigegeben

Damit wird saubere Bearbeitung von normativer Freigabe getrennt.

---

## 16. Human Checkpoints und Wissensqualität

Human Checkpoints sind nicht nur Governance-Punkte, sondern auch Qualitätsinstrumente.

Sie sind besonders wichtig, wenn:

- Evidenz lückenhaft ist
- Quellen widersprüchlich sind
- Expert-Delegation degradiert war
- der Run nur eingeschränkt belastbar ist
- unterschiedliche Artefakte oder Regeln in Konflikt stehen

Gerade in solchen Fällen ist der Mensch nicht nur „Freigabeklicker“, sondern Konfliktentscheider.

---

## 17. Domänenstabilität

Das Modell soll für unterschiedliche Domänen gleich lesbar bleiben.

Es muss sowohl funktionieren für:

- Marktanalyse
- Decision Doc
- Research Dataset
- Risiko-Register
- Maßnahmenplan
- Policy-nahe Artefakte

Die Domäne bestimmt:

- welche Actions häufig checkpointsensitiv sind,
- wie streng Approve- oder Override-Fälle bewertet werden,
- und welche Resultate überhaupt freigaberelevant sind.

Der Grundtyp des Checkpoints bleibt jedoch domänenübergreifend stabil.

---

## 18. Nicht-Ziele dieses Konzepts

Dieses Dokument legt bewusst nicht fest:

- konkrete Modal- oder Dialogdesigns,
- ein finales Rechte- und Rollenmodell,
- exakte Textbausteine für Bestätigungen,
- technische Persistenz der Checkpoint-Entscheidung,
- oder die genaue Kopplung an einzelne UI-Komponenten.

Diese Fragen gehören in UX- und Umsetzungsdesign.

---

## 19. Offene Folgefragen

Die wichtigsten Anschlussfragen nach diesem Dokument sind:

1. Wie werden Checkpoints UX-seitig kompakt, klar und nicht lästig?
2. Wie werden Checkpoint-Entscheidungen in Registry, Trace, Why und Review sichtbar?
3. Welche Rollen dürfen welche Approve- oder Override-Entscheidungen treffen?
4. Wie wird Bulk-Approve oder Bulk-Confirm sicher begrenzt?
5. Wann führt eine Veränderung am approved Artefakt in einen neuen Stand statt in eine direkte Überschreibung?

---

## 20. Kurzfazit

Human Checkpoints sind die normative Sicherungslinie der Executable-Artifact-Logik.

Sie sorgen dafür, dass AIBoard nicht zwischen blindem Auto-Run und überbürokratischer Bestätigungspflicht schwankt, sondern genau dort menschliche Entscheidung einfordert, wo Arbeit verbindlich, wirksam oder risikobehaftet wird.

Die Leitidee lautet:

> Der Mensch soll nicht jeden Schritt bestätigen müssen. Aber jeder normativ relevante Schritt muss sauber auf einen menschlichen Entscheidungspunkt zurückführbar sein.