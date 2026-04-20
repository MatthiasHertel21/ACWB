# Spike 01: Workbench Context to Artifact

Status: draft
Scope: workbench

## Purpose

This directory isolates one experimental delivery stream from the normative concept space.

It exists to let the team test a possible MVP path without changing the source-of-truth concepts prematurely.

## Structure

- `docs/` holds spike-specific documentation, hypotheses, scope, and results.
- `app/` holds spike-only implementation code.

## Quickstart

Docker:
- `cd spikes/spike01`
- `docker compose up --build`
- open `http://localhost:4173`

Optional LLM environment variables before `docker compose up --build`:
- `export OPENAI_API_KEY=...`
- `export GEMINI_API_KEY=...`

If you want to use a local Ollama instance from the server container, configure the UI base URL as `http://host.docker.internal:11434`.

Web app:
- `cd spikes/spike01/app/web`
- `npm install`
- `npm run dev`

Server:
- `cd spikes/spike01/app/server`
- `python -m venv .venv && source .venv/bin/activate`
- `pip install -r requirements.txt`
- `bash run.sh`

## Boundary Rules

1. Normative concepts remain in `docs/concepts/`.
2. Spike-specific assumptions, shortcuts, and fake infrastructure stay inside this directory.
3. Code in `app/` is allowed to be experimental and partially disposable.
4. Only validated outcomes should later be promoted into the regular delivery structure.

## Current Focus

Spike 01 explores a standalone Workbench path in three steps:

1. Project Context Core
2. Claim Function Probe
3. Chat-to-Artifact Generation