# Konzept-Add: Artifact Lifecycle

Stand: 15. März 2026  
Status: Zielbild / Anschlusskonzept  
Verwandte Dokumente: `docs/konzept-add-executable-artifacts.md`, `docs/konzept-add-action-contracts.md`, `docs/konzept-domainpacks.md`, `docs/konzept.md`

## 1. Ziel

Dieses Anschlusskonzept beschreibt ein gemeinsames **Lifecycle-Modell für Executable Artifacts** in AIBoard.

Es beantwortet fünf Fragen:

1. Welche fachlichen Zustände durchläuft ein Executable Artifact?
2. Wie werden Actions durch diese Zustände freigeschaltet, eingeschränkt oder blockiert?
3. Wie werden Arbeitsfortschritt, Qualitätslage und Freigabe getrennt, ohne das Modell zu zerreißen?
4. Welche Zustände sind generisch genug für mehrere Domänen?
5. Welche Zustandswechsel brauchen zwingend einen Human Check?

Dieses Dokument bleibt auf **Konzeptniveau**. Es beschreibt kein finales Persistenzmodell und keine technische State Machine.

---

## 2. Problemstellung

Sobald Artefakte ausführbar werden, reicht ein einzelner unscharfer Status nicht mehr aus.

Ohne sauberes Lifecycle-Modell entstehen typischerweise vier Probleme:

1. Ein Artefakt ist „fertig“, obwohl nur Inhalt erzeugt, aber noch nichts geprüft wurde.
2. Eine Action läuft, obwohl der nötige Kontext oder die nötige Evidenz fehlt.
3. Review, Qualität und Freigabe werden miteinander verwechselt.
4. Refresh- und Outcome-Fälle wirken wie Sonderfälle statt wie normale Zustände eines lebenden Artefakts.

Das Lifecycle-Modell ist deshalb nicht Dekoration, sondern die fachliche Antwort auf die Frage:

> In welchem Reifezustand befindet sich dieses Artefakt, und welche Arbeit ist jetzt sinnvoll oder zulässig?

---

## 3. Leitprinzip

Ein Executable Artifact braucht **kein** einziges Megastatus-Feld, das alles gleichzeitig ausdrückt.

Stattdessen soll das Zielmodell drei fachliche Dimensionen unterscheiden:

1. **Arbeitsreife**  
   Wie weit ist das Artefakt inhaltlich und kontextuell bearbeitbar?

2. **Qualitätsreife**  
   Wie belastbar ist das Artefakt fachlich und evidenzseitig?

3. **Freigabereife**  
   Welchen Governance- oder Veröffentlichungsstatus hat das Artefakt?

Diese Trennung ist zentral.

Ein Artefakt kann zum Beispiel:

- inhaltlich weit entwickelt,
- qualitativ aber noch lückenhaft,
- und organisatorisch noch nicht freigegeben sein.

Genau diese Kombinatorik muss das Modell ausdrücken können.

---

## 4. Der gemeinsame Lifecycle-Kern

Für Executable Artifacts wird ein gemeinsamer Kern fachlicher Arbeitszustände vorgeschlagen.

### 4.1 Draft

Das Artefakt existiert, ist aber noch nicht arbeitsfähig genug für belastbare Ausführung.

Typische Lage:

- kaum Inhalt
- wenig Kontext
- offene Grundfragen
- Ask-Me oder Guided Creation noch nicht ausreichend weit

Typische erlaubte Actions:

- `generate`
- `ask_for_missing_context`
- einfache Struktur- oder Kontextanreicherung

Typische gesperrte Actions:

- tiefes `derive`
- formale `approve`-nahe Übergänge

### 4.2 Context Ready

Das Artefakt hat genug Ausgangskontext, damit belastbare Arbeit auf ihm möglich wird.

Typische Lage:

- wesentliche Grundparameter vorhanden
- relevante Nachbarartefakte oder Quellen angeschlossen
- Kernfragen grob beantwortet

