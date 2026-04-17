# LLM Routing — Aktueller Stand

Stand: 16. März 2026

## Ziel

Dieses Dokument beschreibt den Ist-Stand der LLM-Auswahl in AI Workbench:

- welche Policies aktuell existieren
- wer diese Policies festlegt
- welche Entscheidungen Benutzer beeinflussen können
- welche Entscheidungen Superadmin/Ops beeinflussen können
- welche Teile heute hart im Code liegen und nicht per Admin-UI pflegbar sind

## Kurzfassung

Die Auswahl der tatsächlich verwendeten LLM läuft heute über drei Ebenen:

1. Technische Provider-Verfügbarkeit
2. Laufzeit-Policy aus Rolle, Budget, Sensitivität und Kontext
3. Request-spezifische Benutzerwünsche wie Premium für den nächsten Lauf

Die eigentliche Endentscheidung trifft das Backend zur Laufzeit.

Es gibt aktuell keine frei pflegbare Routing-Matrix in der Anwendung nach dem Muster:

- Aufgabe A → Provider X → Modell Y
- Aufgabe B → Provider Z → Modell W

Stattdessen ist die Routinglogik überwiegend im Backend-Code festgelegt.

## Beteiligte Rollen

### Benutzer

Benutzer können heute nur begrenzt eingreifen:

- im Chat einen Premium-Lauf für den nächsten Request anfordern
- indirekt über den bearbeiteten Inhalt oder das Artefakt den Kontext beeinflussen

Benutzer wählen aktuell nicht direkt:

- den LLM-Provider
- das konkrete Modell
- die Provider-Reihenfolge pro Chat-Aufgabe

### Superadmin / Ops

Superadmin/Ops legen global fest:

- welche Provider technisch konfiguriert sind
- welche Modelle ein Provider verwendet
- welche Provider aktiviert oder deaktiviert sind

Das geschieht über Backend-Konfiguration und über die LLM-Provider-Ansicht in den Settings.

### Entwickler

Die Entwickler legen derzeit die eigentlichen Routingregeln fest. Dazu gehören insbesondere:

- welche Kontexte als sensibel gelten
- wann `local_gateway` bevorzugt oder erzwungen wird
- wann `openrouter` bevorzugt wird
- wie Budget-Downgrade und Blocking funktionieren

## Aktuell bekannte LLM-Provider

Das System kennt aktuell genau zwei LLM-Provider:

- `openrouter`
- `local_gateway`

Diese Menge ist fest im Code hinterlegt und nicht über die Anwendung erweiterbar.

## Wo wird was entschieden?

| Ebene | Entscheidung | Wer legt sie fest? | Änderbar in der App? |
| --- | --- | --- | --- |
| Technische Provider | Welche Provider existieren | Entwickler | Nein |
| Provider-Konfiguration | Welche Provider konfiguriert sind | Superadmin/Ops | Teilweise |
| Provider-Aktivierung | Ob ein Provider aktiv/deaktiviert ist | Superadmin | Ja |
| Modell je Provider | Welches Modell ein Provider verwendet | Superadmin/Ops über Env/Infra | Nein, nicht als Fach-UI |
| Service-Tier | Free / Standard / Premium | Benutzerwunsch plus Backend-Policy | Teilweise |
| Budget-Freigabe | Ob Premium erlaubt ist | Tenant-Daten plus Code | Nicht als fertige UI sichtbar |
| Sensitivitätsrouting | Lokal bevorzugen oder erzwingen | Entwickler über Code, Daten liefern Artefakte | Nein |
| Endgültiger Lauf | Welcher Provider und welches Modell konkret genutzt werden | Backend zur Laufzeit | Nein |

## Aktuelle Policies im Detail

### 1. Provider-Verfügbarkeits-Policy

Nur Provider, die sowohl konfiguriert als auch aktiviert sind, können überhaupt verwendet werden.

Das bedeutet konkret:

- `openrouter` ist nur nutzbar, wenn ein OpenRouter-Key oder eine gültige Fallback-Konfiguration vorhanden ist
- `local_gateway` ist nur nutzbar, wenn eine Base-URL für ein OpenAI-kompatibles Gateway konfiguriert ist
- ein deaktivierter Provider wird im Routing ignoriert

