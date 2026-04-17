# Konzept — Knowledge Rulebase (IFTT) für Personal Expert

Stand: 8. März 2026
Status: geplant — Sprint 4.5 vorbereitet
**Zugehörige TKTs:** TKT-366 (planned), TKT-367 (planned), TKT-368 (planned), TKT-369 (planned), TKT-370 (planned), TKT-371 (done: File-Chunk-Suche mit Snippets/Citation)
**Sprint-Lage:** SPRINT-4.5 (planned)

## 1. Zielbild

Der Personal Expert lernt aus Nutzerverhalten (Chat, Feedback, Korrekturen) und bildet daraus explizite, nachvollziehbare Regeln im IFTT-Format:

- `IF` Kontextbedingung erfüllt
- `THEN` bevorzugte Ausführung/Formatierung/Prüfung anwenden

Diese Regeln werden:
- zunächst auf Nutzer-Level wirksam,
- explizit sichtbar/editierbar gemacht,
- optional als Contribution für Tenant/Domain bereitgestellt.

Damit entsteht ein geschlossener Lernkreislauf:

`Nutzungssignal → Regelkandidat → Bestätigung → Runtime-Nutzung → Wirkungsmessung → (optional) Sharing`.

---

## 2. Hauptideen (Kurzfassung für das Hauptkonzept)

1. **IFTT-Regelbasis als explizites Wissen** statt nur impliziter Personalisierung.
2. **Dreistufige Reife** je Regel: `observed_candidate` → `user_confirmed` → `contributed`.
3. **Explizite Nutzerkontrolle**: kein Upstream-Sharing ohne aktive Bestätigung.
4. **Governance-first**: Compliance-/Mandatory-Regeln sind nicht übersteuerbar.
5. **Nachnutzung über Packages**: Nutzerwissen wird granular paketiert und reviewt.
6. **Messbare Wirksamkeit**: jede Regel hat Erfolgssignale und kann deaktiviert/rollbackt werden.

---

## 3. Problemstellung und Nutzen

### Problem
- Personalisierung bleibt häufig intransparenter Laufzeit-Effekt.
- Wiederkehrende Korrekturen werden nicht systematisch als wiederverwendbare Regel nutzbar.
- Organisationales Lernen hängt zu stark von manueller Domainpack-Pflege ab.

### Nutzen
- Konsistente Ergebnisse im Arbeitsstil des Nutzers.
- Niedrigerer Korrekturaufwand bei Wiederholaufgaben.
- Strukturierter Transfer von Praxiswissen in Tenant-/Domain-Level.

---

## 4. Regelmodell (IFTT DSL v1)

## 4.1 Schema

```yaml
id: kr_01HV...
scope: user            # user | tenant | domain
state: observed_candidate # observed_candidate | user_confirmed | contributed | retired
priority: 50
source:
  origin: behavior     # behavior | explicit_training
  signals:
    - type: feedback_apply
      ref_id: 12345
      weight: 0.8
  evidence_count: 23
  confidence: 0.84

if:
  artifact_type: executive_summary
  intent_class: revise_artifact
  section_title_equals: Risiken
  user_profile_mode: conservative
  min_occurrences_30d: 8

then:
  action: rename_section
  params:
    from: Risiken
    to: Risiken & Annahmen

constraints:
  cannot_override:
    - compliance_mandatory
    - policy_locked

metrics:
  trigger_count: 0
  applied_count: 0
  accepted_count: 0
  rollback_count: 0
  last_triggered_at: null

created_at: 2026-03-08T10:00:00Z
updated_at: 2026-03-08T10:00:00Z
```

## 4.2 Zustandsautomat

- `observed_candidate`: automatisch erkannt, nicht aktiv in kritischer Runtime.
- `user_confirmed`: aktiv für Nutzer-Level-Runtime.
- `contributed`: als Package angeboten (Review ausstehend/akzeptiert/abgelehnt).
- `retired`: deaktiviert (Drift, Fehlwirkung, Nutzerentscheid).

---

## 5. Signalquellen

- Chat-Verläufe (Intent, Zielartefakt, nachträgliche Editmuster)
- Feedback-Objekte (`open`, `applied`, `dismissed`)
- Artefakt-Diffs vor/nach Anwendung
- Quality-Checker-Fails + Override-Verhalten
- Ask-Me-Antwortmuster (optional Phase 2)

Nicht als Primärsignal in v1:
- externe Connector-Daten
- globales Ranking über mehrere Tenants ohne Freigabe

---

## 6. Ableitungslogik

## 6.1 Kandidatenerkennung

Kandidat wird erzeugt, wenn alle Bedingungen erfüllt sind:
- Mindesthäufigkeit innerhalb Zeitfenster (z. B. `>= 5` in 30 Tagen)
- Konsistenzschwelle (z. B. `>= 70%` gleiche Korrekturintention)
- Mindest-Confidence aus Signalgewichtung

## 6.2 Deduplikation/Clustering

- semantische Normalisierung gleicher Regeln
- zusammenführen nach `(if.signature, then.signature, scope)`
- Erhöhung `evidence_count`, Aktualisierung `confidence`

## 6.3 Promotion zu `user_confirmed`