Typische erlaubte Actions:

- `generate`
- `refresh`
- erste `validate`
- begrenztes `derive`

### 4.3 Generated

Es existiert ein belastbarer erster inhaltlicher Arbeitsstand.

Typische Lage:

- sinnvoller Body oder strukturierter Erstinhalt vorhanden
- Artefakt ist les- und bearbeitbar
- erste Folgeschritte werden fachlich anschlussfähig

Typische erlaubte Actions:

- `refresh`
- `validate`
- `compare`
- `review`
- kontrolliertes `derive`

### 4.4 Under Review

Das Artefakt befindet sich in einer bewussten Prüf- oder Rückmeldeschleife.

Typische Lage:

- Review läuft oder ist angefordert
- offene Findings oder Konflikte sind relevant
- direkte Freigabe ist noch nicht sachgerecht

Typische erlaubte Actions:

- `review`
- `validate`
- `compare`
- `apply_review_changes`

Typische Einschränkung:

- Folgeschreibende Aktionen nur mit Bedacht, damit Review nicht still überschrieben wird.

### 4.5 Validated

Das Artefakt ist fachlich ausreichend geprüft und zeigt keinen offenen kritischen Widerspruch gegen seine Qualitäts- und Evidenzregeln.

Typische Lage:

- zentrale Pflichtinhalte adressiert
- Findings bearbeitet oder bewusst akzeptiert
- Qualität ist belastbar genug für weiterführende Arbeit

Typische erlaubte Actions:

- `derive`
- `approve`-nahe Übergänge
- `refresh`
- `outcome_check`

### 4.6 Approved

Das Artefakt ist organisatorisch oder fachlich freigegeben.

Typische Lage:

- menschlicher Freigabepunkt wurde erreicht
- Artefakt gilt als referenzierbarer Arbeitsstand
- andere Artefakte dürfen sich stabiler darauf beziehen

Typische erlaubte Actions:

- `derive`
- `compare`
- `outcome_check`
- kontrolliertes `refresh`

Wichtig:

`approved` bedeutet nicht „für immer fertig“, sondern nur „der aktuelle Stand ist freigegeben“.

### 4.7 Outdated / Needs Refresh

Das Artefakt ist fachlich noch relevant, aber nicht mehr aktuell genug.

Typische Auslöser:

- neue Evidenz
- abgelaufene Freshness
- geänderte Nachbarartefakte
- veränderte Rahmenbedingungen
- Outcome-Widerspruch

Typische erlaubte Actions:

- `refresh`
- `compare`
- `validate`

### 4.8 Derived

Das Artefakt ist bewusst als abgeleiteter Arbeitsstand aus einem oder mehreren Ursprungsartefakten entstanden.

Wichtig:

`derived` ist kein Ersatz für `generated` oder `approved`, sondern eine Herkunftsmarkierung im Lifecycle-Kontext.

Es beschreibt:

- Das Artefakt entstand nicht primär aus leerem Raum,
- sondern aus einem fachlich nachvollziehbaren Ableitungspfad.

### 4.9 Archived

Das Artefakt bleibt historisch relevant, ist aber kein aktiver Arbeitsgegenstand mehr.

Typische Lage:

- durch Nachfolger ersetzt
- fachlich abgeschlossen
- nur noch referenz- oder auditrelevant

Typische Einschränkung:

- keine normalen Schreib- oder Ableitungsaktionen mehr ohne explizite Reaktivierung.

---

## 5. Drei Reifeachsen statt Einheitsstatus

Damit das Modell fachlich sauber bleibt, sollen Lifecycle-Entscheidungen nicht alles in einen einzigen Begriff pressen.

### 5.1 Arbeitsreife

Beschreibt, ob auf dem Artefakt sinnvoll weitergearbeitet werden kann.

Typische Lesart:

