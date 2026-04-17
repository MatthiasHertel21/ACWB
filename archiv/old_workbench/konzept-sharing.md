# Konzept: Sharing, Permalinks & Kollaboration

**Status:** done  
**Datum:** 9. März 2026 (Konzept- und Ticketstand synchronisiert)  
**Entscheidungen:** vollständig (alle Fragen diskutiert und beantwortet)

**Zugehörige TKTs:** TKT-314 (done: UUID-Permalinks + React Router), TKT-315 (done: Share-Tokens), TKT-316 (done: Gast-Invite), TKT-317 (done: Domain-Mapping)

**Sprints:** SPRINT-3.10 (A+B, done) → SPRINT-3.11 (C, done) → SPRINT-3.12 (D+E, done)

---

## Ausgangslage

Die App ist heute eine vollständig URL-lose SPA. Navigationszustand (Workspace, Graph, Artifact) lebt ausschließlich im Zustand-Store (Zustand/localStorage). Die Tenant-Grenze ist hart; Sharing ist nur über Workspace-Rollen möglich, setzt aber voraus, dass der Zielbenutzer bereits im Tenant existiert.

---

## Stufe A+B — UUID-Permalinks + URL-Sync *(Sprint +1 = Phase-2-Start für public_id)*

> konzept.md §9.3 hat `*.public_id` für Phase 2 vorgesehen. Sprint +1 ist der bewusste Eintritt in Phase 2 für dieses Feature — konform mit der dort beschriebenen Migrationsrichtung.

### Entscheidungen
- **Reihenfolge:** Erst UUIDs einführen (Stufe B), dann URL-Sync (Stufe A) — saubere Basis, kein spätes Format-Breaking
- **URL-Format:** React Router, echte Pfade — keine Hash-URLs; Basis für `/view/:token` und `/invite/:token`
- **Scope:** Nur `Artifact` und `Graph` bekommen `public_id`; Workspace und Node vorerst nicht
- **URL-Schema:**
  ```
  /g/{graph-uuid}              → Graph direkt öffnen (auth required)
  /g/{graph-uuid}/a/{art-uuid} → Graph + Artifact fokussiert
  /a/{artifact-uuid}           → Artifact direkt (Graph wird inferiert)
  ```
- Zustand-Store initialisiert sich beim App-Start aus URL-Params; Navigation schreibt `pushState`

### Datenmodell
```sql
ALTER TABLE artifacts ADD COLUMN public_id UUID UNIQUE NOT NULL DEFAULT gen_random_uuid();
ALTER TABLE graphs    ADD COLUMN public_id UUID UNIQUE NOT NULL DEFAULT gen_random_uuid();
```

### Neue API-Routen
```
GET /a/{public_id}   → Artifact-Metadaten + Node (auth required)
GET /g/{public_id}   → Graph-View (auth required)
```

### Technisches
- React Router v6 einführen; App-Shell und Auth-Guard anpassen
- nginx / Dockerfile: `try_files $uri $uri/ /index.html` für Catch-All

### Aufwand
3–4 Tage (Migration + React Router + URL-Sync im Store)

---

## Stufe C — Read-only Share-Tokens *(Sprint +2)*

> **`variant_id`-Scope:** Share-Tokens, Invite-Links und Domain-Mappings (Stufen C–E) sind bewusst **variant-unabhängig** und gelten tenant-weit. Begründung: Ein geteilter Link muss für externe Empfänger ohne Wissen über Varianten funktionieren. Diese drei Tabellen weichen damit explizit von der allgemeinen `variant_id`-Konvention aus konzept.md §9.1 ab.

### Viraler Loop
```
Teilen → /view/{token} anonym lesen (kein Account nötig)
       → "Mitarbeiten" klicken
       → Registrierung → eigener Tenant + Viewer-Rolle im Sender-Workspace
```

### Entscheidungen
- **Scopes:** `body` | `context` | `full` — kein Chat-Sharing; verfügbare Scopes hängen vom Zielobjekt ab (Artefakt vs. Graph, Details → §UX-Integration)
- **Default-Scope:** `body` für Artefakte, `context` für Graphen
- **Ablauf-Policy:** Tenant-Admin konfiguriert Maximum via `settings_json.share_max_days` (Default-Maximum: 90 Tage); Benutzer wählt Dauer ≤ Tenant-Maximum; Ablauf ist Pflicht (kein "unbegrenzt")

