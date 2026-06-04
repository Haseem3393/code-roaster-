const STORAGE = {
  groq: "code-roaster-groq-key",
  gemini: "code-roaster-gemini-key",
};

export function getStoredApiKeys() {
  try {
    return {
      groqApiKey: sessionStorage.getItem(STORAGE.groq) || "",
      geminiApiKey: sessionStorage.getItem(STORAGE.gemini) || "",
    };
  } catch {
    return { groqApiKey: "", geminiApiKey: "" };
  }
}

export function saveGroqKey(key) {
  const trimmed = key.trim();
  if (trimmed) sessionStorage.setItem(STORAGE.groq, trimmed);
  else sessionStorage.removeItem(STORAGE.groq);
}

export function saveGeminiKey(key) {
  const trimmed = key.trim();
  if (trimmed) sessionStorage.setItem(STORAGE.gemini, trimmed);
  else sessionStorage.removeItem(STORAGE.gemini);
}

export function hasStoredApiKey() {
  const { groqApiKey, geminiApiKey } = getStoredApiKeys();
  return Boolean(groqApiKey || geminiApiKey);
}