- `draft`
- `context_ready`
- `generated`
- `outdated`
- `archived`

### 5.2 Qualitätsreife

Beschreibt, wie belastbar der Inhalt fachlich und evidenzseitig ist.

Typische Lesart:

- `unknown`
- `partial`
- `min_viable`
- `meets`

Diese Achse ist anschlussfähig an bestehende `quality_status`-Logik.

### 5.3 Freigabereife

Beschreibt, ob und wie der aktuelle Stand menschlich oder organisatorisch bestätigt wurde.

Typische Lesart:

- `unapproved`
- `in_review`
- `approved`
- `rejected`

Diese Achse ist anschlussfähig an bestehende `approval_status`-Logik.

---

## 6. Warum diese Trennung wichtig ist

Die drei Achsen lösen typische Produktverwechslungen sauber auf.

Beispiele:

1. Ein Artefakt kann `generated` sein, aber `quality_status = partial` und `approval_status = unapproved`.
2. Ein Artefakt kann `approved` sein, aber durch neue Evidenz `needs_refresh` werden.
3. Ein Artefakt kann in `under_review` sein, obwohl sein Inhalt bereits relativ vollständig ist.
4. Ein abgeleitetes Artefakt kann `derived` und zugleich `draft` oder `generated` sein.

Damit bleibt das System präzise statt widersprüchlich.

---

## 7. Action Gating durch Lifecycle

Der Lifecycle ist vor allem dafür da, Actions fachlich zu steuern.

### 7.1 Grundregel

Jede Action braucht drei Prüfungen:

1. Ist sie im Contract dieses Artefakttyps grundsätzlich erlaubt?
2. Ist sie im aktuellen Lifecycle-Zustand sinnvoll oder zulässig?
3. Ist der nötige Human-Check-Modus erfüllt?

Erst wenn alle drei Ebenen passen, wird eine Action wirklich ausführbar.

### 7.2 Typische Freigabelogik

`generate`

- vor allem in `draft` und `context_ready`
- eingeschränkt in `approved`, dort eher als bewusste Neugenerierung oder Ableitung

`refresh`

- ab `generated` sinnvoll
- besonders relevant in `outdated` oder `needs_refresh`

`validate`

- ab `context_ready` möglich
- besonders wichtig in `generated`, `under_review` und `outdated`

`derive`

- bevorzugt ab `validated` oder `approved`
- aus `draft` nur in eng definierten Sonderfällen

`compare`

- sinnvoll ab vorhandenem belastbarem Inhalt
- typischerweise ab `generated`

`review`

- sinnvoll ab `generated`
- zentral in `under_review`

`outcome_check`

- vor allem sinnvoll ab `approved`
- oder bei bewusst freigegebenen Zwischenständen mit realweltlicher Folgewirkung

---

## 8. Human Checkpoints im Lifecycle

Nicht jeder Zustandswechsel ist gleich kritisch. Einige Übergänge brauchen ausdrücklich menschliche Entscheidung.

### Zwingend menschlich abzusichern

- Übergang in `approved`
- publizierende oder wirksame Ableitungen mit Außenwirkung
- Überschreiben eines bereits freigegebenen Standes
- Akzeptieren kritischer Findings trotz Validierungsproblemen
- Reaktivierung archivierter Artefakte für produktive Weiterarbeit

### Nicht zwingend immer menschlich vorab abzusichern

- Wechsel von `draft` zu `context_ready`
- Erzeugen eines ersten AI-Arbeitsstands
- nicht-destruktive Validierung
- nicht-destruktive Vergleichs- oder Delta-Läufe

Leitregel:

> Je stärker eine Action den normativen oder freigegebenen Charakter eines Artefakts verändert, desto höher der Human-Check-Bedarf.

---

## 9. Refresh und Outcome als normale Lifecycle-Fälle

Ein zentrales Ziel des Modells ist, dass Refresh und Outcome nicht als Sonderfunktionen am Rand behandelt werden.

