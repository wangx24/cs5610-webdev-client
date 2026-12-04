import { useState } from "react";
import Link from "next/link";
import { FaRocket, FaCheckCircle, FaBan } from "react-icons/fa";
import { IoEllipsisVertical } from "react-icons/io5";
import { type Quiz } from "../../../store/quizzesStore";
import { availabilityText, formatDate } from "./utils";

export default function QuizItem({
  cid,
  quiz,
  faculty,
  score,
  editQuiz,
  deleteQuiz,
  togglePublish,
  sortQuizzes,
}: {
  cid: string;
  quiz: Quiz;
  faculty: boolean;
  score?: number;
  editQuiz: () => void;
  deleteQuiz: () => void;
  togglePublish: () => void;
  sortQuizzes: (key: "title" | "due" | "available") => void;
}) {
  const [showMenu, setShowMenu] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const choose = (action: () => void) => {
    setShowMenu(false);
    action();
  };
  return (
    <li className="wd-quiz-list-item flex items-center gap-3 border-b border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3">
      <FaRocket
        className={`shrink-0 text-xl ${
          quiz.published ? "text-green-700" : "text-neutral-400"
        }`}
      />
      <div className="flex-1">
        <Link
          href={`/courses/${cid}/quizzes/${quiz._id}`}
          className="wd-quiz-link font-semibold text-neutral-900 no-underline"
        >
          {quiz.title}
        </Link>
        <div className="mt-1 text-sm text-neutral-600">
          <b>{availabilityText(quiz)}</b>
          {quiz.due && ` | Due ${formatDate(quiz.due)}`}
          {` | ${quiz.points} pts | ${quiz.questions.length} Questions`}
          {!faculty && score !== undefined && (
            <b className="wd-quiz-score text-neutral-900">
              {` | Score: ${score}/${quiz.points}`}
            </b>
          )}
        </div>
      </div>
      {faculty && (
        <>
          <button
            type="button"
            onClick={togglePublish}
            title={quiz.published ? "Unpublish" : "Publish"}
            className="wd-quiz-publish-toggle text-xl"
          >
            {quiz.published ? (
              <FaCheckCircle className="text-green-600" />
            ) : (
              <FaBan className="text-neutral-500" />
            )}
          </button>
          <div className="relative">
            <IoEllipsisVertical
              className="wd-quiz-menu-btn cursor-pointer text-xl"
              onClick={() => setShowMenu(!showMenu)}
              title="Quiz menu"
            />
            {showMenu && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowMenu(false)}
                />
                <div className="wd-quiz-context-menu absolute end-0 z-20 flex w-44 flex-col rounded border border-neutral-300 bg-white py-1 text-sm shadow">
                  <button
                    type="button"
                    className="px-3 py-1.5 text-start hover:bg-neutral-100"
                    onClick={() => choose(editQuiz)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1.5 text-start hover:bg-neutral-100"
                    onClick={() => choose(() => setShowDelete(true))}
                  >
                    Delete
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1.5 text-start hover:bg-neutral-100"
                    onClick={() => choose(togglePublish)}
                  >
                    {quiz.published ? "Unpublish" : "Publish"}
                  </button>
                  <span className="mt-1 border-t border-neutral-200 px-3 pt-2 text-xs text-neutral-500">
                    Sort
                  </span>
                  <button
                    type="button"
                    className="px-3 py-1.5 text-start hover:bg-neutral-100"
                    onClick={() => choose(() => sortQuizzes("title"))}
                  >
                    By name
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1.5 text-start hover:bg-neutral-100"
                    onClick={() => choose(() => sortQuizzes("due"))}
                  >
                    By due date
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1.5 text-start hover:bg-neutral-100"
                    onClick={() => choose(() => sortQuizzes("available"))}
                  >
                    By available date
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}
      {showDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          id="wd-delete-quiz-dialog"
        >
          <div className="w-full max-w-md rounded-lg bg-white shadow-lg">
            <div className="border-b border-neutral-200 px-4 py-3">
              <h3 className="m-0 text-lg font-semibold">Delete Quiz</h3>
            </div>
            <div className="px-4 py-3">
              Are you sure you want to remove {quiz.title}?
            </div>
            <div className="flex justify-end gap-2 border-t border-neutral-200 px-4 py-3">
              <button
                type="button"
                onClick={() => setShowDelete(false)}
                className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
                id="wd-delete-quiz-cancel"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteQuiz();
                  setShowDelete(false);
                }}
                className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
                id="wd-delete-quiz-yes"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </li>
  );
}
