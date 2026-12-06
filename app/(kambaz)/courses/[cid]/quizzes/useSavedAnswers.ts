import { useState } from "react";
import { formatTime } from "./utils";
// Reads answers saved earlier; localStorage only exists in the browser.
const loadAnswers = (key: string): Record<string, string> => {
  if (typeof window === "undefined") return {};
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : {};
};
// Answers in progress, kept in localStorage so a refresh doesn't lose them.
export default function useSavedAnswers(key: string) {
  const [answers, setAnswers] = useState(() => loadAnswers(key));
  const [savedAt, setSavedAt] = useState("");
  const setAnswer = (questionId: string, answer: string) => {
    const next = { ...answers, [questionId]: answer };
    setAnswers(next);
    localStorage.setItem(key, JSON.stringify(next));
    setSavedAt(formatTime(new Date()));
  };
  // Drops the saved copy but keeps the answers on screen.
  const forgetSaved = () => localStorage.removeItem(key);
  const resetAnswers = () => {
    forgetSaved();
    setAnswers({});
    setSavedAt("");
  };
  return { answers, setAnswer, savedAt, forgetSaved, resetAnswers };
}