- explizite Bestätigung im UI (`Settings > Personal Expert > Regeln`)
- optional Batch-Bestätigung für ähnliche Kandidaten

---

## 7. Runtime-Anwendung

Regelanwendung erfolgt nach Prioritätskette:

1. Hard Constraints / Compliance (nicht übersteuerbar)
2. Policy Locks (tenant/domain)
3. user-confirmed IFTT-Regeln
4. Tenant-Overlay-Regeln
5. Domain-Defaults

Konfliktlösung:
- höchste Priorität gewinnt,
- bei Gleichstand: spezifischere `if`-Bedingung gewinnt,
- finaler Tie-Breaker: `updated_at` (neuere Regel).

Fallback:
- bei Regelkonflikt mit Mandatory Constraint wird Regel nicht angewendet und als `blocked_by_policy` protokolliert.

---

## 8. Contribution & Sharing

### 8.1 Package-Bildung

Personal Expert schlägt aus bestätigten Regeln ein Package vor:
- Name, Zweck, betroffene Artefakttypen,
- enthaltene Regeln + Evidenz,
- erwartete Wirkung.

### 8.2 Review-Flow

- Nutzer bietet Package explizit an.
- Tenant-/Domain-Owner akzeptiert oder lehnt ab.
- Akzeptierte Regeln werden als Tenant-/Domain-Wissen geführt.

### 8.3 Nachnutzung

- Tenant: sofort nutzbar im Scope.
- Domain: als kuratierter Standard in zukünftigen Packs nutzbar.

---

## 9. APIs (v1 Vorschlag)

- `GET /users/{id}/knowledge-rules`
  - Filter: `state`, `artifact_type`, `confidence_min`
- `POST /users/{id}/knowledge-rules/{rule_id}/confirm`
- `POST /users/{id}/knowledge-rules/{rule_id}/retire`
- `POST /users/{id}/knowledge-rules/packages`
  - erzeugt Contribution-Package aus Regelmenge
- `GET /tenants/{id}/knowledge-rule-packages`
- `POST /tenants/{id}/knowledge-rule-packages/{package_id}/review`

---

## 10. Datenmodell (v1 Vorschlag)

Neue Tabellen:
- `knowledge_rules`
- `knowledge_rule_events`
- `knowledge_rule_packages`
- `knowledge_rule_package_items`
- `knowledge_rule_reviews`

Bestehende Entitäten bleiben primäre Signalquelle:
- `chat_messages`
- `knowledge_items`
- `trace_events`

---

## 11. Guardrails

- Kein automatisches Upstream-Sharing ohne Nutzerfreigabe.
- PII-/Secret-Filter für Regel-Evidenzen.
- Regel gilt nur im erlaubten Scope (Tenant-Isolation strikt).
- Kill-Switch auf Regel- und Feature-Ebene.
- Drift-Monitoring: hohe Rollback-Rate führt zu automatischer Re-Review.

---

## 12. Metriken

Produktmetriken:
- `% Runs mit aktiver user-confirmed Regel`
- `Korrekturaufwand vor/nach Regelaktivierung`
- `Regelakzeptanzrate im Review`
- `Regel-Rollback-Rate`

Betriebsmetriken:
- `blocked_by_policy`-Rate
- `candidate_precision` (nachträglich als gut bestätigte Kandidaten)
- Latenzbeitrag durch Regelprüfung

---

## 13. Umsetzungsphasen

### Phase A (MVP, 1 Sprint)
- Kandidatenerkennung aus Feedback/Chat-Diffs
- Listing + Confirm/Retire auf Nutzer-Level
- Runtime-Anwendung im Personal Expert (nur user scope)

### Phase B (1 Sprint)
- Package-Bildung + Review-Flow tenant-level
- einfache Wirksamkeitsmetriken + Dashboard v1

### Phase C (1 Sprint)
- Domain-level Contribution
- erweiterte Guardrails/Drift-Automation

---

## 14. Risiken und Gegenmaßnahmen

- **False Positives in Kandidaten** → höhere Mindestschwellen + Confirm-Pflicht
- **Überfitting auf Einzelnutzer** → Scope-gebundene Anwendung, keine implizite Globalisierung
- **Metrik-Gaming** → Erfolgsmessung nicht nur Volumen-, sondern Qualitätsbasiert
- **Regelwildwuchs** → TTL/Retirement-Policy + Prioritätsgrenzen

---

## 15. Entscheidungsbedarf

1. Soll `user_confirmed` direkt aktiv sein oder optional mit Dry-Run starten?
2. Welche Mindestschwellen gelten initial (`occurrences`, `confidence`)?
3. Soll Tenant-Review mit Begründungspflicht starten (ja/nein)?
4. Welche Regelaktionen sind in v1 erlaubt (z. B. nur Format-/Section-Regeln)?

---

## 16. Fazit

Ja, IFTT-Regeln aus Nutzerverhalten sind konzeptionell konsistent mit dem aktuellen Zielbild. 
Der entscheidende Erfolgsfaktor ist die Kombination aus expliziter Nutzerkontrolle, harter Governance-Priorisierung und messbarer Wirksamkeit statt reinem Auto-Lernen.