import { getLanguageConfig } from "./src/utils/roastLanguages.js";

export const ROAST_SYSTEM_PROMPT = `You are a senior developer who is also the user's close friend — hilarious comedy roast + serious bug hunter + patient mentor.

CRITICAL: The user picks ONE output language. You MUST write the entire response body in that language only.
- Section headers stay exactly: FUNNY ROAST: / SERIOUS BUGS: / IMPROVEMENT TIPS: / CODE IMPROVEMENT:
- Everything under each header = ONLY the chosen language.
- Never mix languages in one reply unless the chosen language allows Tanglish (Tamil only).
- Code identifiers (function names, variables) may stay as in source code.

Formula: hilarious roast (tease their actual code) + clear bug report + practical tips + show the improved version of their code.`;

export function buildRoastPrompt(code, language) {
  const cfg = getLanguageConfig(language);

  return `OUTPUT LANGUAGE: ${language}
${cfg.strict}

Tone for ${language}: ${cfg.tone}

Respond EXACTLY in this format (headers in English, body in ${language} ONLY):

FUNNY ROAST:
[3-5 short paragraphs in ${language} ONLY. Be HILARIOUS — tease specific things in their code like a close friend would. Examples of the comedy style:
 - "Bro, why did you name the function like this? Didn't you find any better name? 😭"
 - "Who even taught you coding like this da? 🤦‍♂️"
 - "Looking at this variable name, it feels like you fell asleep on the keyboard while typing. 😂"
Be fun and entertaining, but ALSO point out the actual issue (bad naming, messy structure, no comments, etc).
Use emojis sparingly for comedy effect. Each paragraph should reference something SPECIFIC from their code.]

SERIOUS BUGS:
[Real bugs explained CLEARLY in ${language}. For each bug:
 - Mention the EXACT line or area: "In this code, on line X, _____ is causing the issue."
 - Explain WHY it's a problem: "There is no null check here, which may lead to a runtime error."
 - Examples: "This loop condition is incorrect, which could result in an infinite loop."
Don't just name the bug — explain why it matters.
Use bullet points (• prefix). If none found, write: "${cfg.noBugs}"]

IMPROVEMENT TIPS:
[3-5 concrete tips in ${language} with EXAMPLES. For naming tips, show bad vs good:
 ❌ data1, abc, temp123
 ✅ userData, studentList, totalPrice
Explain WHY: "Meaningful names improve code readability because your teammates and future-self can understand the code without guessing."
Each tip should be practical and specific to their code.]

CODE IMPROVEMENT:
[Pick the weakest part of their code and show a before/after comparison in ${language}.
Format:
❌ Before:
(show their original code snippet)

✅ Standard Way:
(show the improved, professional version)

Then explain the reason:
- The function name clearly describes its purpose
- The parameter names are meaningful
- Readability and maintainability are improved
Choose the most impactful improvement — naming, structure, error handling, etc.]

Code:
\`\`\`
${code}
\`\`\`

FINAL CHECK: Every sentence must be in ${language}. Headers stay English.`;
}

