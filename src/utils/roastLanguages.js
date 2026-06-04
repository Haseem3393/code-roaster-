export const LANGUAGE_CONFIG = {
  Tamil: {
    strict:
      "Write 100% in Tamil. Tanglish tech words OK (function, variable). No English sentences. No Telugu/Hindi.",
    tone: "Natural spoken Tamil — casual and insightful. Comedy + professional analysis.",
    labels: {
      roast: "Roast",
      bugs: "Bugs",
      tips: "Tips",
      improvement: "Improvement",
      subtitle: "",
    },
    noBugs: "No serious bugs found — logic looks safe.",
    parseExtra: "பசங்க|காமெடி|ரோஸ்ட்",
  },
  Telugu: {
    strict:
      "Write 100% in Telugu script (తెలుగు). No English sentences. No Tamil. Code names can stay English.",
    tone: "Natural spoken Telugu — casual and insightful. Comedy + professional analysis.",
    labels: {
      roast: "Roast",
      bugs: "Bugs",
      tips: "Tips",
      improvement: "Improvement",
      subtitle: "",
    },
    noBugs: "No serious bugs found — logic looks safe.",
    parseExtra: "రోస్ట్|కామెడీ",
  },
  Kannada: {
    strict:
      "Write 100% in Kannada script (ಕನ್ನಡ). No English sentences. Code names can stay English.",
    tone: "Natural spoken Kannada — casual and insightful. Comedy + professional analysis.",
    labels: {
      roast: "Roast",
      bugs: "Bugs",
      tips: "Tips",
      improvement: "Improvement",
      subtitle: "",
    },
    noBugs: "No serious bugs found — logic looks safe.",
    parseExtra: "ರೋಸ್ಟ್",
  },
  Malayalam: {
    strict:
      "Write 100% in Malayalam script (മലയാളം). No English sentences. Code names can stay English.",
    tone: "Natural spoken Malayalam — casual and insightful. Comedy + professional analysis.",
    labels: {
      roast: "Roast",
      bugs: "Bugs",
      tips: "Tips",
      improvement: "Improvement",
      subtitle: "",
    },
    noBugs: "No serious bugs found — logic looks safe.",
    parseExtra: "റോസ്റ്റ്",
  },
  Hindi: {
    strict:
      "Write 100% in Hindi (Devanagari). No English sentences. Code names can stay English.",
    tone: "Natural spoken Hindi — casual and insightful. Comedy + professional analysis.",
    labels: {
      roast: "Roast",
      bugs: "Bugs",
      tips: "Tips",
      improvement: "Improvement",
      subtitle: "",
    },
    noBugs: "No serious bugs found — logic looks safe.",
    parseExtra: "रोस्ट|कॉमेडी",
  },
  English: {
    strict: "Write 100% in English only. No Tamil, Telugu, or other languages.",
    tone: "Casual but insightful. Comedy roast + professional analysis + clear fixes.",
    labels: {
      roast: "Roast",
      bugs: "Bugs",
      tips: "Tips",
      improvement: "Improvement",
      subtitle: "",
    },
    noBugs: "No serious bugs found — logic looks safe.",
    parseExtra: "",
  },
  Spanish: {
    strict: "Write 100% in Spanish only. No English except code identifiers.",
    tone: "Casual mentor. Comedy + clear professional explanation.",
    labels: {
      roast: "Roast",
      bugs: "Bugs",
      tips: "Consejos",
      improvement: "Mejora",
      subtitle: "",
    },
    noBugs: "Sin bugs serios — la lógica está bien.",
    parseExtra: "ROAST|COMEDIA",
  },
  French: {
    strict: "Write 100% in French only. No English except code identifiers.",
    tone: "Ami proche + mentor. Comédie + explication professionnelle.",
    labels: {
      roast: "Roast",
      bugs: "Bugs",
      tips: "Conseils",
      improvement: "Amélioration",
      subtitle: "",
    },
    noBugs: "Pas de bugs sérieux — la logique est ok.",
    parseExtra: "ROAST|COMÉDIE",
  },
  Italian: {
    strict: "Write 100% in Italian only.",
    tone: "Amico + mentor. Commedia + spiegazione professionale.",
    labels: {
      roast: "Roast",
      bugs: "Bug",
      tips: "Consigli",
      improvement: "Miglioramento",
      subtitle: "",
    },
    noBugs: "Nessun bug serio — la logica va bene.",
    parseExtra: "ROAST|COMMEDIA",
  },
  Portuguese: {
    strict: "Write 100% in Portuguese only.",
    tone: "Amigo + mentor. Comédia + explicação profissional.",
    labels: {
      roast: "Roast",
      bugs: "Bugs",
      tips: "Dicas",
      improvement: "Melhoria",
      subtitle: "",
    },
    noBugs: "Sem bugs sérios — a lógica está ok.",
    parseExtra: "ROAST|COMÉDIA",
  },
  German: {
    strict: "Write 100% in German only.",
    tone: "Freund + Mentor. Comedy + professionelle Erklärung.",
    labels: {
      roast: "Roast",
      bugs: "Bugs",
      tips: "Tipps",
      improvement: "Verbesserung",
      subtitle: "",
    },
    noBugs: "Keine ernsten Bugs — Logik sieht gut aus.",
    parseExtra: "ROAST|KOMÖDIE",
  },
  Russian: {
    strict: "Write 100% in Russian only (Cyrillic).",
    tone: "Друг + наставник. Комедия + профессиональное объяснение.",
    labels: {
      roast: "Roast",
      bugs: "Баги",
      tips: "Советы",
      improvement: "Улучшение",
      subtitle: "",
    },
    noBugs: "Серьёзных багов нет — логика в порядке.",
    parseExtra: "РОСТ|КОМЕД",
  },
  Japanese: {
    strict: "Write 100% in Japanese only (日本語).",
    tone: "友達 + メンター。コメディ + プロの説明。",
    labels: {
      roast: "Roast",
      bugs: "バグ",
      tips: "Tips",
      improvement: "改善",
      subtitle: "",
    },
    noBugs: "深刻なバグなし — ロジックは問題なし。",
    parseExtra: "ロースト",
  },
  Chinese: {
    strict: "Write 100% in Simplified Chinese only (简体中文).",
    tone: "朋友 + 导师。喜剧 + 专业讲解。",
    labels: {
      roast: "Roast",
      bugs: "Bug",
      tips: "建议",
      improvement: "改进",
      subtitle: "",
    },
    noBugs: "没有严重 bug — 逻辑没问题。",
    parseExtra: "吐槽| roast",
  },
};

export function getLanguageConfig(language) {
  return LANGUAGE_CONFIG[language] || LANGUAGE_CONFIG.English;
}

export function isIndianLanguage(language) {
  return ["Tamil", "Telugu", "Kannada", "Malayalam", "Hindi"].includes(language);
}
