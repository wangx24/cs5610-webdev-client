"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../../client";
import { type Quiz, type QuizAttempt } from "../../../../../store/quizzesStore";
import { useAccountContext } from "../../../../../account/AccountContext";
import { isFaculty } from "../../../../../account/roles";
import QuestionView from "../../QuestionView";
import { cannotStartReason, toAnswerList } from "../../utils";
export default function TakeQuiz() {
  const { cid, qid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const quizId = typeof qid === "string" ? qid : "";
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [accessCode, setAccessCode] = useState("");
  const [error, setError] = useState("");
  const quizUrl = `/courses/${courseId}/quizzes/${quizId}`;
  useEffect(() => {
    // Faculty use Preview instead.
    if (isFaculty(currentUser)) {
      router.replace(`${quizUrl}/preview`);
      return;
    }
    // Set the attempt first so the form doesn't flash before the limit check.
    const load = async () => {
      try {
        const loadedQuiz = await client.findQuizById(quizId);
        if (currentUser) setAttempt(await client.findMyAttempt(quizId));
        setQuiz(loadedQuiz);
      } catch {
        setError("This quiz is not available.");
      }
    };
    load();
  }, [quizId, currentUser]);
  if (error && !quiz) return <p id="wd-quiz-not-found">{error}</p>;
  if (!quiz) return null;
  const cannotStart = cannotStartReason(quiz, attempt, !!currentUser);
  if (cannotStart) {
    return (
      <p id="wd-quiz-cannot-start">
        {cannotStart}{" "}
        <Link href={quizUrl}>Back to the quiz</Link>
      </p>
    );
  }
  const submit = async () => {
    try {
      await client.submitAttempt(
        quizId,
        toAnswerList(quiz, answers),
        accessCode,
      );
    } catch (e: any) {
      setError(e.response?.data?.message ?? "Could not submit the quiz.");
      return;
    }
    router.push(`${quizUrl}/results`);
  };
  return (
    <div id="wd-take-quiz" className="max-w-3xl">
      <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
      <p className="mb-4 text-sm text-neutral-600">
        {quiz.points} pts | {quiz.questions.length} Questions | Time Limit{" "}
        {quiz.timeLimit} Minutes
      </p>
      {quiz.accessCodeRequired && (
        <div className="mb-4 flex items-center gap-2">
          <label htmlFor="wd-take-access-code">Access Code</label>
          <input
            id="wd-take-access-code"
            value={accessCode}
            placeholder="Ask your instructor"
            onChange={(e) => setAccessCode(e.target.value)}
            className="rounded border border-neutral-300 px-2 py-1"
          />
        </div>
      )}
      <div
        className="mb-4"
        dangerouslySetInnerHTML={{ __html: quiz.description }}
      />
      {quiz.questions.map((question, index) => (
        <QuestionView
          key={question._id}
          question={question}
          index={index}
          answer={answers[question._id] ?? ""}
          onAnswer={(answer) =>
            setAnswers({ ...answers, [question._id]: answer })
          }
        />
      ))}
      {error && (
        <div className="mb-4 rounded bg-red-100 px-3 py-2 text-red-700">
          {error}
        </div>
      )}
      <div className="flex justify-end">
        <button
          type="button"
          id="wd-take-submit"
          className="rounded bg-red-600 px-4 py-2 text-white"
          onClick={submit}
        >
          Submit Quiz
        </button>
      </div>
    </div>
  );
}
