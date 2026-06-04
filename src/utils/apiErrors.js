import { isBillingOrQuotaError } from "./demoRoast";

export const formatApiError = (message = "") => {
  const lower = message.toLowerCase();

  if (lower.includes("aizasy") || lower.includes("invalid gemini key")) {
    return {
      title: "Gemini key thappu",
      message:
        "Unga GEMINI_API_KEY format wrong. Correct key AIzaSy... maari start aaganum.",
      steps: [
        "aistudio.google.com/apikey → Create API key",
        ".env: GEMINI_API_KEY=AIzaSy... (unga AQ. key use pannadheenga)",
        "npm run dev restart",
      ],
      canTryDemo: true,
    };
  }

  if (lower.includes("gsk_") || lower.includes("groq")) {
    return {
      title: "Groq key thevai",
      message,
      steps: [
        "console.groq.com → free signup → API Keys → Create",
        ".env: GROQ_API_KEY=gsk_... and AI_PROVIDER=groq",
        "npm run dev restart",
      ],
      canTryDemo: true,
    };
  }

  if (
    isBillingOrQuotaError(message) &&
    (lower.includes("anthropic") || lower.includes("claude") || lower.includes("sk-ant"))
  ) {
    return {
      title: "Claude credits thevai (paid)",
      message:
        "Claude API-ku credits thevai. FREE-ku Groq or Gemini use pannunga!",
      steps: [
        "FREE: console.groq.com → GROQ_API_KEY=gsk_...",
        "FREE: aistudio.google.com → GEMINI_API_KEY=AIzaSy...",
        ".env-la AI_PROVIDER=groq (or gemini)",
        "Claude key comment pannunga — credits venam",
      ],
      billingLink: "https://console.groq.com",
      canTryDemo: true,
    };
  }

  if (lower.includes("api key")) {
    return {
      title: "API key set pannala",
      message,
      steps: [
        "FREE Groq: console.groq.com → GROQ_API_KEY=gsk_...",
        "FREE Gemini: aistudio.google.com → GEMINI_API_KEY=AIzaSy...",
        "npm run dev restart",
      ],
      canTryDemo: true,
    };
  }

  return {
    title: "Error",
    message,
    steps: ["npm run dev restart pannunga", "Browser refresh pannunga"],
    canTryDemo: true,
  };
};
