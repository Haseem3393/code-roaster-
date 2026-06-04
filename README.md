# Code Roaster 🔥

Paste code, pick a language, get roasted by AI.

## Free API key (recommended) — Google Gemini

Anthropic Claude needs **paid credits**. For free roasts use **Google Gemini**:

### Steps

1. Open **[aistudio.google.com/apikey](https://aistudio.google.com/apikey)** (Google account login)
2. Click **Create API key**
3. Copy the key (`AIzaSy...`)
4. In project folder, edit `.env`:

```env
GEMINI_API_KEY=AIzaSy-your-key-here
AI_PROVIDER=gemini
```

5. Restart dev server:

```bash
npm run dev
```

6. Go to `/roast` — roast should work **without** yellow "Demo" banner.

### Limits

- Free tier has daily rate limits (enough for personal use)
- If limit hit, wait or try again tomorrow
- Optional paid: Anthropic `CLAUDE_API_KEY` + credits

## Paid option — Claude (Anthropic)

```env
CLAUDE_API_KEY=sk-ant-api03-...
AI_PROVIDER=claude
```

Credits: [console.anthropic.com/settings/billing](https://console.anthropic.com/settings/billing)

## Scripts

- `npm run dev` — dev server + `/api/roast` proxy
- `npm run build` — production build
- `npm run lint` — ESLint

## Provider priority

| `.env` | Uses |
|--------|------|
| `AI_PROVIDER=gemini` | Gemini |
| `AI_PROVIDER=claude` | Claude |
| Only `GEMINI_API_KEY` | Gemini (auto) |
| Only `CLAUDE_API_KEY` | Claude (auto) |
