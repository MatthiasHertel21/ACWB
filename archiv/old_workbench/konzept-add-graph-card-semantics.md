# Konzept-Add: Graph Card Semantics

Stand: 8. April 2026
Status: Zielbild / Anschlusskonzept
Verwandte Dokumente: `docs/konzept-decision-control.md`, `docs/konzept-add-ux-v2.md`, `docs/konzept-graph-ux.md`, `docs/sprints/SPRINT-DC-7.md`, `docs/sprints/SPRINT-DC-10.md`

## 1. Ziel

Dieses Anschlusskonzept definiert, wie Graph-Karten in AIBoard kuenftig **domainpack-gesteuert** und zugleich **semantisch stabil** dargestellt werden.

Ziel ist nicht, beliebige Farben oder freie CSS-Regeln in YAML zu hinterlegen. Ziel ist ein klar begrenzter Vertrag, mit dem Artefakttypen ihre Graph-Darstellung ueber drei Achsen steuern koennen:

1. **Kartenvariante pro Artefakttyp**
2. **Semantische Badges aus reservierten Feldwerten**
3. **Gezielte Hervorhebung zentraler Meta-Felder auf der Karte**

Das Konzept ist bewusst auf DecisionControl ausgerichtet, bleibt aber generisch genug fuer spaetere Packs ausserhalb von DC.

## 2. Problemstellung

Die Graph-Node-Darstellung nutzt heute vor allem generische Runtime-Signale wie `lifecycle_status`, `quality_status`, `missing_requirements`, `approval_status` und einen gekuerzten Body-Preview.

Das ist funktional, aber fachlich zu flach.

Typische DecisionControl-Artefakte tragen bereits strukturierte Felder, die fuer die Orientierung im Graph deutlich aussagekraeftiger waeren als der erste Satz des Bodys:

1. `decision_statement`
2. `decision_deadline`
3. `responsible_owner`
4. `decision_confidence`
5. `ranking_stable`
6. spaeter auch `decision_outcome`

Ohne domainpack-gesteuerten Kartenvertrag bleibt die Workbench-Darstellung fuer eine `investment_committee_decision` fast identisch zu einem beliebigen Standarddokument, obwohl beide unterschiedliche Navigationsbeduerfnisse erzeugen.

## 3. Leitprinzipien

### 3.1 Semantik vor Styling

Domainpacks duerfen keine freien Stilattribute wie Hex-Farben, Pixelwerte oder CSS-Klassennamen in die Workbench injizieren.

Stattdessen definiert das System einen kleinen, stabilen Satz semantischer Tokens:

- `neutral`
- `info`
- `success`
- `warning`
- `danger`

Die Frontend-Komponenten entscheiden selbst, wie diese Tokens visuell erscheinen.

### 3.2 Reservierte Quellen statt freier JSON-Pfade

Ein Pack darf seine Kartenlogik nicht ueber freie JSONPath-Ausdruecke formulieren.

Erlaubt sind nur drei klar definierte Quellenfamilien:

1. **Runtime-Felder** aus dem Graph-Payload
2. **Detail-/Meta-Felder** aus `presentation_json.meta`
3. **Computed-Decision-Felder** aus `_decision_control.computed`

Dadurch bleibt das Verhalten testbar, migrierbar und editorfaehig.

### 3.3 Fallback first

Wenn ein konfiguriertes Feld fehlt oder leer ist, bleibt die Karte funktionsfaehig und faellt auf das bestehende generische Rendering zurueck.

Keine bestehende Karte darf wegen fehlender neuer Meta-Felder leer oder kaputt erscheinen.

### 3.4 Typgesteuert, wertsensitiv

Die Grundform der Karte wird durch den Artefakttyp bestimmt. Einzelne Badges und Akzente werden erst durch reservierte Feldwerte aktiviert.

Beispiel:

- `investment_committee_decision` verwendet immer die Kartenvariante `decision`
- ein roter Outcome-Badge erscheint aber nur, wenn ein reservierter Feldwert wie `decision_outcome = rejected` vorliegt