| Scope | Artefakt | Graph |
|---|---|---|
| `body` | Titel + Body-Text | — |
| `context` | body + Kontext-Markdown | Struktur + Node-Titel |
| `full` | context + Metadaten (Typ, Status, Tags) | context + Node-Bodies |

### Datenmodell
```sql
CREATE TABLE artifact_shares (
    id          SERIAL PRIMARY KEY,
    token       VARCHAR(64) UNIQUE NOT NULL,   -- secrets.token_urlsafe(48)
    tenant_id   INTEGER NOT NULL,
    artifact_id INTEGER REFERENCES artifacts(id) ON DELETE CASCADE,
    graph_id    INTEGER REFERENCES graphs(id) ON DELETE CASCADE,
    scope       VARCHAR(20) NOT NULL CHECK (scope IN ('body','context','full')),
    expires_at  TIMESTAMP NOT NULL,            -- immer gesetzt, Pflicht
    created_by  INTEGER REFERENCES users(id),
    revoked_at  TIMESTAMP,
    view_count  INTEGER DEFAULT 0,
    created_at  TIMESTAMP DEFAULT now()
);
```

### API-Routen
```
POST   /share            → Token erzeugen (auth: editor+)
GET    /share/{token}    → Inhalt abrufen (kein Auth, rate-limited)
DELETE /share/{token}    → Widerrufen (auth: creator oder workspace_admin)
GET    /share            → Eigene aktive Shares (auth required)
```

### Frontend
- Route `/view/:token` — außerhalb Auth-Guard, minimales Read-only-Layout
- "Teilen"-Button im Artifact-Panel → Share-Dialog (Scope-Auswahl, Laufzeit-Slider, Link + Copy-Button)
- Share-Dialog zeigt: Scope-Badge, Ablaufdatum, View-Count, Widerrufen-Button

### Sicherheit
- Token nie in Logs (analog zu `mcp_secrets` api_key-Handling)
- Rate-Limit auf `GET /share/{token}` (60 req/min pro IP)
- `scope='full'` zeigt keine internen IDs, keine Tenant-Metadaten

### Aufwand
4–5 Tage (Migration + Backend + Frontend View-Route + Share-Dialog)

---

## Stufe D — Gast-Invite mit optionalem E-Mail-Versand *(Sprint +3)*

> **Abgrenzung zu `invites` (konzept.md §9.1):** Die bestehende `invites`-Tabelle ist für **Tenant-Onboarding** gedacht (jemanden in einen Tenant holen, ohne Workspace-Bezug). `guest_invites` hier ist **Workspace-scoped** (Kollaboration in einem bestimmten Workspace) und ergänzt `invites` um `workspace_id`, `max_uses` (Team-Links) und `use_count`. Beide Tabellen koexistieren mit getrenntem Scope.

### Entscheidungen
- **SMTP:** Optional, konfigurierbar via `tenant.settings_json.smtp` (analog zu WebSearch-Credentials)
- **Credential-Scope:** `user` | `tenant` | `public` — gleiche Semantik wie WebSearch
- **Fallback ohne SMTP:** Invite-Link wird in der UI angezeigt zum manuellen Versand (Slack, E-Mail-Client)
- **Wer kann einladen:** Benutzer mit `manage_roles`-Capability
- **Registrierungs-Ergebnis:** Neuer Benutzer bekommt eigenen Tenant (Single-User) + automatisch `WorkspaceRole viewer` im einladenden Workspace

### Flow
1. Tenant-Admin erstellt Invite → `guest_invites`-Eintrag + Token
2. Optional: SMTP-Versand wenn konfiguriert; sonst Link-Anzeige in der UI
3. Empfänger öffnet `/invite/:token`
4. Registrierung (oder Login falls Account vorhanden)
5. Ergebnis: eigener Tenant + `WorkspaceRole viewer` im einladenden Workspace

### Datenmodell
```sql
CREATE TABLE guest_invites (
    id            SERIAL PRIMARY KEY,
    tenant_id     INTEGER NOT NULL,
    workspace_id  INTEGER NOT NULL,
    email         VARCHAR(255),               -- optional; leer = offener Team-Link
    role          VARCHAR(50) DEFAULT 'viewer',
    invite_token  VARCHAR(64) UNIQUE NOT NULL,
    expires_at    TIMESTAMP NOT NULL,
    max_uses      INTEGER DEFAULT 1,          -- 1 = Einzel-Invite, >1 = Team-Link
    use_count     INTEGER DEFAULT 0,
    accepted_at   TIMESTAMP,
    created_by    INTEGER REFERENCES users(id),
    created_at    TIMESTAMP DEFAULT now()
);
```

