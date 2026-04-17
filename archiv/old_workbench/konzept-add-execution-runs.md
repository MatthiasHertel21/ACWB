# Konzept-Add: Execution Runs

Stand: 15. März 2026  
Status: Zielbild / Anschlusskonzept  
Verwandte Dokumente: `docs/konzept-add-executable-artifacts.md`, `docs/konzept-add-action-contracts.md`, `docs/konzept-add-artifact-lifecycle.md`, `docs/konzept-microplanning.md`, `docs/konzept.md`

## 1. Ziel

Dieses Anschlusskonzept beschreibt, wie eine konkrete Action auf einem Executable Artifact als **Execution Run** modelliert werden soll.

Es beantwortet fünf Fragen:

1. Was ist ein Execution Run fachlich?
2. Welche Mindestbestandteile muss ein Run tragen?
3. Wie verhält sich ein Run zu Action Contract, Lifecycle, GraphPatch und Trace?
4. Wie werden Experten, Quellen, Kosten, Degradationen und Findings sichtbar gemacht?
5. Wie bleibt der Run auditierbar, ohne zu einem zweiten, losgelösten Workflow-System zu werden?

Dieses Dokument ist bewusst **konzeptionell**. Es definiert kein finales Datenbankschema und keine konkrete API.

---

## 2. Problemstellung

Wenn Executable Artifacts Actions auslösen können, reicht es nicht, nur den Artefakttyp und den Lifecycle zu beschreiben.

Es braucht zusätzlich ein Modell für die konkrete Ausführung eines einzelnen Arbeitsvorgangs.

Ohne ein solches Run-Modell entstehen typischerweise fünf Probleme:

1. Es ist unklar, welche Inputs tatsächlich verwendet wurden.
2. Experten-, Tool- oder Quellenbeteiligung bleibt intransparent.
3. Kosten, Degradationen und Sicherheitsgrenzen werden nur implizit wahrgenommen.
4. Zustandswechsel am Artefakt sind nur schwer auf konkrete Ausführungen zurückzuführen.
5. Review und Audit verlieren die Verbindung zwischen fachlicher Action und technischer Ausführung.

Der Execution Run ist deshalb die Antwort auf die Frage:

> Was genau ist bei dieser konkreten Artefaktaktion passiert?

---

## 3. Begriffsdefinition

Ein **Execution Run** ist die konkrete, nachvollziehbare Ausführung einer Action auf einem Artefakt oder für ein Artefakt.

Er beschreibt mindestens:

- welche Action ausgeführt wurde,
- auf welchem Zielartefakt oder Zielkontext,
- mit welchen Inputs,
- unter welchen Policies,
- mit welchen beteiligten Experts, Tools und Quellen,
- und mit welchem Ergebnis, welchen Findings und welchen Folgewirkungen.

Kurzform:

> Der Action Contract beschreibt, was ein Artefakt grundsätzlich darf. Der Execution Run beschreibt, was im Einzelfall tatsächlich geschehen ist.

---

## 4. Rolle im Gesamtsystem

Der Execution Run sitzt zwischen fachlicher Erlaubnis und konkreter Veränderung.

Er verbindet:

1. **Action Contract**  
   Welche Action fachlich erlaubt ist.

2. **Lifecycle**  
   Ob die Action im aktuellen Reifezustand des Artefakts zulässig ist.

3. **Knowledge Inputs**  
   Welche Wissensquellen im konkreten Lauf wirklich verwendet wurden.

4. **Execution Result**  
   Was tatsächlich geschrieben, geprüft, abgeleitet oder blockiert wurde.

5. **Trace und Audit**  
   Wie der Vorgang später nachvollzogen und überprüft werden kann.

Der Run ist damit kein alternatives Produktzentrum, sondern die **sichtbare Ausführungsinstanz einer Artifact Action**.

---

## 5. Was ein Run nicht ist

Ein Execution Run ist **nicht**:

- ein fachlich unabhängiger Workflow-Knoten,
- ein vollständiger Ersatz für `trace_events`,
- eine generische Agenten-Session ohne Artefaktbezug,
- oder ein unsichtbarer interner LLM-Call ohne Nutzerbedeutung.

Leitregel:

> Ein Run ist nur dann produktrelevant, wenn er auf eine fachlich lesbare Artifact Action zurückgeführt werden kann.

