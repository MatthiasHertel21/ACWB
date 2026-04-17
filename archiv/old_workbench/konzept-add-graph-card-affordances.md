# Konzept-Addendum — Graph Card Affordances

Stand: 9. April 2026
Status: planned

## Problem

`SPRINT-DC-11` hat Graph Cards semantisch eingefuehrt, aber bewusst ohne starke visuelle Affordances. Dadurch bleiben drei Grenzen sichtbar:

1. `decision` und `scorecard` unterscheiden sich im laufenden Produkt nur subtil.
2. In kompakten Zoom-Stufen verschwindet die Sekundaer-Semantik fast vollstaendig.
3. Selbst korrekt aufgeloeste DC-11-Payloads wirken schwach, wenn Karten nur Border-Tints und kleine Badges tragen.

Die Produktfrage vom 9. April 2026 war deshalb berechtigt: Warum sieht man keine besonderen Formen oder Icons, obwohl DC-11 umgesetzt ist? Die Antwort lautet: weil DC-11 nur semantische Aufloesung und leichtes Karten-Chrome geliefert hat, nicht aber eine explizite Affordance-Sprache.

## Zielbild

DecisionControl-Karten sollen schon im Ueberfliegen erkennbar sein:

- `decision`-Karten wirken wie formale Commit-/Governance-Artefakte.
- `scorecard`-Karten wirken wie evaluative, vergleichende Bewertungsobjekte.
- `generic` bleibt der ruhige Fallback fuer alle nicht-konfigurierten Typen.

Diese Erkennbarkeit muss sowohl in der Workbench als auch im Project-Card-Grid funktionieren und auch dann sichtbar bleiben, wenn Summary-Text fehlt oder der Nutzer in eine kompakte Darstellung wechselt.

## Leitplanken

- Keine freien CSS-Werte, SVG-URLs oder Layout-Anweisungen aus YAML.
- Domainpacks duerfen nur feste semantische Tokens waehlen.
- Das Backend loest die Affordance-Daten auf; das Frontend rendert nur den stabilen Payload.
- Dieselbe aufgeloeste Affordance muss in Workbench und Project-Card-Grid gelten.
- Compact-Zoom darf Details reduzieren, aber nicht die Typ-Erkennbarkeit verlieren.

## Geplanter Vertrag

`graph_card` bleibt der zentrale Einstiegspunkt, wird aber um feste Sichtbarkeits-Signale erweitert:

- `icon_token`: fester Satz semantischer Icons, z. B. fuer Entscheidung, Bewertung, Auswahl, Risiko.
- `accent_style`: fester Satz fuer staerkeres Karten-Chrome statt freier Stilwerte.
- `compact_hint`: knapper, zoom-stabiler Hinweis fuer reduzierte Node-Darstellungen.

Wichtig ist nicht die exakte Benennung dieser Felder, sondern die Produktregel dahinter: Domainpacks waehlen nur aus einem kleinen festen Vokabular, nie aus frei formbarem Styling.

## UI-Folgen

- Workbench-Nodes erhalten eine staerkere Kopf- oder Corner-Affordanze fuer `decision` und `scorecard`.
- Project Cards zeigen dieselben Icon-/Chrome-Signale oberhalb des Summary-Bereichs.
- Compact-Zoom zeigt mindestens ein kleines Icon/Chip-Signal fuer nongenerische Karten.
- Badges, Summary und Key Fields bleiben bestehen; die neue Affordance-Sprache ersetzt DC-11 nicht, sondern macht es sichtbarer.

## Daten- und Demo-Folgen

Die Produktlinie braucht neben UI-Affordanzen weiterhin belastbare Demo-Daten:

- vorhandene Fastbreak-Demos brauchen stabile Backfills fuer `meta`-Felder und Score-Confidence,
- DC-Pack-Konfigurationen muessen die noetigen Summary-/Outcome-/Confidence-Signale wirklich exponieren,
- neue Seed-Daten sollen diese Felder direkt mitliefern.

## Abgrenzung

Nicht Teil dieses Addendums:

- freie node-spezifische Shapes pro Artefakttyp,
- Benutzer-konfigurierbare Icon-Auswahl,
- generisches Canvas-Theming ausserhalb von DecisionControl,
- eine komplette visuelle Design-System-Ueberarbeitung der Workbench.

## Umsetzungsschnitt

Der passende Umsetzungsschnitt ist `SPRINT-DC-12` mit Fokus auf:

1. festen Affordance-Tokens im Domainpack-/Resolver-Vertrag,
2. staerkerem Rendering in Workbench und Project Cards,
3. compact-zoom-stabilen Typ-Hinweisen,
4. DC-Pack-Rollout und Demo-Hardening.