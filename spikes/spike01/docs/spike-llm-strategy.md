# Spike LLM Strategy

Status: draft
Scope: workbench

## Decision

The spike uses **LiteLLM** as the abstraction layer for all LLM calls.

LiteLLM provides a unified `completion()` interface that transparently routes to OpenAI,
Gemini, Ollama, and other providers without requiring provider-specific code in the spike server.

This is a spike-local choice. It does not imply that LiteLLM becomes the production routing
layer for the Workbench product. Promotion criteria are defined in `implementation-boundary.md`.

## Supported Providers

| Provider | Preset model | Base URL required |
|---|---|---|
| OpenAI | `gpt-4o-mini` | No |
| Gemini | `gemini/gemini-1.5-flash` | No |
| Ollama (local) | `ollama/llama3` | Yes — default `http://localhost:11434` |

Any LiteLLM-supported model string can be entered manually in the UI model field.

## Configuration Flow

1. The UI config bar lets the user select a provider, edit the model string, enter an API key,
   and (for Ollama) set the base URL.
2. On Save, the UI POSTs to `POST /llm/config` on the spike server.
3. The server holds the config in memory for the duration of the process.
4. The `/chat` endpoint uses the current in-memory config for every LiteLLM call.

## API Key Handling

API keys can be supplied in two ways:
- **Environment variable** (preferred): set `OPENAI_API_KEY`, `GEMINI_API_KEY`, or the
  relevant LiteLLM variable before starting the server. LiteLLM picks these up automatically.
  Leave the API Key field in the UI empty in this case.
- **UI override**: enter the key in the config bar and save. The server receives and uses it
  for that session only. The key is held in memory and is not written to disk.

A `.env` file in `app/server/` is gitignored and can be used for local dev convenience:
```
OPENAI_API_KEY=sk-…
GEMINI_API_KEY=…
```

## What This Does Not Cover

- Production key management or secrets rotation
- Per-user or per-project model routing
- Cost tracking or model fallback logic
- Governed model selection through AgentCenter policy

These remain out of scope for the spike.

## Promotion Question

After the spike, decide whether:
- LiteLLM stays as the abstraction layer in the product path, or
- the product uses provider SDKs directly for tighter control, or
- routing is delegated to an AgentCenter capability contract.
