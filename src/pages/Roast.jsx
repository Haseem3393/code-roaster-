import { useEffect, useState } from "react";
import CodeEditor from "../components/CodeEditor";
import RoastOutput from "../components/RoastOutput";
import LanguageSelector from "../components/LanguageSelector";
import AiSetup from "../components/AiSetup";
import { callRoastAPI, fetchApiStatus } from "../utils/claudeApi";
import { formatApiError } from "../utils/apiErrors";
import { hasStoredApiKey } from "../utils/apiKeys";
import {
  loadHistory,
  saveToHistory,
  deleteHistoryEntry,
  clearHistory,
} from "../utils/roastHistory";

const PROVIDER_LABELS = {
  groq: "AI Roast · Groq",
  gemini: "AI Roast · Gemini",
  claude: "AI Roast · Claude",
  smart: "Smart Roast",
};

const Roast = () => {
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [roastResult, setRoastResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorInfo, setErrorInfo] = useState(null);
  const [providerLabel, setProviderLabel] = useState("");
  const [serverStatus, setServerStatus] = useState(null);
  const [lastCode, setLastCode] = useState("");
  const [history, setHistory] = useState(loadHistory);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  const refreshStatus = () => {
    fetchApiStatus().then(setServerStatus).catch(() => {});
  };

  useEffect(() => {
    refreshStatus();
  }, []);

  const aiReady =
    serverStatus?.serverConfigured || hasStoredApiKey();

  const handleRoast = async (code) => {
    setIsLoading(true);
    setErrorInfo(null);
    setRoastResult("");
    setProviderLabel("");
    setLastCode(code);

    try {
      const { text, provider } = await callRoastAPI(code, selectedLanguage);
      setRoastResult(text);
      setProviderLabel(PROVIDER_LABELS[provider] || "Roast ready");
      // Save to history
      const updatedHistory = saveToHistory(code, text, selectedLanguage);
      setHistory(updatedHistory);
    } catch (err) {
      setErrorInfo(formatApiError(err?.message || "Something went wrong."));
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteEntry = (id) => {
    setHistory(deleteHistoryEntry(id));
    if (expandedId === id) setExpandedId(null);
  };

  const handleClearHistory = () => {
    if (confirm("Delete all roast history?")) {
      setHistory(clearHistory());
      setExpandedId(null);
    }
  };

  return (
    <div className="roast-page">
      <header className="roast-page-header">
        <h1>Code Roaster</h1>
        <p>Paste your code, get roasted, learn something.</p>
      </header>

      <AiSetup
        serverStatus={serverStatus}
        onKeysSaved={() => {
          refreshStatus();
        }}
      />

      <div className="roast-workspace">
        <section className="roast-panel roast-panel--input" aria-label="Code input">
          <div className="panel-label">Your code</div>
          <LanguageSelector
            selectedLanguage={selectedLanguage}
            onLanguageChange={setSelectedLanguage}
          />
          <CodeEditor onSubmit={handleRoast} isLoading={isLoading} />
        </section>

        <section className="roast-panel roast-panel--output" aria-label="Roast result">
          <div className="panel-label">The roast</div>
          <RoastOutput
            roast={roastResult}
            isLoading={isLoading}
            errorInfo={errorInfo}
            providerLabel={providerLabel}
            aiReady={aiReady}
            roastLanguage={selectedLanguage}
            onTryDemo={() => lastCode && handleRoast(lastCode)}
          />
        </section>
      </div>

      {/* Roast History Section */}
      <section className="roast-history-section">
        <button
          type="button"
          className="history-toggle"
          onClick={() => setHistoryOpen(!historyOpen)}
        >
          <span className="history-toggle__icon">{historyOpen ? "▼" : "▶"}</span>
          <span className="history-toggle__label">Roast History</span>
          <span className="history-toggle__count">{history.length}</span>
        </button>

        {historyOpen && (
          <div className="history-content">
            {history.length === 0 ? (
              <p className="history-empty">
                No roasts yet. Roast some code to start building your history.
              </p>
            ) : (
              <>
                <div className="history-actions">
                  <button
                    type="button"
                    className="btn-secondary btn-sm"
                    onClick={handleClearHistory}
                  >
                    Clear all
                  </button>
                </div>
                <div className="history-list">
                  {history.map((entry) => (
                    <div
                      key={entry.id}
                      className={`history-card ${expandedId === entry.id ? "history-card--expanded" : ""}`}
                    >
                      <div
                        className="history-card__header"
                        onClick={() =>
                          setExpandedId(expandedId === entry.id ? null : entry.id)
                        }
                      >
                        <span className="history-card__lang">{entry.language}</span>
                        <span className="history-card__date">{entry.date}</span>
                        <button
                          type="button"
                          className="history-card__delete"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteEntry(entry.id);
                          }}
                          title="Delete"
                        >
                          ×
                        </button>
                      </div>
                      <pre className="history-card__code">{entry.codeSnippet}</pre>
                      {expandedId === entry.id && (
                        <div className="history-card__roast">
                          <pre>{entry.roast}</pre>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default Roast;