## 4. Domainpack-Vertrag: `graph_card`

Jeder Artefakttyp kann optional einen neuen Block `graph_card` definieren.

```yaml
artifact_types:
  - slug: investment_committee_decision
    graph_card:
      variant: decision
      summary_field: decision_statement
      key_fields:
        - responsible_owner
        - decision_deadline
      badges:
        - source: computed.ranking_stable
          label: Stability
          map:
            stable: success
            close_call: warning
            unstable: danger
        - source: meta.decision_outcome
          label: Outcome
          map:
            approved: success
            deferred: warning
            rejected: danger
```

Der Vertrag bleibt absichtlich klein.

### 4.1 `variant`

Erlaubte Werte in Phase 1:

- `generic`
- `decision`
- `scorecard`

Semantik:

- `generic` nutzt das heutige Standardlayout mit minimaler Zusatzlogik
- `decision` priorisiert strukturierte Header-Signale statt Body-Preview
- `scorecard` priorisiert Bewertungs- und Readiness-Signale

### 4.2 `summary_field`

Optionales Feld aus `presentation_json.meta`, das den generischen Body-Preview ersetzt, wenn es befuellt ist.

Phase 1 erlaubt nur reservierte Detail-Felder, keine freien Textpfade.

Typische Werte:

- `decision_statement`
- `hard_constraints`

### 4.3 `key_fields`

Liste von bis zu zwei reservierten Meta-Feldern, die als kompakte Sekundaerzeilen auf der Karte erscheinen koennen.

Phase 1 unterstuetzt:

- `responsible_owner`
- `decision_deadline`
- `review_due`

### 4.4 `badges`

Eine Badge-Regel besteht aus:

1. `source`
2. `label`
3. `map`

`source` darf nur eine der folgenden Formen haben:

- `runtime.lifecycle_status`
- `runtime.quality_status`
- `runtime.approval_status`
- `meta.<reserved_field>`
- `computed.<reserved_field>`

`map` uebersetzt reservierte Werte auf semantische Tokens.

Beispiel:

```yaml
badges:
  - source: computed.ranking_stable
    label: Stability
    map:
      stable: success
      close_call: warning
      unstable: danger
```

## 5. Reservierte Felder und Werte in Phase 1

### 5.1 Reservierte Meta-Felder

- `decision_statement`
- `hard_constraints`
- `decision_deadline`
- `responsible_owner`
- `decision_outcome`

### 5.2 Reservierte Computed-Felder

- `decision_ready`
- `decision_confidence`
- `ranking_stable`
- `low_confidence_criteria_count`

### 5.3 Reservierte Runtime-Felder

- `lifecycle_status`
- `quality_status`
- `approval_status`
- `file_count`

### 5.4 Reservierte Wertmengen mit Produktsemantik

Diese Wertmengen erhalten in Phase 1 eine feste produktweite Bedeutung:

| Feld | Reservierte Werte | Semantik |
|---|---|---|
| `meta.decision_outcome` | `approved`, `deferred`, `rejected` | formales Entscheidungsergebnis |
| `computed.ranking_stable` | `stable`, `close_call`, `unstable` | Aussage ueber Robustheit der Rangfolge |
| `runtime.quality_status` | `meets`, `min_viable`, `partial`, `unknown` | Qualitaetsgrad des Artefakts |
| `runtime.lifecycle_status` | `draft`, `context_ready`, `generated`, `needs_refresh` | Erzeugungs-/Textkontextstatus |

Neue Wertmengen sind spaeter moeglich, muessen aber explizit im Backend validiert werden.

## 6. Runtime-Aufloesung

Die Graph-API liefert fuer jeden Knoten kuenftig zusaetzlich einen aufgeloesten `graph_card`-Block.

```json
{
  "graph_card": {
    "variant": "decision",
    "summary": "Approve FabricAI under follow-on reserve conditions.",
    "key_fields": [
      { "label": "Owner", "value": "Investment Committee" },
      { "label": "Deadline", "value": "2026-04-30" }
    ],
    "badges": [
      { "label": "Stability", "value": "Close call", "tone": "warning" },
      { "label": "Outcome", "value": "Deferred", "tone": "warning" }
    ]
  }
}
```