---

## 6. Mindestbestandteile eines Execution Runs

Ein minimaler Execution Run soll acht Pflichtblöcke besitzen.

### 6.1 Run Identity

Beschreibt, um welchen Lauf es sich handelt.

Pflichtbild:

- Run-Typ oder Run-Kennung
- Zielartefakt oder Zielkontext
- referenzierte Action
- Startzeitpunkt

Wichtig ist, dass der Run nicht nur technisch identifizierbar, sondern auch fachlich zuordenbar bleibt.

### 6.2 Trigger and Intent

Beschreibt, wodurch der Run ausgelöst wurde.

Typische Trigger:

- Nutzeraktion am Artefakt
- Ask-Me-Abschluss
- Refresh-Anlass
- Outcome-Zeitpunkt
- Review-Anforderung
- Derive-Aktion aus einem Quellartefakt

Dieser Block trennt:

- Warum lief der Run?
- Was sollte er fachlich erreichen?

### 6.3 Input Envelope

Beschreibt, welche Inputs im konkreten Lauf tatsächlich eingeflossen sind.

Typische Inhalte:

- Zielartefakt und relevante Nachbarartefakte
- genutzte Dateien oder Datasets
- genutzte Quellen oder Connector-Blöcke
- Ask-Me-Kontext
- Nutzeranweisung oder Delta-Hinweis
- frühere Versionen oder Vergleichsstände

Wichtig:

Der Run soll nicht nur erlaubte Inputs kennen, sondern die **tatsächlich verwendeten Inputs** sichtbar machen.

### 6.4 Execution Envelope

Beschreibt, wie der Run durchgeführt wurde.

Typische Inhalte:

- beteiligte Experts oder Expert-Rollen
- genutzte Tool-Klassen oder Connectoren
- relevante Policies oder Restriktionen
- Plan- oder Step-Bezug, falls vorhanden
- Sicherheits- oder Budgetmodus

Dieser Block ist der operative Gegenpart zum fachlichen Contract.

### 6.5 Result Envelope

Beschreibt, was der Run erzeugt oder verändert hat.

Typische Inhalte:

- Body-Änderung
- Qualitätsänderung
- Review-Resultat
- Folgeartefakte
- GraphPatch oder Relationseffekte
- Delta- oder Vergleichsergebnis
- erzeugte Fragen, Flags oder offene Punkte

### 6.6 Findings and Degradations

Beschreibt, was im Lauf problematisch, unsicher oder eingeschränkt war.

Typische Inhalte:

- blockierende Findings
- nicht-blockierende Findings
- fehlende Evidenz
- degradierte Delegation
- Tool-Blockierung
- Sicherheitsmodus aktiv
- Budgetgrenze erreicht oder nahezu erreicht

Dieser Block ist wichtig, damit „erfolgreich ausgeführt“ nicht mit „vollständig unkritisch“ verwechselt wird.

### 6.7 Lifecycle Effects

Beschreibt, welche Wirkung der Run auf das Zielartefakt oder angrenzende Artefakte hatte.

Typische Inhalte:

- neuer Arbeitsreifezustand
- neue Qualitätslage
- geänderter Freigabestatus
- Übergang in `needs_refresh`
- neue Ableitungsbeziehungen

### 6.8 Audit Envelope

Beschreibt, wie der Run später nachvollzogen werden kann.

Typische Inhalte:

- Referenzen auf Trace-/Patch-Ereignisse
- Referenzen auf Operational Model oder Plan-Step
- Kosten- und Laufzeitdaten
- Provenienzanker für Kontext und Ergebnisse
- Undo-/Review-Bezug, falls relevant

---

## 7. Der minimale Ablauf eines Runs

Konzeptionell soll jeder Run dieselbe Grundlogik durchlaufen:

1. **Action auswählen**  
   Welche fachliche Action ist gemeint?

2. **Zulässigkeit prüfen**  
   Passen Contract, Lifecycle und Human-Check-Modus?

3. **Inputs bestimmen**  
   Welche Wissensquellen werden tatsächlich verwendet?

4. **Ausführen**  
   Mit welchen Experts, Tools und Regeln läuft die Action?

5. **Ergebnis festhalten**  
   Was wurde erzeugt, verändert, geprüft oder blockiert?

