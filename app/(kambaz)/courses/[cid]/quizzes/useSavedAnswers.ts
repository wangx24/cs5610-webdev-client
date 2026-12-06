import { useState } from "react";
type SavedQuiz = {
  answers: Record<string, string>;
  startedAt: string;
  savedAt: string;
};
const freshStart = (): SavedQuiz => ({
  answers: {},
  startedAt: new Date().toISOString(),
  savedAt: "",
});
// Reads the copy saved earlier; localStorage only exists in the browser.
const loadSaved = (key: string): SavedQuiz => {
  if (typeof window === "undefined") return freshStart();
  const saved = localStorage.getItem(key);
  const parsed = saved ? JSON.parse(saved) : null;
  // Older saves held only the answers; start over then.
  return parsed?.answers ? parsed : freshStart();
};
// Answers and times kept in localStorage so a refresh doesn't lose them.
export default function useSavedAnswers(key: string) {
  const [saved, setSaved] = useState(() => loadSaved(key));
  const setAnswer = (questionId: string, answer: string) => {
    const next = {
      ...saved,
      answers: { ...saved.answers, [questionId]: answer },
      savedAt: new Date().toISOString(),
    };
    setSaved(next);
    localStorage.setItem(key, JSON.stringify(next));
  };
  // Drops the saved copy but keeps the answers on screen.
  const forgetSaved = () => localStorage.removeItem(key);
  const resetAnswers = () => {
    forgetSaved();
    setSaved(freshStart());
  };
  return { ...saved, setAnswer, forgetSaved, resetAnswers };
}
