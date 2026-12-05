"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import * as client from "../../../../client";
import {
  type Quiz,
  type AttemptAnswer,
} from "../../../../../store/quizzesStore";
import { useAccountContext } from "../../../../../account/AccountContext";
import { isFaculty } from "../../../../../account/roles";
import QuestionView from "../../QuestionView";
import { toAnswerList } from "../../utils";
// Faculty try the quiz here. It is graded but nothing is saved.
export default function QuizPreview() {
  const { cid, qid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const quizId = typeof qid === "string" ? qid : "";
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<{
    score: number;
    answers: AttemptAnswer[];
  } | null>(null);
  const quizUrl = `/courses/${courseId}/quizzes/${quizId}`;
  useEffect(() => {
    if (!isFaculty(currentUser)) {
      router.replace(quizUrl);
      return;
    }
    const load = async () => {
      setQuiz(await client.findQuizById(quizId));
    };
    load();
  }, [quizId, currentUser]);
  if (!quiz) return null;
  const submit = async () => {
    setResult(
      await client.gradeQuizPreview(quizId, toAnswerList(quiz, answers)),
    );
  };
  const tryAgain = () => {
    setAnswers({});
    setResult(null);
  };
  return (
    <div id="wd-quiz-preview" className="max-w-3xl">
      <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
      <div className="mb-4 rounded bg-red-100 px-3 py-2 text-red-700">
        This is a preview of the quiz. Answers are graded but not saved.
      </div>
      {result && (
        <div
          id="wd-preview-score"
          className="mb-4 rounded border border-neutral-300 p-3"
        >
          Score: <b>{result.score}</b> / {quiz.points}
          <span className="ms-3 text-sm text-neutral-600">
            {result.answers.filter((a) => !a.correct).length} incorrect
          </span>
        </div>
      )}
      {quiz.questions.map((question, index) => (
        <QuestionView
          key={question._id}
          question={question}
          index={index}
          answer={answers[question._id] ?? ""}
          onAnswer={
            result
              ? undefined
              : (answer) => setAnswers({ ...answers, [question._id]: answer })
          }
          correct={
            result?.answers.find((a) => a.question === question._id)?.correct
          }
        />
      ))}
      <div className="flex justify-end gap-2">
        {result ? (
          <button
            type="button"
            id="wd-preview-again"
            className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
            onClick={tryAgain}
          >
            Try Again
          </button>
        ) : (
          <button
            type="button"
            id="wd-preview-submit"
            className="rounded bg-red-600 px-4 py-2 text-white"
            onClick={submit}
          >
            Submit Quiz
          </button>
        )}
      </div>
      <button
        type="button"
        id="wd-preview-edit"
        className="mt-4 inline-flex w-full items-center gap-2 rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
        onClick={() => router.push(`${quizUrl}/edit/questions`)}
      >
        <FaPencilAlt /> Keep Editing This Quiz
      </button>
    </div>
  );
}
