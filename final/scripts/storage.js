// localStorage helpers: saved scores and the teacher's filter choices.

const SCORES_KEY = "classpulse-scores";
const FILTERS_KEY = "classpulse-filters";

export function getSavedScores() {
  return JSON.parse(localStorage.getItem(SCORES_KEY)) || [];
}

export function saveScore(record) {
  const saved = getSavedScores();
  // Do not save the same submission twice (for example, if the page is refreshed).
  if (saved.some((item) => item.timestamp === record.timestamp)) return false;
  saved.push(record);
  localStorage.setItem(SCORES_KEY, JSON.stringify(saved));
  return true;
}

export function getFilters() {
  return JSON.parse(localStorage.getItem(FILTERS_KEY)) || { className: "all", subject: "all", attentionOnly: false };
}

export function saveFilters(filters) {
  localStorage.setItem(FILTERS_KEY, JSON.stringify(filters));
}