### Aufwand
5–6 Tage (Migration + Backend + optionaler SMTP-Service + Frontend Invite-Flow)

---

## Stufe E — Tenant-Membership-Modell & Domain-Mapping *(Sprint +3, parallel zu D)*

### Drei Mechanismen für Tenant-Mitgliedschaft

#### Mechanismus 1 — Invite-Link (siehe Stufe D)
Tenant-Admin erstellt Link → Empfänger registriert sich → landet im einladenden Workspace als Viewer.

#### Mechanismus 2 — Domain → Tenant mit `auto_assign`
Tenant-Admin konfiguriert Domains; pro Domain ein `auto_assign`-Flag:

| auto_assign | Verhalten |
|---|---|
| `true` | Alle neuen `@domain`-Registrierungen landen automatisch in diesem Tenant |
| `false` | Domain als Zuordnungshilfe bei manuellem Invite; kein Auto-Join |

**Generische Domains** (`gmail.com`, `outlook.com`, `web.de` etc.) → kein Tenant-Auto-Assign; Benutzer erhält einen **Single-User-Tenant** (entspricht `plan = 'trial'` in konzept.md §5.3).  
Eine Domain kann nur einem Tenant zugeordnet sein (UNIQUE-Constraint).  
Domain-Zuordnung wird durch Tenant-Admin oder Superadmin konfiguriert — nie automatisch aus einer Registrierung.

```sql
CREATE TABLE tenant_domains (
    id          SERIAL PRIMARY KEY,
    tenant_id   INTEGER REFERENCES tenants(id) ON DELETE CASCADE,
    domain      VARCHAR(255) NOT NULL,
    auto_assign BOOLEAN DEFAULT false,
    added_by    INTEGER REFERENCES users(id),
    created_at  TIMESTAMP DEFAULT now(),
    UNIQUE (domain)
);
```

**Registrierungs-Logik:**
```python
domain = email.split("@")[1]
if domain not in FREEMAIL_BLOCKLIST:
    mapping = db.query(TenantDomain).filter_by(domain=domain, auto_assign=True).first()
    if mapping:
        user.tenant_id = mapping.tenant_id      # Auto-Join
    else:
        user.tenant_id = create_single_user_tenant(email)
else:
    user.tenant_id = create_single_user_tenant(email)  # gmail etc.
```

#### Mechanismus 3 — Tenant-Wechsel durch Superadmin
`PATCH /superadmin/users/{user_id}/tenant` — verschiebt Benutzer in anderen Tenant. Alle Workspace-Rollen im alten Tenant bleiben erhalten (archiviert); im neuen Tenant startet der Benutzer ohne Rollen.

### API-Routen (Stufe E)
```
GET    /admin/tenant-domains/{tenant_id}
POST   /admin/tenant-domains/{tenant_id}
PATCH  /admin/tenant-domains/{tenant_id}/{domain_id}   → auto_assign togglen
DELETE /admin/tenant-domains/{tenant_id}/{domain_id}
PATCH  /superadmin/users/{user_id}/tenant
```

### Aufwand
3–4 Tage (Migration + Backend + Admin-UI)

---

## Gesamtübersicht: Registrierungs-Szenarien

```
Neuer Benutzer kommt über...
│
├── /view/{share-token}  (anonym gelesen)
│   └── klickt "Mitarbeiten"
│       └── Registrierung → eigener Tenant (plan=trial) + viewer im Sender-Workspace
│
├── /invite/{invite-token}  [guest_invites, workspace-scoped]
│   └── Registrierung → viewer im einladenden Workspace (+ eigener Tenant plan=trial)
│
├── Tenant-Onboarding-Invite  [invites, tenant-scoped, konzept.md §9.1]
│   └── Registrierung → direkt in vorhandenen Tenant aufgenommen
│
└── Normales Signup
    ├── @gmail.com / Freemail → Single-User-Tenant (plan=trial)
    ├── @firma.de (auto_assign=true)  → Tenant "Firma GmbH" (plan=enterprise, auto)
    └── @firma.de (auto_assign=false) → Single-User-Tenant (plan=trial, bis manuell zugewiesen)
```

---

## UX-Integration

