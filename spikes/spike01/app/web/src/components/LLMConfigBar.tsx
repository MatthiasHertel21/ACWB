// LLMConfigBar — provider/model/key config synced to the spike server.
import type { LLMConfig, LLMProvider } from '../types';
import { apiSetLlmConfig } from '../api';

interface Props {
  config: LLMConfig;
  status: 'unsaved' | 'saved' | 'error';
  onChange: (config: LLMConfig) => void;
  onStatusChange: (s: 'unsaved' | 'saved' | 'error') => void;
}

const PRESETS: Record<LLMProvider, { model: string; baseUrl: string }> = {
  openai: { model: 'gpt-4o-mini', baseUrl: '' },
  gemini: { model: 'gemini/gemini-1.5-flash', baseUrl: '' },
  ollama: { model: 'ollama/llama3', baseUrl: 'http://localhost:11434' },
};

export function LLMConfigBar({ config, status, onChange, onStatusChange }: Props) {
  function handleProvider(provider: LLMProvider) {
    const p = PRESETS[provider];
    onChange({ ...config, provider, model: p.model, baseUrl: p.baseUrl });
    onStatusChange('unsaved');
  }

  async function handleSave() {
    try {
      await apiSetLlmConfig({
        provider: config.provider,
        model: config.model,
        api_key: config.apiKey || null,
        base_url: config.baseUrl || null,
      });
      onStatusChange('saved');
    } catch {
      onStatusChange('error');
    }
  }

  return (
    <section className="configBar">
      <div className="configRow">
        <label className="configLabel">Provider</label>
        <select
          className="configSelect"
          value={config.provider}
          onChange={(e) => handleProvider(e.target.value as LLMProvider)}
        >
          <option value="openai">OpenAI</option>
          <option value="gemini">Gemini</option>
          <option value="ollama">Ollama (local)</option>
        </select>
      </div>
      <div className="configRow">
        <label className="configLabel">Model</label>
        <input
          className="configInput"
          value={config.model}
          onChange={(e) => {
            onChange({ ...config, model: e.target.value });
            onStatusChange('unsaved');
          }}
        />
      </div>
      <div className="configRow">
        <label className="configLabel">API Key</label>
        <input
          className="configInput"
          type="password"
          placeholder="sk-… or leave empty for env var"
          value={config.apiKey}
          onChange={(e) => {
            onChange({ ...config, apiKey: e.target.value });
            onStatusChange('unsaved');
          }}
        />
      </div>
      {config.provider === 'ollama' && (
        <div className="configRow">
          <label className="configLabel">Base URL</label>
          <input
            className="configInput"
            value={config.baseUrl}
            onChange={(e) => {
              onChange({ ...config, baseUrl: e.target.value });
              onStatusChange('unsaved');
            }}
          />
        </div>
      )}
      <button
        className={`configSave status-${status}`}
        onClick={() => void handleSave()}
      >
        {status === 'saved' ? 'Saved' : status === 'error' ? 'Error — retry' : 'Save Config'}
      </button>
    </section>
  );
}
