# Spike App Area

This directory contains spike-only implementation code.

## Intent

The code here is allowed to move faster than the main product structure.

It may use:
- local fixtures
- temporary APIs
- simplified persistence
- experimental UI flows

It should avoid:
- implying stable product contracts too early
- pulling unfinished spike assumptions into the main delivery path

## Layout

- `web/` for the Workbench spike UI
- `server/` for optional local backend helpers

## Quickstart

Docker from spike root:
- `cd ..`
- `docker compose up --build`
- open `http://localhost:4173`

Web app:
- `cd web`
- `npm install`
- `npm run dev`

Server:
- `cd server`
- `python -m venv .venv && source .venv/bin/activate`
- `pip install -r requirements.txt`
- `bash run.sh`