Wichtig:

1. Das Backend loest die Pack-Regeln bereits zu UI-faehigen Daten auf.
2. Das Frontend rendert keine YAML-Regeln direkt.
3. Fehlende Werte fuehren zu leeren `badges` oder entfallenen `key_fields`, nicht zu Fehlern.

## 7. Frontend-Verhalten in Phase 1

### 7.1 Workbench-Knoten

Die Workbench nutzt `graph_card.variant` fuer drei gezielte Varianten:

1. `generic` — heutiges Verhalten als Default
2. `decision` — Summary aus `decision_statement`, Badges oberhalb des Titels, Owner/Deadline als Sekundaerzeile
3. `scorecard` — Readiness-/Confidence-Badges, Summary aus kurzer Decision-Support-Aussage statt Body-Satz

### 7.2 Project Artifact Card Grid

Die Projektkarten ausserhalb der eigentlichen Canvas sollen dieselben `graph_card`-Daten konsumieren, damit keine zweite Darstellungslogik entsteht.

Die Grid-Karte darf visuell einfacher bleiben, muss aber dieselben Semantiken zeigen:

1. gleicher Badge-Ton
2. gleicher Summary-Fallback
3. gleiche Key-Field-Prioritaet

### 7.3 Kein Freestyle im Pack

Nicht Teil von Phase 1:

1. frei definierbare Icons pro Badge
2. frei definierbare Farben
3. Layout-Klassen aus YAML
4. bedingte Templates mit komplexer Bool-Logik

## 8. Domainpack-Rollout fuer DecisionControl

Phase 1 soll nicht nur Infrastruktur liefern, sondern konkrete Pack-Anpassungen fuer bestehende DC-Typen.

### 8.1 Decision-Artefakte

Diese Typen erhalten `variant: decision`:

- `investment_committee_decision`
- `strategic_committee_decision`
- `hiring_selection_decision`
- `decision_doc`

Zielbild:

1. `decision_statement` wird Summary-Feld
2. `responsible_owner` und `decision_deadline` werden Key-Fields
3. `ranking_stable` und spaeter `decision_outcome` erscheinen als Badges, wenn befuellt

### 8.2 Scorecards

Diese Typen erhalten `variant: scorecard`:

- `deal_scorecard`
- `option_scorecard`
- `candidate_scorecard`
- `interview_scorecard`

Zielbild:

1. `decision_ready` bzw. fehlende Readiness wird als Badge sichtbar
2. `decision_confidence` und `low_confidence_criteria_count` koennen kompakt auf die Karte gehoben werden
3. der erste Kartensatz im Graph zeigt nicht mehr nur freien Body-Text, sondern den Bewertungszustand

## 9. Abgrenzungen

Nicht Teil dieses Konzepts:

1. Vollstaendig frei definierbare Node-Layouts
2. per-User anpassbare Kartenansichten
3. Arbitrary rule engines fuer Graph-Karten
4. automatische Backfills aller historischen Artefakte

Historische Artefakte ohne neue Meta-Felder sollen lediglich sauber auf die generische Karte zurueckfallen. Ein gezielter Demo-Backfill ist separat moeglich.

## 10. Sprint-Zuordnung

| Ticket | Inhalt |
|---|---|
| TKT-DC-087 | Domainpack-Schema und Resolververtrag fuer `graph_card` |
| TKT-DC-088 | Graph-API: Aufloesung von `graph_card` aus Runtime, Meta und Computed |
| TKT-DC-089 | Frontend: Workbench- und Project-Card-Rendering fuer `graph_card` |
| TKT-DC-090 | Domainpack-Designer und DC-Pack-Rollout fuer bestehende Typen |
| TKT-DC-091 | Seeds, Demo-Hardening und Regression-Tests fuer Graph Card Semantics |