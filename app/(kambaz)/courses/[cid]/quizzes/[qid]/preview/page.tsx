"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaExclamationCircle, FaPencilAlt } from "react-icons/fa";
import * as client from "../../../../client";
import {
  type Quiz,
  type AttemptAnswer,
} from "../../../../../store/quizzesStore";
import { useAccountContext } from "../../../../../account/AccountContext";
import { isFaculty } from "../../../../../account/roles";
import QuestionView from "../../QuestionView";
import QuizTaker from "../../QuizTaker";
import useSavedAnswers from "../../useSavedAnswers";
import { toAnswerList } from "../../utils";
// Faculty try the quiz here. It is graded but nothing is stored on the server.
export default function QuizPreview() {
  const { cid, qid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const quizId = typeof qid === "string" ? qid : "";
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [startedAt, setStartedAt] = useState("");
  const { answers, setAnswer, savedAt, resetAnswers } = useSavedAnswers(
    `wd-preview-${quizId}`,
  );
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
      setStartedAt(new Date().toISOString());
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
    resetAnswers();
    setResult(null);
    setStartedAt(new Date().toISOString());
  };
  const keepEditing = (
    <button
      type="button"
      id="wd-preview-edit"
      className="inline-flex w-full items-center gap-2 rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
      onClick={() => router.push(`${quizUrl}/edit/questions`)}
    >
      <FaPencilAlt /> Keep Editing This Quiz
    </button>
  );
  return (
    <div id="wd-quiz-preview" className="mx-auto w-full max-w-4xl">
      <h2 className="mb-4 text-3xl font-semibold">{quiz.title}</h2>
      <div className="mb-4 flex items-center gap-2 rounded bg-red-100 px-4 py-3 text-red-700">
        <FaExclamationCircle /> This is a preview of the quiz. Answers are
        graded but not saved.
      </div>
      {result ? (
        <>
          <div
            id="wd-preview-score"
            className="mb-6 rounded border border-neutral-300 p-4"
          >
            Score: <b>{result.score}</b> / {quiz.points}
            <span className="ms-3 text-sm text-neutral-600">
              {result.answers.filter((a) => !a.correct).length} incorrect
            </span>
          </div>
          {quiz.questions.map((question, index) => (
            <QuestionView
              key={question._id}
              question={question}
              index={index}
              answer={answers[question._id] ?? ""}
              correct={
                result.answers.find((a) => a.question === question._id)
                  ?.correct
              }
            />
          ))}
          <div className="mb-6 flex justify-end">
            <button
              type="button"
              id="wd-preview-again"
              className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
              onClick={tryAgain}
            >
              Try Again
            </button>
          </div>
          {keepEditing}
        </>
      ) : (
        <QuizTaker
          quiz={quiz}
          startedAt={startedAt}
          answers={answers}
          setAnswer={setAnswer}
          savedAt={savedAt}
          onSubmit={submit}
          bottom={keepEditing}
        />
      )}
    </div>
  );
}
