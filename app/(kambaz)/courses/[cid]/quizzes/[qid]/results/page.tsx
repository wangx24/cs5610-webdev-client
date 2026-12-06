"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import * as client from "../../../../client";
import { type Quiz, type QuizAttempt } from "../../../../../store/quizzesStore";
import { useAccountContext } from "../../../../../account/AccountContext";
import QuestionView from "../../QuestionView";
import { allowedAttempts, formatDate } from "../../utils";
// The student's last submitted attempt.
export default function QuizResults() {
  const { cid, qid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const quizId = typeof qid === "string" ? qid : "";
  const { currentUser } = useAccountContext();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);
  const [loaded, setLoaded] = useState(false);
  const quizUrl = `/courses/${courseId}/quizzes/${quizId}`;
  useEffect(() => {
    if (!currentUser) return;
    const load = async () => {
      try {
        setQuiz(await client.findQuizById(quizId));
        setAttempt(await client.findMyAttempt(quizId));
      } catch {
        setQuiz(null);
      }
      setLoaded(true);
    };
    load();
  }, [quizId, currentUser]);
  if (!currentUser) return <p>Sign in to see your results.</p>;
  if (!loaded) return null;
  if (!quiz || !attempt) {
    return (
      <p id="wd-results-none">
        You have not submitted this quiz yet.{" "}
        <Link href={quizUrl}>Back to the quiz</Link>
      </p>
    );
  }
  const answerFor = (questionId: string) =>
    attempt.answers.find((a) => a.question === questionId);
  return (
    <div id="wd-quiz-results" className="mx-auto w-full max-w-4xl">
      <h2 className="mb-2 text-2xl font-semibold">{quiz.title}: Results</h2>
      <div
        id="wd-results-summary"
        className="mb-4 rounded border border-neutral-300 p-3"
      >
        <p className="mb-1">
          Score: <b>{attempt.score}</b> / {quiz.points}
        </p>
        <p className="mb-1 text-sm text-neutral-600">
          Submitted {formatDate(attempt.submittedAt)} | Attempt{" "}
          {attempt.attemptCount} of {allowedAttempts(quiz)}
        </p>
      </div>
      {quiz.questions.map((question, index) => (
        <QuestionView
          key={question._id}
          question={question}
          index={index}
          answer={answerFor(question._id)?.answer ?? ""}
          correct={answerFor(question._id)?.correct}
        />
      ))}
      <Link href={quizUrl}>Back to the quiz</Link>
    </div>
  );
}