Festlegung durch:

- Superadmin/Ops für Konfiguration und Aktivierung
- Entwickler für die Existenz der Provider-Typen

### 2. Service-Tier-Policy

Jeder Lauf arbeitet mit einem Service-Tier:

- `free`
- `standard`
- `premium`

Die Quelle dafür ist:

- Benutzerwunsch aus dem Chat-Request
- optional gespeicherte Benutzerpräferenz im Profil
- nachgelagerte Begrenzung durch Rolle, Plan und Budget

Regeln im aktuellen Stand:

- Gäste dürfen nur `free`
- Standardnutzer laufen typischerweise auf `standard`
- `premium` ist nur verfügbar, wenn Tenant-Plan, Rolle und Budget das erlauben
- bei ausgeschöpftem Budget wird auf ein niedrigeres Tier degradiert oder der Lauf blockiert

Festlegung durch:

- Entwickler für die Logik
- Tenant-Daten für Limits und Freigaben
- Benutzer für den Premium-Wunsch beim einzelnen Lauf

### 3. Sensitivitäts-Policy

Die Vertraulichkeit eines Artefakts beeinflusst die Provider-Reihenfolge.

Aktuelle Regeln:

- `private` → nur `local_gateway`
- `confidential` → `local_gateway` vor `openrouter`

Das ist keine frei pflegbare Admin-Regel, sondern heute fest im Code definiert.

Festlegung durch:

- Entwickler für die Routingregel
- Benutzer oder System indirekt über Artefakt-Metadaten für den auslösenden Kontext

### 4. Artefakttyp-Policy

Bestimmte Artefakttypen gelten als sensibel und bevorzugen lokal laufende Modelle.

Beispiele aus dem aktuellen Code:

- `decision_doc`
- `employment_contract`
- `legal_brief`
- `legal_review`
- `risk_register`
- `witness_statement`
- `zeugnis`

Zusätzlich wird über Schlüsselwörter wie `legal`, `employment`, `contract`, `private`, `risk` oder `zeugnis` lokal bevorzugt.

Festlegung durch:

- Entwickler

### 5. Experten- / Kontext-Policy

Wenn MCP-Expertenkontext verfügbar ist, bevorzugt das System aktuell `openrouter` vor `local_gateway`.

Festlegung durch:

- Entwickler

### 6. Premium-Policy

Wenn ein Benutzer im Chat Premium für den nächsten Lauf anfordert, versucht das System einen Premium-Lauf.

Ob Premium wirklich gewährt wird, hängt ab von:

- Rolle
- Tenant-Plan
- `tenant.settings_json.llm_budget`
- bereits verbrauchtem Tagesbudget

Mögliche Ergebnisse:

- Premium wird gewährt
- Premium wird auf `standard` oder `free` degradiert
- der Lauf wird blockiert, wenn kein zulässiges Tier mehr verfügbar ist

Festlegung durch:

- Benutzer für den Wunsch
- Backend-Policy für die tatsächliche Entscheidung
- Tenant-Daten für die Budgetgrenzen

## Aktuelle Entscheidungsreihenfolge

Der heutige Ablauf ist inhaltlich so:

1. Der Request bringt einen gewünschten Tier-Kontext mit oder nutzt den Standard.
2. Das Backend normalisiert Rolle, Plan und Budget zu einem tatsächlich erlaubten Tier.
3. Das Backend liest Kontextdaten wie Vertraulichkeit, Artefakttyp und Expertenkontext.
4. Daraus baut es eine bevorzugte Provider-Reihenfolge.
5. Deaktivierte oder nicht konfigurierte Provider werden entfernt.
6. Der erste verbleibende Provider mit Zielmodell wird zum aktiven Lauf.
7. Weitere Ziele bilden die Fallback-Kette.

Kurz gesagt:

- Benutzerwunsch steuert nur begrenzt
- Policy priorisiert oder blockiert
- Provider-Verfügbarkeit begrenzt die Auswahl
- Backend trifft die Endauswahl