6. **Lifecycle aktualisieren**  
   Welche Reife- und Statusfolgen ergeben sich?

7. **Audit verankern**  
   Wie bleibt der Lauf später nachvollziehbar?

Dieser Ablauf ist fachlich zu lesen, nicht als starre technische Step Engine.

---

## 8. Verhältnis zu Mikroplanung

Mikroplanung und Execution Run sind verwandt, aber nicht identisch.

### Mikroplanung beschreibt

- den voraussichtlichen Plan,
- die beabsichtigten Schritte,
- die erwarteten Inputs und Checks,
- die geplante Reihenfolge.

### Der Execution Run beschreibt

- den tatsächlich ausgeführten Vorgang,
- die real genutzten Inputs,
- die tatsächlichen Ergebnisse,
- die realen Findings und Degradationen.

Leitregel:

> Der Plan ist die beabsichtigte Arbeit. Der Run ist die tatsächlich vollzogene Arbeit.

Ein Run kann also:

- einem einzelnen Plan-Step entsprechen,
- mehrere Steps zusammenfassen,
- oder ohne sichtbaren Mikroplan stattfinden.

---

## 9. Verhältnis zu GraphPatch und Trace

Ein Execution Run ersetzt weder GraphPatch noch Trace-Events.

### GraphPatch

GraphPatch beschreibt die sichtbare Struktur- und Inhaltsänderung im Arbeitsraum.

### Trace

Trace beschreibt die auditierbare Ereignisspur des Systems.

### Execution Run

Der Run ist die fachlich lesbare Klammer, die erklärt,

- welche Action ausgeführt wurde,
- warum sie lief,
- welche Inputs und Akteure beteiligt waren,
- und welche sichtbaren wie unsichtbaren Effekte daraus entstanden.

Kurz:

- GraphPatch = was sich geändert hat
- Trace = welche Systemereignisse protokolliert wurden
- Run = welcher fachliche Ausführungsvorgang stattgefunden hat

---

## 10. Beteiligte Experts, Tools und Quellen

Ein Run muss transparent machen, welche Unterstützungsinstanzen wirklich beteiligt waren.

### 10.1 Experts

Sichtbar sein soll mindestens:

- welche Expert-Rollen fachlich beteiligt waren,
- ob ein Spezial-Expert oder MCP-Expert tatsächlich verwendet wurde,
- ob Delegation erfolgreich oder degradiert war.

### 10.2 Tools und Connectoren

Sichtbar sein soll mindestens:

- welche Tool-Klassen genutzt wurden,
- ob eine Tool-Nutzung blockiert wurde,
- ob der Run im eingeschränkten Modus lief.

### 10.3 Quellen

Sichtbar sein soll mindestens:

- auf welche Evidenz oder Datensicht sich das Ergebnis stützt,
- welche Quellen nur angeboten, aber nicht verwendet wurden,
- welche Quellenlage schwach oder unvollständig war.

Ziel ist nicht Volltransparenz aller internen Details, sondern eine **fachlich prüfbare Herkunft des Run-Ergebnisses**.

---

## 11. Degradationen und Unsicherheit als First-Class-Signal

Viele Systeme behandeln degradierte Läufe nur als technische Randnotiz. Für Executable Artifacts reicht das nicht.

Ein Run soll explizit ausdrücken können:

- Delegation war nicht verfügbar
- Tool-Aufruf war policy-blockiert
- Evidenz war zu schwach
- Kontext war unvollständig
- Budget- oder Sicherheitsmodus hat die Ausführung eingeschränkt
- Ergebnis ist brauchbar, aber nur eingeschränkt belastbar

Diese Informationen gehören nicht nur ins Audit, sondern in die fachliche Lesart des Runs.

Nur so kann ein Nutzer unterscheiden zwischen:

- erfolgreich und belastbar,
- erfolgreich aber eingeschränkt,
- ausgeführt aber blockiert,
- oder bewusst nicht ausgeführt.

---

## 12. Run-Ergebnisformen

Nicht jeder Run schreibt direkt am Artefakt. Das Zielmodell sollte daher mehrere Ergebnisformen zulassen.

### 12.1 Schreibender Run

Beispiel:

- Erstinhalt erzeugt
- Refresh in den Body eingearbeitet
- Folgeartefakt angelegt

