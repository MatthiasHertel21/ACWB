# Server Spike Area

Use this directory for optional local backend helpers.

Recommended contents:
- file and clipboard ingestion helpers
- claim extraction endpoints or local services
- artifact generation helpers
- fixture-backed or temporary persistence

Current scaffold:
- FastAPI app with health endpoint
- simple step listing endpoint for local integration and smoke checks

Container runtime:
- built as a Python container exposing port `8010`
- supports LiteLLM-backed provider calls using environment variables such as `OPENAI_API_KEY` and `GEMINI_API_KEY`
- can reach a host-local Ollama instance through `host.docker.internal` in the compose setup

This layer should support spike learning, not lock in the future production backend shape.