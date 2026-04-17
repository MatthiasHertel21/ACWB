# Tutorial UX — Konzept v1

Stand: 9. März 2026  
Status: done  
Autor: Konzept-Session mit AI Workbench  
Basis: Screenshot-Analyse Sprint 2.10 + UX-Entscheidungen 04.03.2026  
**Zugehörige TKTs:** TKT-151 (done: Welcome Panel), TKT-152 (done: Floating Tutorial Chip), TKT-153 (done: Spotlight Onboarding-Challenges), TKT-154 (done: Completion Animations), TKT-155 (done: Bug-Fixes Tutorial Card)  
**Sprints:** SPRINT-2.11 (TKT-151–155 komplett done)

---

## 1) Ausgangslage & Kritik am Status quo

**Was läuft (Sprint 2.10):**
- Tutorial-Engine (50 Challenges), State-API, TutorialCard-Komponente sind funktional.
- Guest-Instant-Use (POST /auth/guest) funktioniert.

**Was nicht funktioniert:**

| Problem | Auswirkung |
|---------|------------|
| Card klebt oben im Chat-Drawer | Engster Platz der App, wirkt angehängt |
| `trigger`-Feld (z. B. `chat_message_sent`) wird angezeigt | Sieht aus wie ein Bug, verwirrt User |
| Kein First-Time-Moment | Guest landet direkt im Graph, kein Opt-in |
| Fortschritt als Plaintext (`Lvl 0 / 0 / 50`) | Kein Gefühl für Progress, wirkt abstrakt |
| Challenge zeigt nicht WO der User agieren soll | Kein Handlungsimpuls, keine Kontextualisierung |

---

## 2) Leitprinzipien (entschieden 04.03.2026)

1. **Hybrid: Spotlight + Floating Chip** — kein festes Panel im Chat-Drawer; Tutorial schwebt als Chip im Canvas-Bereich, expandierbar.
2. **Welcome Panel + Opt-out** — neue Gäste sehen ein Welcome-Panel mit erster Challenge und einem klar sichtbaren "Ohne Tutorial"-Button.
3. **Mittlere Gamification** — Level + XP-Bar + kurze Completion-Animation (+XP Toast, Level-Up Toast); kein Konfetti/Badges.
4. **Spotlight nur für erste 3 Challenges** — `onb.wish_01`, `onb.confirm_01`, `onb.edit_01` erhalten visuelle Arrow-Highlights auf das relevante UI-Element; danach rein textbasiert.

---

## 3) Konzept-Komponenten

### 3.1 Welcome Panel (TKT-151)

**Trigger:** Erste Guest-Session, wenn `maturity_level` noch nicht gesetzt wurde.

**Erscheinung:** Zentriertes Card-Modal über dem Graph (nicht fullscreen), ~450px breit.

**Inhalt:**
```
┌─────────────────────────────────────────────┐
│  👋  Willkommen bei AI Workbench             │
│                                              │
│  Ich zeige dir in kurzen Schritten, wie du   │
│  deine ersten Ergebnisse erzeugst.           │
│                                              │
│  [  Tour starten  ]   [  Ohne Tutorial  ]    │
│                                        │
│  Du kannst das Tutorial jederzeit in         │
│  den Einstellungen wieder einschalten.       │
└─────────────────────────────────────────────┘
```

**Verhalten:**
- "Tour starten" → setzt `maturity_level = "new"`, aktiviert `onb.wish_01`, zeigt Floating Chip + Spotlight.
- "Ohne Tutorial" → setzt `maturity_level = null` (kein Tutorial), Panel schließt sich.
- Klick auf X oder Esc → gleichwertig zu "Ohne Tutorial".
- Panel erscheint genau einmal pro lokalem Browserzustand und wird aktuell über `localStorage` gemerkt (`tutorial_welcome_seen`).

---

### 3.2 Floating Tutorial Chip (TKT-152)

**Platzierung:** Unten rechts im Canvas-Bereich (`position: fixed`, `bottom: 80px`, `right: 20px`), über dem Graph-Minimap, unter Modals.

**Zustände:**

**a) Minimiert (Standard):**
```
┌─────────────────────────────┐
│  ⚡ Ersten Wunsch äußern  ░░░ │  ← 10% XP-Bar
└─────────────────────────────┘
```
- Kompakte Pill: Challenge-Titel + XP-Progress als schmaler Balken.
- Klick → expandiert zu Vollkarte.

**b) Expandiert:**
```
┌────────────────────────────────────┐
│  Lvl 1  ██████░░░░░░░  60/150 XP   │
├────────────────────────────────────┤
│  Challenge 1/50                    │
│  **Ersten Wunsch äußern**          │
│  Schreib eine Nachricht im Chat.   │
│                                    │
│  +10 XP          [Challenge start] │
└────────────────────────────────────┘   ×
```
- Vollkarte mit Level/XP-Bar, Titel, Done-Criteria-Text, XP-Reward, Action-Button.
- ×-Button minimiert zurück.
- Card ersetzt die aktuelle TutorialCard im Chat-Drawer.

**b) Kein Chip (Tutorial off):**
- Wenn `maturity_level = null` oder alle Challenges completed → kein Chip.

**CSS-Design:**
- Hintergrund: `var(--surface-2)` mit `box-shadow: 0 4px 24px rgba(0,0,0,0.18)`.
- Border-left: 3px `var(--primary)` (Akzentfarbe).
- Border-radius: 12px.
- Minimiert: `border-radius: 999px` (Pill-Form).
- Z-Index: 100 (über Canvas, unter Modals bei 200+).