### 12.2 Prüfender Run

Beispiel:

- Validierungsfindings erzeugt
- Qualitätsstatus angepasst
- Missing Requirements verdichtet

### 12.3 Vergleichender Run

Beispiel:

- Delta zwischen zwei Ständen sichtbar gemacht
- neue oder entfallene Annahmen markiert

### 12.4 Reaktivierender Run

Beispiel:

- Outcome Check ausgelöst
- Freshness-Alarm bestätigt
- Artefakt in `needs_refresh` gesetzt

Diese Unterscheidung ist wichtig, weil ein Run nicht immer Schreiben bedeuten darf.

---

## 13. Human Check und Run-Fortschritt

Ein Run muss ausdrücken können, ob er:

- voll durchgelaufen ist,
- auf Review wartet,
- vor Anwendung bestätigt werden muss,
- blockiert wurde,
- oder bewusst degradiert weitergelaufen ist.

Konzeptionell ist deshalb eine kleine Fortschrittslogik sinnvoll:

- `planned`
- `running`
- `waiting_for_human_check`
- `done`
- `blocked`
- `degraded`
- `failed`
- `skipped`

Diese Fortschrittslogik ist nicht identisch mit dem Artifact Lifecycle.

Sie beschreibt den Zustand des **Runs**, nicht den Reifezustand des **Artefakts**.

---

## 14. Kosten, Sicherheit und Governance

Execution Runs müssen fachlich sichtbar mit Governance verbunden bleiben.

Deshalb soll ein Run mindestens anschlussfähig sein an:

- Kosten- und Laufzeitinformation
- Sicherheitsereignisse
- Policy-Blockierungen
- Quality-Gate-Failures
- Undo- oder Review-Mechanik

Wichtig ist:

> Governance darf nicht nur im Hintergrund stattfinden. Der Run ist der richtige Ort, um ihre Wirkung auf die konkrete Artefaktaktion sichtbar zu machen.

---

## 15. Domänenstabilität des Run-Modells

Das Run-Modell soll generisch genug sein für sehr unterschiedliche Actions, etwa:

- Marktanalyse erzeugen
- Decision Doc validieren
- Research Dataset refreshen
- Risiko-Register gegen neue Evidenz prüfen
- Maßnahmenplan aus Entscheidung ableiten

Domänenspezifik soll primär über Action Contract, Inputs und Result Envelope entstehen, nicht über völlig unterschiedliche Run-Typwelten.

Der gemeinsame Kern bleibt:

- fachliche Action
- konkrete Inputs
- konkrete Ausführung
- konkrete Ergebnisse
- konkrete Auditspur

---

## 16. Nicht-Ziele dieses Konzepts

Dieses Dokument legt bewusst nicht fest:

- ein finales Run-Datenbankschema,
- genaue technische Event- oder Payload-Felder,
- UI-Komponenten oder History-Layouts,
- die exakte Beziehung zwischen Run und Session-Modell,
- oder die Frage, welche Run-Arten in welcher Phase zuerst umgesetzt werden.

Diese Entscheidungen gehören in spätere Anschlusskonzepte oder Umsetzungsdesign.

---

## 17. Offene Folgefragen

Die wichtigsten Anschlussfragen nach diesem Dokument sind:

1. Wie wird ein Run UX-seitig sichtbar, ohne den Arbeitsfluss zu überfrachten?
2. Wie werden Run-Ergebnisse und Run-Findings in Artefakt-Why, Review und Registry eingebunden?
3. Wie wird ein Run mit Undo, Replan und Wiederholung verbunden?
4. Wie stark soll ein Run von Session, Chat und Operational Model entkoppelt werden?
5. Welche minimalen Provenienzsignale müssen für jeden Run verpflichtend sein?

---

## 18. Kurzfazit

Der Execution Run ist das konkrete Arbeitsereignis eines Executable Artifacts.

Er macht sichtbar,

- welche Action wirklich lief,
- worauf sie sich stützte,
- wer oder was beteiligt war,
- was sie verändert hat,
- und unter welchen Einschränkungen oder Sicherungen sie stattfand.

Die Leitidee lautet:

> Ein Executable Artifact wird erst dann wirklich belastbar, wenn seine wichtigen Actions nicht nur erlaubt, sondern auch als konkrete Runs nachvollziehbar sind.