import { useState } from "react";
import {
  getStoredApiKeys,
  saveGroqKey,
  saveGeminiKey,
  hasStoredApiKey,
} from "../utils/apiKeys";

const AiSetup = ({ serverStatus, onKeysSaved }) => {
  const stored = getStoredApiKeys();
  const serverReady = serverStatus?.serverConfigured;
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [groqKey, setGroqKey] = useState(stored.groqApiKey);
  const [geminiKey, setGeminiKey] = useState(stored.geminiApiKey);
  const [saved, setSaved] = useState(false);

  const browserKey = hasStoredApiKey();

  const handleSave = () => {
    saveGroqKey(groqKey);
    saveGeminiKey(geminiKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    onKeysSaved?.();
  };

  if (serverReady && !showAdvanced) {
    return (
      <div className="ai-status-bar ai-status-bar--ready">
        <span className="ai-status-dot" aria-hidden />
        <span>
          <strong>AI ready</strong> — {serverStatus.providerLabel} (.env
          configured)
        </span>
        <button
          type="button"
          className="ai-status-link"
          onClick={() => setShowAdvanced(true)}
        >
          Override key
        </button>
      </div>
    );
  }

  if (browserKey && !showAdvanced && !serverReady) {
    return (
      <div className="ai-status-bar ai-status-bar--ready">
        <span className="ai-status-dot" aria-hidden />
        <span>
          <strong>AI ready</strong> — browser key saved
        </span>
        <button
          type="button"
          className="ai-status-link"
          onClick={() => setShowAdvanced(true)}
        >
          Change key
        </button>
      </div>
    );
  }

  return (
    <div className="ai-setup-card">
      <div className="ai-setup-header">
        <h3>Connect AI (free)</h3>
        {serverReady && (
          <button
            type="button"
            className="ai-status-link"
            onClick={() => setShowAdvanced(false)}
          >
            Hide
          </button>
        )}
      </div>
      <p className="ai-setup-desc">
        Groq key from{" "}
        <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer">
          console.groq.com
        </a>{" "}
        — or add <code>GROQ_API_KEY</code> in <code>.env</code> and restart dev
        server.
      </p>

      <label className="api-key-field">
        <span>Groq API key</span>
        <input
          type="password"
          placeholder="gsk_..."
          value={groqKey}
          onChange={(e) => setGroqKey(e.target.value)}
          autoComplete="off"
        />
      </label>

      <label className="api-key-field">
        <span>Gemini API key (optional)</span>
        <input
          type="password"
          placeholder="AIzaSy..."
          value={geminiKey}
          onChange={(e) => setGeminiKey(e.target.value)}
          autoComplete="off"
        />
      </label>

      <button type="button" className="api-key-save-btn" onClick={handleSave}>
        {saved ? "Saved!" : "Save & connect"}
      </button>
    </div>
  );
};

export default AiSetup;
