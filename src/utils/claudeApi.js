import { getStoredApiKeys } from "./apiKeys";

const API_ROUTE = "/api/roast";

export const callRoastAPI = async (code, language) => {
  const storedKeys = getStoredApiKeys();

  const response = await fetch(API_ROUTE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      code,
      language,
      groqApiKey: storedKeys.groqApiKey || undefined,
      geminiApiKey: storedKeys.geminiApiKey || undefined,
    }),
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    // ignore non-JSON bodies
  }

  if (!response.ok) {
    throw new Error(data?.error || `API Error: ${response.status}`);
  }

  if (!data?.text) {
    throw new Error("Unexpected API response format.");
  }

  return data;
};

export const fetchApiStatus = async () => {
  const response = await fetch("/api/status");
  if (!response.ok) return null;
  return response.json();
};

/** @deprecated use callRoastAPI */
export const callClaudeAPI = async (code, language) => {
  const data = await callRoastAPI(code, language);
  return data.text;
};
