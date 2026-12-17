const BASE_KEY = "algopath-progress-v2";

const emptyProgress = { solvedProblemIds: [], bookmarkedProblemIds: [], attempts: [] };
function getScope() {
  try { const user = JSON.parse(localStorage.getItem("algopath-user") || "null"); return user?.email ? user.email.toLowerCase() : "guest"; } catch { return "guest"; }
}
function getKey() { return `${BASE_KEY}:${getScope()}`; }
export function loadProgress() {
  try { const stored = localStorage.getItem(getKey()); return stored ? { ...emptyProgress, ...JSON.parse(stored) } : { ...emptyProgress }; }
  catch { return { ...emptyProgress }; }
}
export function saveProgress(progress) { localStorage.setItem(getKey(), JSON.stringify(progress)); if (typeof window !== "undefined") window.dispatchEvent(new Event("algopath-progress-updated")); }
export function updateProgress(updater) { const next = updater(loadProgress()); saveProgress(next); return next; }
export function toggleBookmark(problemId) { return updateProgress(current => ({ ...current, bookmarkedProblemIds: current.bookmarkedProblemIds.includes(problemId) ? current.bookmarkedProblemIds.filter(id => id !== problemId) : [...current.bookmarkedProblemIds, problemId] })); }
export function markSolved(problemId) { return updateProgress(current => ({ ...current, solvedProblemIds: current.solvedProblemIds.includes(problemId) ? current.solvedProblemIds : [...current.solvedProblemIds, problemId] })); }
export function recordAttempt(attempt) { return updateProgress(current => ({ ...current, attempts: [{ ...attempt, date: new Date().toISOString() }, ...current.attempts].slice(0, 100) })); }
