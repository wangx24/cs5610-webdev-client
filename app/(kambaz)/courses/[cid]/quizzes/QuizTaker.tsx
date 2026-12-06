import { useState, type ReactNode } from "react";
import {
  FaCaretLeft,
  FaCaretRight,
  FaRegCheckCircle,
  FaRegQuestionCircle,
} from "react-icons/fa";
import { type Quiz } from "../../../store/quizzesStore";
import QuestionView from "./QuestionView";
import { formatDate, formatTime } from "./utils";
// Answering screen shared by Preview and Take. Shows one question at a time
// when the quiz says so, with Previous/Next and a question list.
export default function QuizTaker({
  quiz,
  startedAt,
  answers,
  setAnswer,
  savedAt,
  onSubmit,
  bottom,
}: {
  quiz: Quiz;
  startedAt: string;
  answers: Record<string, string>;
  setAnswer: (questionId: string, answer: string) => void;
  savedAt: string;
  onSubmit: () => void;
  bottom?: ReactNode;
}) {
  const [current, setCurrent] = useState(0);
  const oneAtATime = quiz.oneQuestionAtATime && quiz.questions.length > 0;
  const shown = oneAtATime
    ? [current]
    : quiz.questions.map((_, index) => index);
  return (
    <div id="wd-quiz-taker">
      <p className="mb-2">Started: {formatDate(startedAt)}</p>
      <h3 className="mb-2 text-2xl font-semibold">Quiz Instructions</h3>
      <div
        className="mb-4"
        dangerouslySetInnerHTML={{ __html: quiz.description }}
      />
      <hr className="mb-6 border-neutral-300" />
      {shown.map((index) => {
        const question = quiz.questions[index];
        return (
          <QuestionView
            key={question._id}
            question={question}
            index={index}
            answer={answers[question._id] ?? ""}
            onAnswer={(answer) => setAnswer(question._id, answer)}
          />
        );
      })}
      {oneAtATime && (
        <div className="mb-6 flex justify-between">
          {current > 0 ? (
            <button
              type="button"
              id="wd-quiz-previous"
              className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
              onClick={() => setCurrent(current - 1)}
            >
              <FaCaretLeft /> Previous
            </button>
          ) : (
            <span />
          )}
          {current < quiz.questions.length - 1 && (
            <button
              type="button"
              id="wd-quiz-next"
              className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
              onClick={() => setCurrent(current + 1)}
            >
              Next <FaCaretRight />
            </button>
          )}
        </div>
      )}
      <div className="mb-6 flex items-center justify-end gap-4 border border-neutral-300 p-4">
        {savedAt && (
          <span className="text-neutral-500">
            Quiz saved at {formatTime(new Date(savedAt))}
          </span>
        )}
        <button
          type="button"
          id="wd-quiz-submit"
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
          onClick={onSubmit}
        >
          Submit Quiz
        </button>
      </div>
      {bottom}
      {oneAtATime && (
        <div id="wd-quiz-question-list" className="mt-8">
          <h3 className="mb-2 text-lg font-normal">Questions</h3>
          <ul className="m-0 list-none ps-8">
            {quiz.questions.map((question, index) => (
              <li key={question._id} className="mb-1">
                <button
                  type="button"
                  className={`inline-flex items-center gap-2 border-0 bg-transparent p-0 text-red-700 ${
                    index === current ? "font-semibold" : ""
                  }`}
                  onClick={() => setCurrent(index)}
                >
                  {answers[question._id] ? (
                    <FaRegCheckCircle className="text-red-700" />
                  ) : (
                    <FaRegQuestionCircle className="text-neutral-400" />
                  )}
                  Question {index + 1}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