### Refresh

Refresh ist keine Ausnahme, sondern normaler Bestandteil eines lebenden Artefakts.

Typische Trigger:

- Freshness abgelaufen
- neue Quellen liegen vor
- Input-Artefakt hat sich geändert
- Nutzer verlangt Aktualisierung

### Outcome Check

Outcome Check ist der Schritt, in dem ein Artefakt gegen spätere Realität gespiegelt wird.

Typische Trigger:

- Zeitablauf
- Entscheidung wurde umgesetzt
- Experiment ist abgeschlossen
- neue Wirkungssignale liegen vor

Typische Folgen:

- Artefakt bleibt stabil
- Artefakt wechselt in `needs_refresh`
- Annahmen werden bestätigt oder widerlegt
- neue Folgeartefakte werden angestoßen

---

## 10. Verhältnis zu bestehenden Statusfeldern

Das Zielmodell muss anschlussfähig an bestehende Produktlogik bleiben.

Deshalb ist die konzeptionelle Zuordnung ungefähr so zu lesen:

- Arbeitsreife: neues Executable-Artifact-Lifecycle-Modell
- Qualitätsreife: anschlussfähig an `quality_status`
- Freigabereife: anschlussfähig an `approval_status`

Wichtig ist dabei:

> Das neue Lifecycle-Modell ersetzt nicht pauschal bestehende Statuslogik, sondern ordnet sie fachlich neu ein.

Gerade dadurch bleibt der Ausbau evolutiv statt destruktiv.

---

## 11. Domänenstabilität

Das Lifecycle-Modell soll absichtlich generisch bleiben.

Es muss für sehr unterschiedliche Typen funktionieren, etwa:

- Marktanalyse
- Decision Doc
- Research Dataset
- Risiko-Register
- Maßnahmenplan
- Angebotskonzept

Domänenspezifische Unterschiede sollen daher primär über den Action Contract und das Domainpack kommen, nicht über völlig verschiedene Lifecycle-Welten pro Typ.

Die gemeinsame Frage bleibt immer gleich:

- Ist das Artefakt arbeitsfähig?
- Ist es qualitätsseitig belastbar?
- Ist es freigabeseitig legitimiert?

---

## 12. Nicht-Ziele dieses Konzepts

Dieses Dokument legt bewusst nicht fest:

- ein finales technisches Zustandsdiagramm,
- alle erlaubten Einzeltransitionen,
- UI-Badges oder Darstellungsregeln,
- genaue Automationsregeln pro Action,
- oder die konkrete Persistenz auf Feldniveau.

Diese Punkte gehören in spätere Anschlusskonzepte oder in Umsetzungsdesign.

---

## 13. Offene Folgefragen

Die wichtigsten Anschlussfragen nach diesem Dokument sind:

1. Wie sieht ein Execution-Run-Modell aus, das Zustandswechsel sauber auditierbar macht?
2. Wie werden Freshness, Outcome und Dependency-Änderungen als Trigger formalisiert?
3. Wie wird Reaktivierung bereits freigegebener Artefakte UX-seitig sicher geführt?
4. Wie werden Derive-Actions gegen Artefaktinflation und Ableitungsschleifen abgesichert?
5. Welche minimalen Lifecycle-Signale sollen im UI sichtbar sein, ohne den Nutzer zu überladen?

---

## 14. Kurzfazit

Ein Executable Artifact braucht einen Lifecycle, weil „fertig“ für lebende Wissensobjekte zu grob ist.

Der zentrale konzeptionelle Schnitt lautet:

> Arbeitsreife, Qualitätsreife und Freigabereife müssen unterscheidbar bleiben, damit Actions fachlich korrekt freigeschaltet werden können.

Damit wird das Artefakt nicht nur bearbeitbar, sondern kontrolliert weiterentwickelbar, überprüfbar und reaktivierbar.