---

### 3.3 Spotlight für Onboarding-Challenges (TKT-153)

**Scope:** Nur die 3 Challenges `onb.wish_01`, `onb.confirm_01`, `onb.edit_01`.

**Implementierung:**
- Challenge-Daten erhalten ein optionales Feld: `spotlight_target?: string` (CSS-Selektor oder `data-tutorial-target`-Attribut).
  - `onb.wish_01` → `[data-tutorial-target="chat-input"]`
  - `onb.confirm_01` → `[data-tutorial-target="confirm-btn"]`
  - `onb.edit_01` → `[data-tutorial-target="edit-btn"]`
- Wenn Challenge aktiv wird und `spotlight_target` gesetzt: semi-transparenter Overlay mit "Loch" am Zielelement + Pfeil-Annotation.
- Overlay hat `pointer-events: none` am Loch → User kann normal interagieren.
- Spotlight verschwindet sobald Challenge completed oder "Challenge starten" geklickt wird.

**Visual:**
```
░░░░░░░░░░░░░░░░░░░░░░░░░░░
░░░░░░ ┌──────────────┐ ░░░  ← "Loch" ausgestanzt
░░░░░░ │  Chat-Input  │ ░░░
░░░░░░ └──────────────┘ ░░░
░░░░░░    ↑ Hier tippen   ░░
░░░░░░░░░░░░░░░░░░░░░░░░░░░
```

---

### 3.4 Completion Animations (TKT-154)

**+XP Toast:**
- Erscheint bei Challenge-Abschluss unten rechts (über dem Chip).
- Inhalt: `+10 XP ✓` in einem farbigen Label.
- Animation: fade-in → hold 1.5s → fade-out.
- Implementation: einfaches React-State + CSS-Transition, kein externe Library.

**Level-Up Toast:**
- Wenn `level` steigt: größerer Toast `⚡ Level 2 erreicht!`.
- Hält 3s, dann fade-out.

**XP-Bar Animation:**
- CSS-Transition auf der Breite: `transition: width 0.6s ease`.

**Was bewusst NICHT gebaut wird:**
- Kein Konfetti (wirkt unprofessionell in B2B).
- Keine Badges/Achievement-Screens.
- Kein Sound.

---

### 3.5 Bug-Fixes am aktuellen Stand (TKT-155)

| Bug | Fix |
|-----|-----|
| `trigger`-Feld (`chat_message_sent`) wird in TutorialCard angezeigt | Feld `trigger` aus TutorialCard-Rendering entfernen; nur `done_criteria` anzeigen |
| "Challenge starten" hat keine sichtbare Wirkung (kein visuelles Feedback zur Spotlight-Aktivierung) | Nach Activate: Spotlight einblenden, Chip-Text ändert sich zu "Als erledigt markieren" |
| `maturity_level`-Dropdown in Settings zeigt bei bestehenden Usern mit alten Werten (z. B. `"guided"`) falsch an | Dropdown-Value-Mapping: jeder Wert außer `""` und `null` wird als `"new"` (= Tutorial aktiv) gemappt |

---

## 4) Datenschema-Erweiterungen

### 4.1 Challenge-Katalog (tutorial_challenges.json)
Neues optionales Feld pro Challenge:
```json
{
  "spotlight_target": "[data-tutorial-target=\"chat-input\"]"
}
```
Nur für die 3 Onboarding-Challenges belegt.

### 4.2 User Profile JSON
Neues Flag:
```json
{
  "tutorial": {
    "welcome_seen": true,
    ...
  }
}
```
Wird gesetzt wenn Welcome Panel erstmalig dargestellt wurde (unabhängig von Opt-in/Opt-out).

---

## 5) Nicht-Ziele (bewusst ausgeschlossen)

- **Badges/Achievement-System** — würde den B2B-Charakter untergraben.
- **Multi-Step Guided Tours** (à la Intercom/Shepherd.js) — zu viel Overhead, zu invasiv.
- **Tutorial für registrierte tenant_admin-User** — Tutorial ist primär für Guest und neue `member`-User.
- **Spotlight für mehr als 3 Challenges** — ab Challenge 4 ist der User orientiert; zu viel Overlay = zu invasiv.

---

## 6) Sprint-Zuordnung

| Ticket | Titel | Sprint | Prio | Estimate |
|--------|-------|--------|------|----------|
| TKT-155 | Bug-Fixes Tutorial Card | 2.11 | P0 | S |
| TKT-151 | Welcome Panel (Opt-in/Opt-out) | 2.11 | P0 | M |
| TKT-152 | Floating Tutorial Chip | 2.11 | P1 | M |
| TKT-153 | Spotlight (erste 3 Challenges) | 2.11 | P1 | M |
| TKT-154 | Completion Animations (XP/Level Toast) | 2.11 | P2 | S |

---

## 7) Entscheidungslog

| Datum | Entscheidung | Begründung |
|-------|-------------|------------|
| 04.03.2026 | Hybrid Spotlight + Floating Chip (keine Chat-Drawer-Integration) | Chat-Drawer ist zu eng; Tutorial soll canvas-seitig verankert sein |
| 04.03.2026 | Welcome Panel mit Opt-out statt Auto-Start | User-Kontrolle; B2B-User mögen keine überraschenden Tutorials |
| 04.03.2026 | Mittlere Gamification (kein Konfetti) | Zielgruppe semi-professionell/B2B; Vertrauen > Verspieltheit |
| 04.03.2026 | Spotlight nur für erste 3 Onboarding-Challenges | Danach ist User orientiert; mehr Spotlight = invasiv |
