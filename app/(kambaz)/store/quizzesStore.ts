"use client";
import { create } from "zustand";
export type QuestionType = "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_IN_BLANK";
export type Choice = { _id: string; text: string; correct?: boolean };
export type Question = {
  _id: string;
  type: QuestionType;
  title: string;
  points: number;
  question: string; // HTML
  choices: Choice[];
  correctAnswer?: boolean;
  possibleAnswers: string[];
};
export type Quiz = {
  _id: string;
  course: string;
  title: string;
  description: string; // HTML
  published: boolean;
  quizType: string;
  points: number;
  assignmentGroup: string;
  shuffleAnswers: boolean;
  timeLimit: number;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: string;
  accessCode: string;
  accessCodeRequired?: boolean; // sent to students instead of the code
  oneQuestionAtATime: boolean;
  webcamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  due: string; // ISO string or ""
  available: string;
  until: string;
  questions: Question[];
};
export type AttemptAnswer = { question: string; answer: string; correct: boolean };
export type QuizAttempt = {
  _id: string;
  quiz: string;
  course: string;
  user: string;
  attemptCount: number;
  answers: AttemptAnswer[];
  score: number;
  submittedAt: string;
};
type QuizzesStore = {
  quizzes: Quiz[];
  setQuizzes: (quizzes: Quiz[]) => void;
  addQuiz: (quiz: Quiz) => void;
  deleteQuiz: (quizId: string) => void;
  updateQuiz: (quiz: Quiz) => void;
  // Quiz being edited, shared by the Details and Questions tabs.
  draft: Quiz | null;
  setDraft: (draft: Quiz | null) => void;
};
export const useQuizzesStore = create<QuizzesStore>((set) => ({
  quizzes: [],
  setQuizzes: (quizzes) => set({ quizzes }),
  addQuiz: (quiz) => set((state) => ({ quizzes: [...state.quizzes, quiz] })),
  deleteQuiz: (quizId) =>
    set((state) => ({
      quizzes: state.quizzes.filter((q) => q._id !== quizId),
    })),
  updateQuiz: (quiz) =>
    set((state) => ({
      quizzes: state.quizzes.map((q) => (q._id === quiz._id ? quiz : q)),
    })),
  draft: null,
  setDraft: (draft) => set({ draft }),
}));
