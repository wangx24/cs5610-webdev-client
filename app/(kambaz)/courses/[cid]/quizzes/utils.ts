import type {
  Quiz,
  Question,
  QuizAttempt,
} from "../../../store/quizzesStore";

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

// timeLimit 0 means no limit.
export const timeLimitText = (quiz: Quiz) =>
  quiz.timeLimit > 0 ? `${quiz.timeLimit} Minutes` : "No Time Limit";

export const allowedAttempts = (quiz: Quiz) =>
  quiz.multipleAttempts ? quiz.howManyAttempts : 1;

export const QUESTION_TYPES: Record<string, string> = {
  MULTIPLE_CHOICE: "Multiple Choice",
  TRUE_FALSE: "True/False",
  FILL_IN_BLANK: "Fill in the Blank",
};

// Holds the fields of every type, so switching type loses nothing.
export const newQuestion = (): Question => ({
  _id: crypto.randomUUID(),
  type: "MULTIPLE_CHOICE",
  title: "New Question",
  points: 1,
  question: "",
  // Four empty choices to start with, as in Canvas.
  choices: [1, 2, 3, 4].map(() => ({
    _id: crypto.randomUUID(),
    text: "",
    correct: false,
  })),
  correctAnswer: true,
  possibleAnswers: [],
});

// Why a student can't start the quiz, or "" if they can.
export const cannotStartReason = (
  quiz: Quiz,
  attempt: QuizAttempt | null,
  signedIn: boolean,
) => {
  if (!signedIn) return "Sign in to take this quiz.";
  if (availabilityOf(quiz) !== "AVAILABLE") return availabilityText(quiz);
  if ((attempt?.attemptCount ?? 0) >= allowedAttempts(quiz))
    return "No attempts left.";
  return "";
};

// { questionId: answer } -> the list the server expects.
export const toAnswerList = (quiz: Quiz, answers: Record<string, string>) =>
  quiz.questions.map((q) => ({ question: q._id, answer: answers[q._id] ?? "" }));

export const totalPoints = (quiz: Quiz) =>
  quiz.questions.reduce((sum, q) => sum + (Number(q.points) || 0), 0);

// Canvas style: "1pm", "11:40am"
export const formatTime = (date: Date) => {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const hour = hours % 12 || 12;
  const time =
    minutes === 0 ? `${hour}` : `${hour}:${String(minutes).padStart(2, "0")}`;
  return `${time}${hours < 12 ? "am" : "pm"}`;
};

// Canvas style: "Sep 21 at 1pm", "Nov 30 at 11:40am"
export const formatDate = (iso: string) => {
  if (!iso) return "";
  const date = new Date(iso);
  const day = date.toLocaleString("en-US", { month: "short", day: "numeric" });
  return `${day} at ${formatTime(date)}`;
};

// Dates are stored as ISO (UTC); <input type="datetime-local"> uses local time.
export const toLocalInput = (iso: string) => {
  if (!iso) return "";
  const date = new Date(iso);
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};
export const fromLocalInput = (value: string) =>
  value ? new Date(value).toISOString() : "";