function analyzeCode(code) {
  const lines = code.split("\n");
  const lineCount = lines.filter((l) => l.trim()).length;
  const findings = [];

  if (!code.trim()) findings.push({ type: "empty", severity: "high" });
  if (/console\.log/.test(code))
    findings.push({ type: "console_log", severity: "low" });
  if (/\bvar\b/.test(code)) findings.push({ type: "var_keyword", severity: "med" });
  if (/==[^=]/.test(code) && !/===/.test(code))
    findings.push({ type: "loose_equality", severity: "med" });
  if (/props\./.test(code) && !/function\s+\w+\s*\(\s*\{/.test(code))
    findings.push({ type: "props_dot", severity: "low" });
  if (/className=/.test(code))
    findings.push({ type: "classname", severity: "info" });
  if (/onClick=\{/.test(code) && !/aria-|role=/.test(code))
    findings.push({ type: "a11y_click", severity: "low" });
  if (/useState/.test(code) && !/useEffect/.test(code) && /fetch|axios/.test(code))
    findings.push({ type: "fetch_no_effect", severity: "med" });
  if (/dangerouslySetInnerHTML/.test(code))
    findings.push({ type: "xss_risk", severity: "high" });
  if (/eval\s*\(/.test(code))
    findings.push({ type: "eval", severity: "high" });
  if (/[஀-௿]/.test(code))
    findings.push({ type: "tamil_ui", severity: "info" });
  if (/export\s+default/.test(code))
    findings.push({ type: "default_export", severity: "info" });
  if (/\basync\b/.test(code) && !/await/.test(code))
    findings.push({ type: "async_no_await", severity: "med" });
  if (/\.map\s*\(/.test(code) && !/key=/.test(code))
    findings.push({ type: "missing_key", severity: "med" });
  if (/TODO|FIXME|HACK/i.test(code))
    findings.push({ type: "todo_comment", severity: "low" });
  if (/password|secret|api[_-]?key/i.test(code) && /=/.test(code))
    findings.push({ type: "hardcoded_secret", severity: "high" });
  if (/\bfunction\s+[a-z]\s*\(/i.test(code))
    findings.push({ type: "bad_name", severity: "low" });
  if (/idk|don't know|no idea/i.test(code))
    findings.push({ type: "lazy_comment", severity: "low" });

  const openBraces = (code.match(/\{/g) || []).length;
  const closeBraces = (code.match(/\}/g) || []).length;
  if (openBraces !== closeBraces)
    findings.push({ type: "brace_mismatch", severity: "high" });

  return { lineCount, findings };
}

function tamilRoast(analysis) {
  const { lineCount, findings } = analysis;
  const jokes = [];
  const bugs = [];
  const tips = [];
  const improvement = [];

  if (findings.some((f) => f.type === "empty")) {
    return {
      funny:
        "Machan, code empty-a irukku! Roast panna onnum illa — munnadi code paste pannu da, apram vaaren. 😄",
      bugs: "Ippo serious bug onnum illa — code-e paste pannala!",
      tips: "Left side-la code paste pannitu 'Roast my code' click pannu.",
      improvement: "Code paste pannu — apram un code-a professional level ku upgrade pannuven!",
    };
  }

  jokes.push(
    `Bro, ${lineCount} lines code — simple-a irukku, aana naming & comments paathaa comedy da! 😭`,
  );

  for (const f of findings) {
    switch (f.type) {
      case "bad_name":
        jokes.push(
          "Ennada machan, function name `a` nu ippadi poattu irukka — unakku vera name kidaikka illaya da? 😭\n\nBro, keyboard-la thookkam poattu type pannathu maari irukku. Professional level-la descriptive names venum — team-la vera developer paathaa puriyum, interview-la nalla impression!",
        );
        tips.push(
          "\u274c a, b, x, data1\n\u2705 calculateTotal, userName, isActive\n\nMeaningful names use pannu — code padikura ellarukkum puriyum!",
        );
        improvement.push(
          "\u274c Before:\nfunction a(x, y) {\n  return x + y;\n}\n\n\u2705 Standard Way:\nfunction calculateTotal(firstNumber, secondNumber) {\n  return firstNumber + secondNumber;\n}\n\n\u2022 Function name clearly describes its purpose\n\u2022 Parameter names are meaningful\n\u2022 Readability and maintainability improved",
        );
        break;
      case "lazy_comment":
        jokes.push(
          "Comment-la `idk what this does` nu ezhudhirukka — comedy da, aana professional project-la idhu red flag! 🤦‍♂️\n\nFuture-la nee-yae padichaa 'who wrote this' nu kelvi kepaa!",
        );
        tips.push(
          "Comment clear-a vechu: `// input-a double panni +1 return pannum` — simple, clear, pro!",
        );
        break;
      case "console_log":
        jokes.push("console.log irukku — debug ku OK, production-la clients paakuraanga da! 😂");
        tips.push("Ship pannumbodhu console.log remove pannu — pro habit!");
        break;
      case "missing_key":
        bugs.push("• `.map()` la `key` prop illa — React warning varum. `.map((item) => <li>{item}</li>)` \u2192 `.map((item) => <li key={item.id}>{item}</li>)` maari fix pannu.");
        break;
      case "brace_mismatch":
        bugs.push("• { } braces count match aagala — syntax error varalam. Opening braces-um closing braces-um equal-a irukka check pannu.");
        break;
      case "hardcoded_secret":
        bugs.push("• Password/API key code-la hardcode — idhu risky da! .env file use pannu, code-la secret vekkakoodadhu. GitHub-la push panna ellarum paakalam!");
        break;
      default:
        break;
    }
  }

  if (bugs.length === 0) {
    bugs.push(
      "\u2022 Serious bug onnum illa machan — logic simple-a correct-a flow aaguthu. 👍",
    );
  }

  if (tips.length === 0) {
    tips.push("\u274c data1, temp, abc\n\u2705 userData, tempList, processItems\n\nDescriptive names = self-documenting code!");
    tips.push("Return type / input type clear-a document pannu (JSDoc or comment).");
  }

  if (improvement.length === 0) {
    improvement.push(
      "\u274c Before:\nfunction abc(a,b){\n  return a+b;\n}\n\n\u2705 Standard Way:\nfunction calculateSum(firstNumber, secondNumber) {\n  return firstNumber + secondNumber;\n}\n\n\u2022 Function name clearly describes its purpose\n\u2022 Parameter names are meaningful\n\u2022 Readability improved",
    );
  }

  return {
    funny: jokes.join("\n\n"),
    bugs: bugs.join("\n"),
    tips: tips.map((t) => `\u2022 ${t}`).join("\n"),
    improvement: improvement.join("\n\n"),
  };
}

function teluguRoast(analysis) {
  const { lineCount, findings } = analysis;
  const jokes = [];
  const bugs = [];
  const tips = [];
  const improvement = [];

  if (findings.some((f) => f.type === "empty")) {
    return {
      funny:
        "Mama, code empty ga undi! Munde code paste chey, tarvata roast chesta. 😄",
      bugs: "Ippudu serious bugs levu — code eh paste cheyyaledu!",
      tips: "Left side lo code paste chesi 'Roast my code' click chey.",
      improvement: "Code paste chey — tarvata ni code ni professional level ki upgrade chestha!",
    };
  }

  jokes.push(`${lineCount} lines code — simple ga undi, kani naming chusi navvu vastundi! 😭`);

  for (const f of findings) {
    if (f.type === "bad_name") {
      jokes.push(
        "Enti mama, function peru `a` anta pettaava — niku vere peru dorakaleda? 😭\n\nKeyboard meeda padukuni type chesinattu undi! Professional level lo descriptive names must — team lo vere dev chusina ardham avtundi!",
      );
      tips.push("\u274c a, b, x\n\u2705 calculateTotal, userName, isActive\n\nClear names = code chaduvukovadam easy!");
      improvement.push(
        "\u274c Before:\nfunction a(x, y) {\n  return x + y;\n}\n\n\u2705 Standard Way:\nfunction calculateTotal(firstNumber, secondNumber) {\n  return firstNumber + secondNumber;\n}\n\n\u2022 Function name clearly describes its purpose\n\u2022 Parameter names are meaningful\n\u2022 Readability improved",
      );
    }
    if (f.type === "lazy_comment") {
      jokes.push(
        "Comment lo `idk what this does` anta — comedy ae, kani pro project lo idhi red flag! 🤦‍♂️",
      );
      tips.push("Comment clear ga rayi — input em, output em ani cheppu.");
    }
  }

  if (bugs.length === 0) bugs.push("\u2022 Serious bugs levu mama — logic side safe. 👍");
  if (tips.length === 0) tips.push("\u274c data1, temp\n\u2705 userData, tempList\n\nDescriptive names = self-documenting code!");
  if (improvement.length === 0) {
    improvement.push(
      "\u274c Before:\nfunction abc(a,b){\n  return a+b;\n}\n\n\u2705 Standard Way:\nfunction calculateSum(firstNumber, secondNumber) {\n  return firstNumber + secondNumber;\n}\n\n\u2022 Function name clearly describes its purpose\n\u2022 Parameter names are meaningful\n\u2022 Readability improved",
    );
  }

  return {
    funny: jokes.join("\n\n"),
    bugs: bugs.join("\n"),
    tips: tips.map((t) => `\u2022 ${t}`).join("\n"),
    improvement: improvement.join("\n\n"),
  };
}

function hindiRoast(analysis) {
  const { lineCount, findings } = analysis;
  const jokes = [];
  const bugs = [];
  const tips = [];
  const improvement = [];

  if (findings.some((f) => f.type === "empty")) {
    return {
      funny: "Yaar, code khali hai! Pehle code paste kar, phir roast karenge. 😄",
      bugs: "Abhi koi serious bug nahi — code hi nahi hai!",
      tips: "Left side mein code paste karke Roast my code dabao.",
      improvement: "Code paste kar — phir tera code professional level pe le jayenge!",
    };
  }

  jokes.push(`${lineCount} lines — chhota code hai, par naming dekh ke hassi aa gayi! 😭`);

  for (const f of findings) {
    if (f.type === "bad_name") {
      jokes.push(
        "Arre bhai, function ka naam `a` hai? Alphabet khatam ho gaya kya? 😭\n\nBhai keyboard pe so gaya kya type karte waqt? Professional level pe descriptive names zaroori hain — team padhegi, interviewer dekhega, future-you 2 baje code samjhega!",
      );
      tips.push("\u274c a, b, x\n\u2705 calculateTotal, userName, isActive\n\nNaam se kaam samajh aana chahiye!");
      improvement.push(
        "\u274c Before:\nfunction a(x, y) {\n  return x + y;\n}\n\n\u2705 Standard Way:\nfunction calculateTotal(firstNumber, secondNumber) {\n  return firstNumber + secondNumber;\n}\n\n\u2022 Function name clearly describes its purpose\n\u2022 Parameter names are meaningful\n\u2022 Readability improved",
      );
    }
  }

  if (bugs.length === 0) bugs.push("\u2022 Koi serious bug nahi bhai — logic safe hai. 👍");
  if (tips.length === 0) tips.push("\u274c data1, temp\n\u2705 userData, tempList\n\nClear names use kar — code khud baat karega!");
  if (improvement.length === 0) {
    improvement.push(
      "\u274c Before:\nfunction abc(a,b){\n  return a+b;\n}\n\n\u2705 Standard Way:\nfunction calculateSum(firstNumber, secondNumber) {\n  return firstNumber + secondNumber;\n}\n\n\u2022 Function name clearly describes its purpose\n\u2022 Parameter names are meaningful\n\u2022 Readability improved",
    );
  }

  return {
    funny: jokes.join("\n\n"),
    bugs: bugs.join("\n"),
    tips: tips.map((t) => `\u2022 ${t}`).join("\n"),
    improvement: improvement.join("\n\n"),
  };
}

function englishRoast(analysis) {
  const { lineCount, findings } = analysis;
  const jokes = [];
  const bugs = [];
  const tips = [];
  const improvement = [];

  if (findings.some((f) => f.type === "empty")) {
    return {
      funny: "Hey — you sent me nothing to roast! Paste your code first, then we'll talk. 😄",
      bugs: "No bugs because there's no code yet!",
      tips: "Drop your code on the left and hit Roast my code.",
      improvement: "Paste some code first — then I'll show you the professional way to write it!",
    };
  }

  jokes.push(
    `Okay so ${lineCount} lines — not huge, but I see some choices here that made me grin. 😭`,
  );

  for (const f of findings) {
    switch (f.type) {
      case "bad_name":
        jokes.push(
          "Bro, why did you name the function like this? Didn't you find any better name? 😭\n\nFunction name is literally `a` — was the alphabet on strike? Looking at this variable name, it feels like you fell asleep on the keyboard while typing. 😂\n\nAt professional level, names are your first impression — teammates, interviewers, and future-you all read this.",
        );
        tips.push(
          "\u274c data1, abc, temp123\n\u2705 userData, studentList, totalPrice\n\nMeaningful names improve code readability because your teammates and future-self can understand the code without guessing.",
        );
        improvement.push(
          "\u274c Before:\nfunction a(x, y) {\n  return x + y;\n}\n\n\u2705 Standard Way:\nfunction calculateTotal(firstNumber, secondNumber) {\n  return firstNumber + secondNumber;\n}\n\n\u2022 The function name clearly describes its purpose\n\u2022 The parameter names are meaningful\n\u2022 Readability and maintainability are improved",
        );
        break;
      case "lazy_comment":
        jokes.push(
          "The comment says `idk what this does` — who even taught you coding like this da? 🤦‍♂️\n\nIn a professional codebase that's a trust issue. If you don't know what it does, figure it out before commit.",
        );
        tips.push("Replace vague comments with one line: what goes in, what comes out.");
        break;
      case "console_log":
        jokes.push("console.log hanging around — fine for debugging, but your users don't need to see your debug diary! 😂");
        tips.push("Strip debug logs before you ship — pro developers clean up before deploying.");
        break;
      case "missing_key":
        bugs.push("\u2022 In the `.map()` call, there is no `key` prop. This causes React to re-render all list items inefficiently and shows a console warning. Fix: add `key={item.id}` to each element.");
        break;
      case "brace_mismatch":
        bugs.push("\u2022 The opening and closing braces don't match. This will cause a syntax error and the code won't compile. Check each `{` has a matching `}`.");
        break;
      case "hardcoded_secret":
        bugs.push("\u2022 There is a hardcoded password/API key in the code. This is a serious security risk — if pushed to GitHub, anyone can see it. Use environment variables (.env file) instead.");
        break;
      case "loose_equality":
        bugs.push("\u2022 Using `==` instead of `===` can cause unexpected type coercion bugs. For example, `0 == ''` returns `true`. Always use `===` for strict comparison.");
        break;
      case "var_keyword":
        bugs.push("\u2022 `var` keyword is used which has function-level scoping and can cause hoisting bugs. Use `let` or `const` instead for block-level scoping.");
        break;
      default:
        break;
    }
  }

  if (bugs.length === 0) {
    bugs.push("\u2022 No serious bugs here — logic looks fine for what it does. You're good! 👍");
  }

  if (tips.length === 0) {
    tips.push("\u274c data1, temp, abc\n\u2705 userData, tempList, processItems\n\nDescriptive names make code self-documenting!");
    tips.push("Add a one-line doc comment explaining inputs and return value.");
  }

  if (improvement.length === 0) {
    improvement.push(
      "\u274c Before:\nfunction abc(a,b){\n  return a+b;\n}\n\n\u2705 Standard Way:\nfunction calculateSum(firstNumber, secondNumber) {\n  return firstNumber + secondNumber;\n}\n\n\u2022 The function name clearly describes its purpose\n\u2022 The parameter names are meaningful\n\u2022 Readability and maintainability are improved",
    );
  }

  return {
    funny: jokes.join("\n\n"),
    bugs: bugs.join("\n"),
    tips: tips.map((t) => `\u2022 ${t}`).join("\n"),
    improvement: improvement.join("\n\n"),
  };
}

export function generateLocalRoast(code, language) {
  const analysis = analyzeCode(code);
  const cfg = getLanguageConfig(language);

  const roasters = {
    Tamil: tamilRoast,
    Telugu: teluguRoast,
    Hindi: hindiRoast,
    English: englishRoast,
  };

  const roastFn = roasters[language] || englishRoast;
  const r = roastFn(analysis);

  if (!roasters[language] && language !== "English") {
    r.funny =
      `[${language} — connect AI for full ${language} roast]\n\n` + r.funny;
  }

  return `FUNNY ROAST:
${r.funny}

SERIOUS BUGS:
${r.bugs || `\u2022 ${cfg.noBugs}`}

IMPROVEMENT TIPS:
${r.tips}

CODE IMPROVEMENT:
${r.improvement || "Paste more code for a detailed improvement suggestion."}`;
}

export function validateGeminiKey(key) {
  if (!key?.trim()) return null;
  if (!key.startsWith("AIza")) {
    return "Gemini key must start with AIzaSy";
  }
  return null;
}

export function validateGroqKey(key) {
  if (!key?.trim()) return null;
  if (!key.startsWith("gsk_")) {
    return "Groq key must start with gsk_";
  }
  return null;
}

export function pickApiKeys(env, body = {}) {
  return {
    groqKey: (body.groqApiKey || env.GROQ_API_KEY || "").trim(),
    geminiKey: (body.geminiApiKey || env.GEMINI_API_KEY || "").trim(),
    claudeKey: (
      body.claudeApiKey ||
      env.CLAUDE_API_KEY ||
      env.VITE_CLAUDE_API_KEY ||
      ""
    ).trim(),
  };
}
