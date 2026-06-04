import { loadEnv } from "vite";
import {
  ROAST_SYSTEM_PROMPT,
  buildRoastPrompt,
  generateLocalRoast,
  validateGeminiKey,
  validateGroqKey,
  pickApiKeys,
} from "./roast-shared.js";

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";
const DEFAULT_GROQ_MODEL = "llama-3.3-70b-versatile";
const DEFAULT_GEMINI_MODELS = [
  "gemini-2.0-flash",
  "gemini-2.0-flash-lite",
  "gemini-1.5-flash",
];
const DEFAULT_CLAUDE_MODEL = "claude-sonnet-4-6";

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

function getBaseConfig(env) {
  return {
    explicit: env.AI_PROVIDER?.toLowerCase() || "auto",
    groqModel: env.GROQ_MODEL || DEFAULT_GROQ_MODEL,
    geminiModels: (env.GEMINI_MODEL || DEFAULT_GEMINI_MODELS[0])
      .split(",")
      .map((m) => m.trim())
      .filter(Boolean),
    claudeModel: env.CLAUDE_MODEL || DEFAULT_CLAUDE_MODEL,
    allowLocal:
      env.LOCAL_ROAST_FALLBACK !== "false" &&
      env.VITE_LOCAL_ROAST_FALLBACK !== "false",
  };
}

function mergeRuntimeConfig(base, env, body = {}) {
  const keys = pickApiKeys(env, body);
  return { ...base, ...keys };
}

function buildProviderChain(config) {
  const chain = [];
  const canGroq = config.groqKey && !validateGroqKey(config.groqKey);
  const canGemini = config.geminiKey && !validateGeminiKey(config.geminiKey);
  const canClaude = Boolean(config.claudeKey);

  const addIf = (name, ok) => {
    if (ok && !chain.includes(name)) chain.push(name);
  };

  if (config.explicit === "local") return [];

  if (config.explicit === "groq") {
    addIf("groq", canGroq);
    return chain;
  }
  if (config.explicit === "gemini") {
    addIf("gemini", canGemini);
    return chain;
  }
  if (config.explicit === "claude") {
    addIf("claude", canClaude);
    return chain;
  }

  addIf("groq", canGroq);
  addIf("gemini", canGemini);
  if (config.explicit === "claude") addIf("claude", canClaude);

  return chain;
}

async function callGroq(apiKey, model, prompt) {
  const keyError = validateGroqKey(apiKey);
  if (keyError) throw new Error(keyError);

  const response = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      max_tokens: 2048,
      temperature: 0.92,
      messages: [
        { role: "system", content: ROAST_SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(
      data?.error?.message || `Groq API error (${response.status})`,
    );
  }

  const text = data?.choices?.[0]?.message?.content;
  if (!text) throw new Error("Unexpected Groq API response.");
  return text;
}

async function callGemini(apiKey, models, prompt) {
  const keyError = validateGeminiKey(apiKey);
  if (keyError) throw new Error(keyError);

  let lastError = "Gemini API failed";

  for (const model of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 2048 },
      }),
    });

    const data = await response.json();

    if (response.ok) {
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
      lastError = "Unexpected Gemini API response.";
      continue;
    }

    lastError =
      data?.error?.message ||
      data?.error?.status ||
      `Gemini ${model}: ${response.status}`;
  }

  throw new Error(lastError);
}

async function callClaude(apiKey, model, prompt) {
  const response = await fetch(ANTHROPIC_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 2048,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
        data?.message ||
        `Anthropic API error (${response.status})`,
    );
  }

  const text = data?.content?.[0]?.text;
  if (!text) throw new Error("Unexpected Claude API response.");
  return text;
}

async function runRoast(config, code, language) {
  const prompt = buildRoastPrompt(code, language || "English");
  const chain = buildProviderChain(config);

  for (const provider of chain) {
    try {
      if (provider === "groq") {
        const text = await callGroq(config.groqKey, config.groqModel, prompt);
        return { text, provider: "groq" };
      }
      if (provider === "gemini") {
        const text = await callGemini(
          config.geminiKey,
          config.geminiModels,
          prompt,
        );
        return { text, provider: "gemini" };
      }
      if (provider === "claude") {
        const text = await callClaude(
          config.claudeKey,
          config.claudeModel,
          prompt,
        );
        return { text, provider: "claude" };
      }
    } catch (err) {
      if (chain.length === 1) throw err;
      // try next provider in chain
    }
  }

  if (config.allowLocal) {
    return {
      text: generateLocalRoast(code, language || "English"),
      provider: "smart",
    };
  }

  throw new Error(
    "No API key. Open 'Free AI key setup' above, paste Groq (gsk_) or Gemini (AIzaSy) key, Save.",
  );
}

function getStatus(config) {
  const chain = buildProviderChain(config);
  const issues = [];

  if (config.geminiKey) {
    const e = validateGeminiKey(config.geminiKey);
    if (e) issues.push(e);
  }
  if (config.groqKey) {
    const e = validateGroqKey(config.groqKey);
    if (e) issues.push(e);
  }

  const active = chain[0] || "smart";
  const providerLabels = {
    groq: "Groq AI",
    gemini: "Gemini AI",
    claude: "Claude AI",
    smart: "Smart Roast",
  };

  return {
    providers: chain,
    active,
    hasAiKey: chain.length > 0,
    serverConfigured: chain.length > 0,
    providerLabel: providerLabels[active] || "Smart Roast",
    issues,
  };
}

export function roastApiProxy() {
  return {
    name: "roast-api-proxy",
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), "");
      const baseConfig = getBaseConfig(env);

      server.middlewares.use(async (req, res, next) => {
        if (req.method !== "GET" && req.method !== "POST") {
          next();
          return;
        }

        if (req.url === "/api/status" && req.method === "GET") {
          const config = mergeRuntimeConfig(baseConfig, env, {});
          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(getStatus(config)));
          return;
        }

        if (req.url !== "/api/roast" || req.method !== "POST") {
          next();
          return;
        }

        try {
          const body = await readBody(req);
          const { code, language } = body;

          if (!code?.trim()) {
            res.statusCode = 400;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ error: "Code is empty." }));
            return;
          }

          const config = mergeRuntimeConfig(baseConfig, env, body);
          const result = await runRoast(config, code, language);

          res.statusCode = 200;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(result));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(
            JSON.stringify({
              error: err?.message || "Server error while roasting.",
            }),
          );
        }
      });
    },
  };
}
