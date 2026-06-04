import { useState } from "react";
import { parseRoastSections, getRoastLabels } from "../utils/parseRoast";
import RoastBody from "./RoastBody";

const LOADING_MESSAGES = [
  "Analyzing your code...",
  "Running AI analysis...",
  "Checking for bugs and issues...",
  "Preparing your roast...",
];

const RoastOutput = ({
  roast,
  isLoading,
  errorInfo,
  providerLabel,
  aiReady,
  roastLanguage = "English",
  onTryDemo,
}) => {
  const [loadingIdx] = useState(
    () => Math.floor(Math.random() * LOADING_MESSAGES.length)
  );

  if (isLoading) {
    return (
      <div className="roast-output roast-output--loading">
        <div className="loading-spinner" />
        <p>{LOADING_MESSAGES[loadingIdx]}</p>
      </div>
    );
  }

  if (errorInfo && !roast) {
    return (
      <div className="roast-output roast-output--error">
        <h3>{errorInfo.title}</h3>
        <p>{errorInfo.message}</p>
        {errorInfo.steps?.length > 0 && (
          <ol className="error-steps">
            {errorInfo.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
        {errorInfo.canTryDemo && onTryDemo && (
          <button type="button" className="btn-secondary" onClick={onTryDemo}>
            Try again
          </button>
        )}
      </div>
    );
  }

  if (!roast) {
    return (
      <div className="roast-output roast-output--empty">
        <div className="empty-icon" aria-hidden>
          {"</>"}
        </div>
        <h3>No roast yet</h3>
        <p>
          {aiReady
            ? "Paste your code on the left and click 'Roast my code' to get started."
            : "Set up your API key above, then paste some code to analyze."}
        </p>
      </div>
    );
  }

  const parsed = parseRoastSections(roast, roastLanguage);
  const labels = getRoastLabels(roastLanguage);
  const isSmart = providerLabel?.includes("Smart");

  return (
    <div className="roast-output roast-output--result">
      {providerLabel && (
        <span
          className={`provider-badge ${isSmart ? "provider-badge--smart" : "provider-badge--ai"}`}
        >
          {providerLabel}
        </span>
      )}

      {parsed.funnyRoast && (
        <article className="roast-block roast-block--funny">
          <h3>{labels.roast}</h3>
          <RoastBody text={parsed.funnyRoast} />
        </article>
      )}

      {parsed.seriousBugs && (
        <article className="roast-block roast-block--bugs">
          <h3>{labels.bugs}</h3>
          <RoastBody text={parsed.seriousBugs} />
        </article>
      )}

      {parsed.improvementTips && (
        <article className="roast-block roast-block--tips">
          <h3>{labels.tips}</h3>
          <RoastBody text={parsed.improvementTips} />
        </article>
      )}

      {parsed.codeImprovement && (
        <article className="roast-block roast-block--improvement">
          <h3>{labels.improvement}</h3>
          <RoastBody text={parsed.codeImprovement} />
        </article>
      )}

      <footer className="roast-output-footer">
        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            if (navigator.clipboard) {
              navigator.clipboard.writeText(roast);
              alert("Copied to clipboard!");
            }
          }}
        >
          Copy to clipboard
        </button>
        <button
          type="button"
          className="btn-secondary btn-export"
          onClick={() => {
            const blob = new Blob([roast], { type: "text/plain" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `roast-${roastLanguage}-${new Date().toISOString().slice(0, 10)}.txt`;
            a.click();
            URL.revokeObjectURL(url);
          }}
        >
          Export .txt
        </button>
      </footer>
    </div>
  );
};

export default RoastOutput;
