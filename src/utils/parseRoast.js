import { getLanguageConfig } from "./roastLanguages.js";

export function parseRoastSections(text, language = "English") {
  const cfg = getLanguageConfig(language);
  const extra = cfg.parseExtra ? `|${cfg.parseExtra}` : "";

  const sections = {
    funnyRoast: "",
    seriousBugs: "",
    improvementTips: "",
    codeImprovement: "",
  };

  if (!text?.trim()) return sections;

  // Match FUNNY ROAST section (stops at SERIOUS BUGS or other headers)
  const funnyRe = new RegExp(
    `(?:FUNNY ROAST|ROAST${extra})\\s*:?\\s*([\\s\\S]*?)(?=(?:SERIOUS BUGS|BUGS\\s*:|IMPROVEMENT TIPS|TIPS\\s*:|CODE IMPROVEMENT)|$)`,
    "i",
  );

  // Match SERIOUS BUGS section (stops at IMPROVEMENT TIPS or CODE IMPROVEMENT)
  const bugsRe = new RegExp(
    `(?:SERIOUS BUGS|BUGS)\\s*:?\\s*([\\s\\S]*?)(?=(?:IMPROVEMENT TIPS|TIPS\\s*:|CODE IMPROVEMENT)|$)`,
    "i",
  );

  // Match IMPROVEMENT TIPS section (stops at CODE IMPROVEMENT)
  const tipsRe = new RegExp(
    `(?:IMPROVEMENT TIPS|TIPS)\\s*:?\\s*([\\s\\S]*?)(?=(?:CODE IMPROVEMENT)|$)`,
    "i",
  );

  // Match CODE IMPROVEMENT section (goes to end)
  const improvementRe = new RegExp(
    `(?:CODE IMPROVEMENT)\\s*:?\\s*([\\s\\S]*?)$`,
    "i",
  );

  const funnyMatch = text.match(funnyRe);
  const bugsMatch = text.match(bugsRe);
  const tipsMatch = text.match(tipsRe);
  const improvementMatch = text.match(improvementRe);

  if (funnyMatch) sections.funnyRoast = funnyMatch[1].trim();
  if (bugsMatch) sections.seriousBugs = bugsMatch[1].trim();
  if (tipsMatch) sections.improvementTips = tipsMatch[1].trim();
  if (improvementMatch) sections.codeImprovement = improvementMatch[1].trim();

  // Fallback: if nothing parsed, treat entire text as roast
  if (!sections.funnyRoast && !sections.seriousBugs && !sections.improvementTips && !sections.codeImprovement && text.trim()) {
    sections.funnyRoast = text.trim();
  }

  return sections;
}

export function formatRoastBody(text) {
  if (!text?.trim()) return [];

  const lines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const items = [];
  for (const line of lines) {
    const bullet = line.match(/^[-•*]\s+(.*)/);
    if (bullet) {
      items.push({ type: "bullet", text: bullet[1] });
    } else {
      items.push({ type: "para", text: line });
    }
  }

  return items.length ? items : [{ type: "para", text: text.trim() }];
}

export function getRoastLabels(language) {
  return getLanguageConfig(language).labels;
}
