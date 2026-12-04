import type { Quiz } from "../../../store/quizzesStore";

export const QUIZ_TYPES: Record<string, string> = {
  GRADED_QUIZ: "Graded Quiz",
  PRACTICE_QUIZ: "Practice Quiz",
  GRADED_SURVEY: "Graded Survey",
  UNGRADED_SURVEY: "Ungraded Survey",
};
export const ASSIGNMENT_GROUPS: Record<string, string> = {
  QUIZZES: "Quizzes",
  EXAMS: "Exams",
  ASSIGNMENTS: "Assignments",
  PROJECT: "Project",
};
export const SHOW_CORRECT_ANSWERS: Record<string, string> = {
  IMMEDIATELY: "Immediately",
  AFTER_DUE_DATE: "After Due Date",
  NEVER: "Never",
};

// Same rule as the server. Empty dates mean no limit.
export type Availability = "NOT_AVAILABLE" | "AVAILABLE" | "CLOSED";
export const availabilityOf = (quiz: Quiz, now = new Date()): Availability => {
  if (quiz.available && now < new Date(quiz.available)) return "NOT_AVAILABLE";
  if (quiz.until && now > new Date(quiz.until)) return "CLOSED";
  return "AVAILABLE";
};
export const availabilityText = (quiz: Quiz) => {
  const availability = availabilityOf(quiz);
  if (availability === "NOT_AVAILABLE")
    return `Not available until ${formatDate(quiz.available)}`;
  return availability === "CLOSED" ? "Closed" : "Available";
};

export const allowedAttempts = (quiz: Quiz) =>
  quiz.multipleAttempts ? quiz.howManyAttempts : 1;

export const totalPoints = (quiz: Quiz) =>
  quiz.questions.reduce((sum, q) => sum + (Number(q.points) || 0), 0);

// "Dec 5, 1:00 PM"
export const formatDate = (iso: string) =>
  iso
    ? new Date(iso).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "";

// Dates are stored as ISO (UTC); <input type="datetime-local"> uses local time.
export const toLocalInput = (iso: string) => {
  if (!iso) return "";
  const date = new Date(iso);
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};
export const fromLocalInput = (value: string) =>
  value ? new Date(value).toISOString() : "";
