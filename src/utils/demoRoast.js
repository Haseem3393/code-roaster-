export const isBillingOrQuotaError = (message = "") => {
  const lower = message.toLowerCase();
  return (
    lower.includes("credit balance") ||
    lower.includes("billing") ||
    lower.includes("quota") ||
    lower.includes("insufficient") ||
    lower.includes("rate limit")
  );
};

export const generateDemoRoast = (code, language) => {
  const lineCount = code.trim() ? code.split("\n").length : 0;
  const usesProps = /\bprops\b/.test(code);
  const usesClassName = /className/.test(code);
  const missingSemicolons = !/;\s*$/.test(code.trim()) && lineCount > 0;

  if (language === "Tamil") {
    return `FUNNY ROAST:
Bro, unga code ${lineCount} lines dhan, aana complexity full blockbuster maari! 😭 ${usesProps ? "Props ellam direct use pannuringa — destructuring ku waiting room-la irukku!" : "Props illama component render pannuringa pola! 😂"}
${usesClassName ? "className string hard-code pannirukinga — Tailwind fan club member confirmed! 🤦‍♂️" : ""}
Who even taught you coding like this da? Demo mode-la roast pannuren — API credits add pannunga, apram real roast varum! 🔥

SERIOUS BUGS:
${lineCount === 0 ? "• Code empty! Paste pannama roast kekkuringa — empty plate ku biriyani order maari!" : usesProps && !code.includes("function") && !code.includes("=>") ? "• props use pannuringa but component signature clear illa — parent-la pass pannura props verify pannunga. Runtime error varalam." : "• Syntax/structure full-a check pannunga — closing tags, brackets match aagutha-nu paarunga."}

IMPROVEMENT TIPS:
• ❌ props.framework, props.language
  ✅ Destructure pannunga: ({ framework, language })
  Meaningful names improve code readability!
• API key credits Anthropic console-la add pannunga.
• .env file-la VITE_CLAUDE_API_KEY correct-a irukka-nu confirm pannunga.

CODE IMPROVEMENT:
❌ Before:
function a(x, y) {
  return x + y;
}

✅ Standard Way:
function calculateTotal(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

• The function name clearly describes its purpose
• The parameter names are meaningful
• Readability and maintainability are improved`;
  }

  return `FUNNY ROAST:
Bro, your code is only ${lineCount} lines but it's giving main-character energy! 😭 ${usesProps ? "You're using props like they're free samples at a mall — destructure them already! 😂" : "No props in sight — are we building components or abstract art? 🤦‍♂️"}
${usesClassName ? "Hardcoded className detected — someone's afraid of CSS modules! Looking at this code, it feels like you fell asleep on the keyboard while typing. 😂" : ""}
This is a DEMO roast because API credits ran out. Top up at console.anthropic.com for the real burn! 🔥

SERIOUS BUGS:
${lineCount === 0 ? "• You submitted empty code. That's like asking for a roast with no meat." : usesProps ? "• If you use props, make sure the parent actually passes them and types match. Missing props can cause runtime crashes." : "• Review JSX structure — unclosed tags and mismatched braces are common gotchas that break the entire app."}
${missingSemicolons ? "• Inconsistent semicolon usage — this can cause subtle bugs in edge cases. Pick a style and stick with it." : ""}

IMPROVEMENT TIPS:
• ❌ props.framework, props.language
  ✅ Destructure: ({ framework, language })
  Meaningful names improve code readability because teammates can understand without guessing!
• Add credits at https://console.anthropic.com/settings/billing
• Set VITE_CLAUDE_API_KEY in your .env file and restart the dev server.

CODE IMPROVEMENT:
❌ Before:
function abc(a, b) {
  return a + b;
}

✅ Standard Way:
function calculateTotal(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

• The function name clearly describes its purpose
• The parameter names are meaningful
• Readability and maintainability are improved`;
};
