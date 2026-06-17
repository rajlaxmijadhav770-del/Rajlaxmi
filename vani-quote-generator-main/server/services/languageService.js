export const SUPPORTED_LANGUAGES = ["en", "hi", "mr", "es", "fr"];
export const DEFAULT_LANGUAGES = ["en", "hi", "mr"];

export const validateLanguages = (langs) => {
  if (!Array.isArray(langs) || langs.length === 0) return DEFAULT_LANGUAGES;
  return langs.filter(l => SUPPORTED_LANGUAGES.includes(l));
};
