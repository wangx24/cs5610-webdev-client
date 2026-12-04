"use client";
import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { FaBan, FaCheckCircle } from "react-icons/fa";
import * as client from "../../../../client";
import { useQuizzesStore } from "../../../../../store/quizzesStore";
import { useAccountContext } from "../../../../../account/AccountContext";
import { isFaculty } from "../../../../../account/roles";
import { totalPoints } from "../../utils";
// Shared by the Details and Questions tabs. The layout stays mounted when
// switching tabs, so both tabs edit the same draft.
export default function QuizEditorLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const { cid, qid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const quizId = typeof qid === "string" ? qid : "";
  const router = useRouter();
  const pathname = usePathname() ?? "";
  const { currentUser } = useAccountContext();
  const draft = useQuizzesStore((state) => state.draft);
  const setDraft = useQuizzesStore((state) => state.setDraft);
  const updateQuiz = useQuizzesStore((state) => state.updateQuiz);
  const [error, setError] = useState("");
  const quizzesUrl = `/courses/${courseId}/quizzes`;
  useEffect(() => {
    if (!isFaculty(currentUser)) {
      router.replace(`${quizzesUrl}/${quizId}`);
      return;
    }
    const load = async () => {
      setDraft(await client.findQuizById(quizId));
    };
    load();
  }, [quizId, currentUser]);
  const save = async (publish: boolean) => {
    if (!draft) return;
    const quiz = {
      ...draft,
      points: totalPoints(draft),
      published: publish || draft.published,
    };
    try {
      await client.updateQuiz(quiz);
    } catch (e: any) {
      setError(e.response?.data?.message ?? "Could not save the quiz.");
      return;
    }
    updateQuiz(quiz);
    router.push(publish ? quizzesUrl : `${quizzesUrl}/${quizId}`);
  };
  if (!draft || draft._id !== quizId) return null;
  const onQuestionsTab = pathname.endsWith("/questions");
  const tabClass = (active: boolean) =>
    active
      ? "rounded-t border border-b-white border-neutral-300 px-4 py-2 -mb-px bg-white text-neutral-900 no-underline"
      : "px-4 py-2 text-red-600 no-underline";
  return (
    <div id="wd-quiz-editor" className="max-w-4xl">
      <div className="mb-3 flex items-center justify-end gap-4">
        <span id="wd-quiz-editor-points">Points {totalPoints(draft)}</span>
        <span className="inline-flex items-center gap-1 text-neutral-600">
          {draft.published ? (
            <>
              <FaCheckCircle className="text-green-600" /> Published
            </>
          ) : (
            <>
              <FaBan /> Not Published
            </>
          )}
        </span>
      </div>
      <div className="mb-4 flex border-b border-neutral-300">
        <Link
          href={`${quizzesUrl}/${quizId}/edit`}
          id="wd-quiz-details-tab"
          className={tabClass(!onQuestionsTab)}
        >
          Details
        </Link>
        <Link
          href={`${quizzesUrl}/${quizId}/edit/questions`}
          id="wd-quiz-questions-tab"
          className={tabClass(onQuestionsTab)}
        >
          Questions
        </Link>
      </div>
      {children}
      {error && (
        <div className="mt-4 rounded bg-red-100 px-3 py-2 text-red-700">
          {error}
        </div>
      )}
      <hr className="my-4 border-neutral-300" />
      <div className="flex justify-end gap-2">
        <button
          type="button"
          id="wd-quiz-cancel"
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2 text-neutral-900"
          onClick={() => router.push(quizzesUrl)}
        >
          Cancel
        </button>
        <button
          type="button"
          id="wd-quiz-save-publish"
          className="rounded border border-neutral-300 bg-neutral-100 px-4 py-2 text-neutral-900"
          onClick={() => save(true)}
        >
          Save and Publish
        </button>
        <button
          type="button"
          id="wd-quiz-save"
          className="rounded bg-red-600 px-4 py-2 text-white"
          onClick={() => save(false)}
        >
          Save
        </button>
      </div>
    </div>
  );
}
