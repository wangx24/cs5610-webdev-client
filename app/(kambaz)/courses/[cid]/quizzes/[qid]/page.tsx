"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaPencilAlt } from "react-icons/fa";
import * as client from "../../../client";
import { type Quiz, type QuizAttempt } from "../../../../store/quizzesStore";
import { useAccountContext } from "../../../../account/AccountContext";
import { isFaculty } from "../../../../account/roles";
import {
  QUIZ_TYPES,
  ASSIGNMENT_GROUPS,
  SHOW_CORRECT_ANSWERS,
  availabilityOf,
  availabilityText,
  allowedAttempts,
  formatDate,
} from "../utils";
export default function QuizDetails() {
  const { cid, qid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const quizId = typeof qid === "string" ? qid : "";
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);
  const [notFound, setNotFound] = useState(false);
  useEffect(() => {
    const load = async () => {
      try {
        setQuiz(await client.findQuizById(quizId));
      } catch {
        setNotFound(true);
        return;
      }
      if (currentUser && !faculty) {
        setAttempt(await client.findMyAttempt(quizId));
      }
    };
    load();
  }, [quizId, currentUser]);
  if (notFound) {
    return <p id="wd-quiz-not-found">This quiz is not available.</p>;
  }
  if (!quiz) return null;
  const yesNo = (value: boolean) => (value ? "Yes" : "No");
  const properties = [
    ["Quiz Type", QUIZ_TYPES[quiz.quizType]],
    ["Points", quiz.points],
    ["Assignment Group", ASSIGNMENT_GROUPS[quiz.assignmentGroup]],
    ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
    ["Time Limit", `${quiz.timeLimit} Minutes`],
    ["Multiple Attempts", yesNo(quiz.multipleAttempts)],
    ["How Many Attempts", allowedAttempts(quiz)],
    ["Show Correct Answers", SHOW_CORRECT_ANSWERS[quiz.showCorrectAnswers]],
    ["Access Code", quiz.accessCode || "None"],
    ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
    ["Webcam Required", yesNo(quiz.webcamRequired)],
    ["Lock Questions After Answering", yesNo(quiz.lockQuestionsAfterAnswering)],
  ];
  // Why a student can't start, or "" if they can.
  const attemptsLeft = allowedAttempts(quiz) - (attempt?.attemptCount ?? 0);
  let cannotStart = "";
  if (!currentUser) cannotStart = "Sign in to take this quiz.";
  else if (availabilityOf(quiz) !== "AVAILABLE")
    cannotStart = availabilityText(quiz);
  else if (attemptsLeft <= 0) cannotStart = "No attempts left.";
  return (
    <div id="wd-quiz-details" className="max-w-3xl">
      {faculty && (
        <div className="mb-3 flex justify-center gap-2">
          <button
            id="wd-quiz-preview"
            type="button"
            className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
            onClick={() =>
              router.push(`/courses/${courseId}/quizzes/${quizId}/preview`)
            }
          >
            Preview
          </button>
          <button
            id="wd-quiz-edit"
            type="button"
            className="inline-flex items-center gap-2 rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
            onClick={() =>
              router.push(`/courses/${courseId}/quizzes/${quizId}/edit`)
            }
          >
            <FaPencilAlt /> Edit
          </button>
        </div>
      )}
      <hr className="mb-4 border-neutral-300" />
      <h2 id="wd-quiz-title" className="mb-4 text-2xl font-semibold">
        {quiz.title}
        {faculty && (
          <span className="ms-3 text-sm font-normal text-neutral-500">
            {quiz.published ? "Published" : "Not Published"}
          </span>
        )}
      </h2>
      {faculty ? (
        <table id="wd-quiz-properties" className="mb-6 text-sm">
          <tbody>
            {properties.map(([label, value]) => (
              <tr key={label}>
                <td className="py-1 pe-4 text-right font-semibold">{label}</td>
                <td className="py-1">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div id="wd-quiz-student-info" className="mb-6">
          <div
            className="mb-4"
            dangerouslySetInnerHTML={{ __html: quiz.description }}
          />
          <p className="mb-1">
            <b>Points</b> {quiz.points} | <b>Questions</b>{" "}
            {quiz.questions.length} | <b>Time Limit</b> {quiz.timeLimit}{" "}
            Minutes
          </p>
          <p className="mb-1">
            <b>Attempts</b> {attempt?.attemptCount ?? 0} of{" "}
            {allowedAttempts(quiz)} used
          </p>
          {attempt && (
            <p className="mb-1">
              <b>Last attempt</b> {formatDate(attempt.submittedAt)} | Score{" "}
              {attempt.score}/{quiz.points} |{" "}
              <Link href={`/courses/${courseId}/quizzes/${quizId}/results`}>
                View results
              </Link>
            </p>
          )}
          <div className="mt-4 flex items-center gap-3">
            <button
              id="wd-quiz-start"
              type="button"
              disabled={cannotStart !== ""}
              className="rounded bg-red-600 px-4 py-2 text-white disabled:opacity-50"
              onClick={() =>
                router.push(`/courses/${courseId}/quizzes/${quizId}/take`)
              }
            >
              Start the Quiz
            </button>
            {cannotStart && (
              <span className="text-sm text-neutral-600">{cannotStart}</span>
            )}
          </div>
        </div>
      )}
      <table id="wd-quiz-dates" className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Due</th>
            <th className="p-2">For</th>
            <th className="p-2">Available from</th>
            <th className="p-2">Until</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="p-2">{formatDate(quiz.due) || "-"}</td>
            <td className="p-2">Everyone</td>
            <td className="p-2">{formatDate(quiz.available) || "-"}</td>
            <td className="p-2">{formatDate(quiz.until) || "-"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