### Einstiegspunkte

Share wird **nicht** als eigener Screen oder Tab eingeführt. Es gibt einen kontextuellen Einstiegspunkt über das Kontextmenü — kein eigenes Icon in Toolbar oder Sidepanel:

#### 1 — Kontextmenü im Graphen (Rechtsklick)

**Artefakt-Node** (Rechtsklick auf Node im aktiven Graphen):
```
├── Bearbeiten
├── Freigeben
├── ─────────────────
├── 🔗 Teilen...        → teilt dieses Artefakt  (/a/{uuid})
└── Als Fokus setzen
```

**Graph** (Rechtsklick auf Graph in der Workbench-Liste oder auf Canvas-Hintergrund):
```
├── Öffnen
├── Umbenennen
├── ─────────────────
├── 🔗 Teilen...        → teilt diesen Graph  (/g/{uuid})
└── Löschen
```

Der Eintrag erscheint nur wenn das Objekt einen `public_id` hat (Stufe A+B Voraussetzung). Bei Stufe A+B (URL-only, kein Token) ersetzt `Teilen...` sich durch `Link kopieren` — kein Popover, direkter Clipboard-Copy + Toast.

### `<SharePopover>` — Komponente

Kleines Popover, das sich direkt am Kontextmenü-Eintrag verankert (nicht zentriert, kein Modal):

```
┌────────────────────────────────┐
│  Scope                         │
│  ○ Titel & Text               │  (nur Artefakt)
│  ○ + Kontext                  │
│  ○ Vollständig                 │
│                                │
│  Ablauf       [ 30 Tage  ▾ ]  │
│                                │
│  [   Link kopieren   ]         │
└────────────────────────────────┘
```

- Copy-Button wechselt für 2 s zu `✓ Kopiert`, schließt dann automatisch
- Schließt bei Klick außerhalb
- Scope-Optionen abhängig vom Zielobjekt (Artefakt vs. Graph, siehe unten)

### Scope-Matrix nach Zielobjekt

| Scope | Artefakt | Graph |
|---|---|---|
| `body` | ✓ Titel + Body-Text | — (nicht angeboten) |
| `context` | ✓ body + Kontext-MD | ✓ Graph-Struktur + Node-Titel |
| `full` | ✓ context + Metadaten (Typ, Status, Tags) | ✓ context + Node-Bodies |

**Default-Scope:** `body` für Artefakte, `context` für Graphen.

### `/view/:token` — Read-only-Ansicht

Außerhalb des Auth-Guards, eigenes minimales Layout:

```
┌──────────────────────────────────────────────────┐
│  [Logo]                                          │
│                                                  │
│  Strategie-Outline                               │
│  ──────────────────                              │
│  [Artefakt-Inhalt gemäß Scope...]                │
│                                                  │
│  ────────────────────────────────────────────    │
│  [ Mitarbeiten → ]        Geteilt von: Lea W.   │
└──────────────────────────────────────────────────┘
```

- Kein Chat, kein Nav, keine Sidebar
- Einziger CTA: `Mitarbeiten →` → führt zu Register/Login → viraler Loop
- `Geteilt von:` zeigt Vorname + Nachname-Initial des Share-Erstellers
- Keine internen IDs, keine Tenant-Metadaten sichtbar

---

## Roadmap

| Sprint | Stufe | Kern-Deliverable |
|---|---|---|
| +1 | A+B | UUID-Spalten, Alembic-Migration, React Router, Deep Links, URL-Sync |
| +2 | C | Share-Token, `/view/:token`, Share-Dialog im Frontend, viraler Loop |
| +3 | D+E | Gast-Invite, SMTP-Config, Domain→Tenant-Mapping, auto_assign, Superadmin Tenant-Wechsel |
| +4 | — | SMTP-Verifikation (optional), Freemail-Blocklist-Pflege, Analytics auf Share-Token |

---

## Offene technische Punkte

- **Freemail-Blocklist:** Statische Liste im Code, per Config (`settings_json` oder `.env`) erweiterbar — kein externer Service
- **React Router v6:** App-Shell-Refactor + Auth-Guard als Layout-Route; geschätzt 1 Tag extra
- **nginx Catch-All:** `try_files $uri $uri/ /index.html` im Dockerfile ergänzen
- **Token-Entropie:** `secrets.token_urlsafe(48)` → 64 Zeichen, 288 Bit — ausreichend für Share- und Invite-Tokens
