
const LanguageSelector = ({ selectedLanguage, onLanguageChange }) => {
  const languages = [
    "Tamil",
    "Telugu",
    "Kannada",
    "Malayalam",
    "Hindi",
    "English",
    "Spanish",
    "French",
    "Italian",
    "Portuguese",
    "German",
    "Russian",
    "Japanese",
    "Chinese",
  ];

  return (
    <div className="language-selector">
      <label htmlFor="language-select">Language</label>
      <select
        id="language-select"
        value={selectedLanguage}
        onChange={(e) => onLanguageChange(e.target.value)}
        className="language-dropdown"
      >
        {languages.map((lang) => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;