## Was sieht der Benutzer davon?

Aus Benutzersicht ist die Steuerung heute bewusst reduziert:

- im Chat gibt es nur den Premium-Schalter für den nächsten Lauf
- der Benutzer sieht nicht direkt eine Liste von Modellen zur Auswahl
- die Provider- und Modellwahl läuft im Hintergrund

Der Benutzer merkt die Auswahl vor allem indirekt über:

- Qualität
- Geschwindigkeit
- mögliche Degradierung von Premium auf Standard oder Free

## Was sieht der Superadmin davon?

Der Superadmin sieht im Bereich Settings → External Services → LLM:

- welche Provider konfiguriert sind
- welche Provider aktiviert sind
- welchen Validierungsstatus sie haben
- welcher Provider aktuell gewählt wurde
- welche Laufzeitkette und Fallback-Kette aktiv ist

Der Superadmin sieht dort aber heute keine fachliche Routing-Matrix pro Aufgabe.

## Was ist heute nicht per Admin-UI steuerbar?

Folgende Punkte sind derzeit nicht als frei editierbare Anwendungs-Policies umgesetzt:

- welche Aufgabe welches Modell bekommen soll
- welche Artefakttypen als sensibel gelten
- welche Vertraulichkeitsstufe welchen Provider erzwingt
- wann OpenRouter oder Local Gateway grundsätzlich bevorzugt wird
- vollständige Pflege von Tenant-LLM-Budgets über eine sichtbare Admin-Maske

Diese Logik liegt heute entweder:

- im Backend-Code
- oder in Datenfeldern ohne ausgebauten Policy-Editor

## Wer legt heute was fest?

| Bereich | Heute festgelegt von |
| --- | --- |
| Existierende Provider-Typen | Entwickler |
| Technische Provider-Modelle | Superadmin/Ops über Konfiguration |
| Aktiv/Deaktiviert je Provider | Superadmin |
| Routing nach Sensitivität | Entwickler |
| Routing nach Artefakttyp | Entwickler |
| Routing nach Expertenkontext | Entwickler |
| Premium-Freigabe | Code plus Tenant-Budgetdaten |
| Premium-Anforderung für einzelnen Lauf | Benutzer |

## Ehrliche Einordnung des Ist-Stands

Die heutige Architektur ist eher ein policy-gesteuertes Backend-Routing mit begrenzten Schaltern als ein vollständig administrierbares LLM-Orchestrierungssystem.

Das ist für einen frühen oder pragmatischen Betriebsmodus konsistent, hat aber klare Grenzen:

- gut für globale Vorgaben und sensible Datenpfade
- ausreichend für Premium versus Standard
- nicht ausreichend für fein granulare Business-Regeln pro Aufgabe, Team oder Use Case

## Zielbild für eine spätere Ausbaustufe

Wenn LLM-Routing fachlich administrierbar werden soll, braucht das System zusätzlich eine echte Routing-Konfiguration mit mindestens:

- Aufgabe oder Use-Case
- Tenant / Variante / Workspace
- Sensitivitätsklasse
- bevorzugter Provider
- bevorzugtes Modell
- Fallback-Kette
- Budget- und Rollenrestriktionen
- Override-Reihenfolge zwischen Benutzerwunsch, Policy und Sicherheitsregeln

Erst dann könnte ein Admin wirklich festlegen:

- Überarbeiten → Claude Sonnet
- Strukturentwurf → lokales Modell
- Recherche → OpenRouter Premium
- HR- oder Legal-Dokumente → ausschließlich Local Gateway

## Evidence

- Providerliste und Routingregeln: `backend/app/services/llm.py`
- Budget- und Tierlogik: `backend/app/services/llm.py`
- Provider-Registry für Superadmin: `backend/app/routes/ops.py`
- Chat-Request mit Service-Tier: `backend/app/routes/chat.py`
- Benutzer-Formatprovider: `backend/app/routes/users.py`
- LLM-Statusanzeige im Frontend: `frontend/src/App.tsx`
