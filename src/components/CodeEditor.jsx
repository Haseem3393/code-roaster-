import { useState } from "react";

function getCodeStats(code) {
  if (!code.trim()) return null;
  const lines = code.split("\n").length;
  const chars = code.length;
  const functions = (code.match(/\bfunction\s+\w+|\bconst\s+\w+\s*=.*=>|\basync\s+function|\bclass\s+\w+/g) || []).length;
  const variables = (code.match(/\b(const|let|var)\s+\w+/g) || []).length;
  const comments = (code.match(/\/\/.*$|\/\*[\s\S]*?\*\/|#[^!].*$/gm) || []).length;
  const blankLines = code.split("\n").filter((l) => !l.trim()).length;
  return { lines, chars, functions, variables, comments, blankLines };
}

const CodeEditor = ({ onSubmit, isLoading }) => {
  const [code, setCode] = useState("");

  const handleSubmit = () => {
    if (!code.trim()) return;
    onSubmit(code);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const stats = getCodeStats(code);

  return (
    <div className="code-editor">
      <textarea
        className="code-editor__textarea"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="// Paste your code here..."
        spellCheck={false}
      />

      {stats && (
        <div className="code-stats">
          <span className="code-stats__item">{stats.lines} lines</span>
          <span className="code-stats__sep">·</span>
          <span className="code-stats__item">{stats.chars} chars</span>
          <span className="code-stats__sep">·</span>
          <span className="code-stats__item">{stats.functions} fn</span>
          <span className="code-stats__sep">·</span>
          <span className="code-stats__item">{stats.variables} vars</span>
          <span className="code-stats__sep">·</span>
          <span className="code-stats__item">{stats.comments} comments</span>
        </div>
      )}

      <div className="code-editor__actions">
        <button
          type="button"
          className="btn-primary"
          onClick={handleSubmit}
          disabled={isLoading || !code.trim()}
        >
          {isLoading ? "Analyzing..." : "Roast my code"}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setCode("")}
          disabled={isLoading}
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default CodeEditor;
