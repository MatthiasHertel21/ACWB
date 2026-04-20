# Web Spike Area

Use this directory for the standalone Workbench spike frontend.

Recommended contents:
- project context cards UI
- chat surface
- claim review side panel
- artifact generation flow

Current scaffold:
- Vite + React + TypeScript app shell
- mock project context surface
- step-oriented placeholder UI for the three spike stages

Container runtime:
- built as a static bundle and served by nginx
- API target configured at build time through `VITE_API_BASE_URL`

Keep the web slice self-contained and avoid depending on future main-app routing or shared contracts too early.