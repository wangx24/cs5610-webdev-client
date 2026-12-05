"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaPlus, FaCaretDown, FaCaretRight } from "react-icons/fa";
import QuizItem from "./QuizItem";
import * as client from "../../client";
import {
  useQuizzesStore,
  type Quiz,
  type QuizAttempt,
} from "../../../store/quizzesStore";
import { type Course } from "../../../store/coursesStore";
import { useAccountContext } from "../../../account/AccountContext";
import { isFaculty } from "../../../account/roles";
export default function Quizzes() {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const quizzes = useQuizzesStore((state) => state.quizzes);
  const setQuizzes = useQuizzesStore((state) => state.setQuizzes);
  const addQuiz = useQuizzesStore((state) => state.addQuiz);
  const deleteQuiz = useQuizzesStore((state) => state.deleteQuiz);
  const updateQuiz = useQuizzesStore((state) => state.updateQuiz);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  // Faculty's courses, for Copy.
  const [courses, setCourses] = useState<Course[]>([]);
  const [sortKey, setSortKey] = useState<"title" | "due" | "available">();
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    const load = async () => {
      setQuizzes(await client.findQuizzesForCourse(courseId));
      if (faculty) setCourses(await client.findMyCourses());
      else if (currentUser) {
        setAttempts(await client.findMyAttemptsForCourse(courseId));
      }
    };
    load();
  }, [courseId, currentUser]);
  const onAddQuiz = async () => {
    const created = await client.createQuizForCourse(courseId, {});
    addQuiz(created);
    router.push(`/courses/${courseId}/quizzes/${created._id}/edit`);
  };
  const onDeleteQuiz = async (quizId: string) => {
    await client.deleteQuiz(quizId);
    deleteQuiz(quizId);
  };
  const onTogglePublish = async (quiz: Quiz) => {
    const updated = { ...quiz, published: !quiz.published };
    await client.updateQuiz(updated);
    updateQuiz(updated);
  };
  // The server sets a new id and the target course.
  const onCopyQuiz = async (quiz: Quiz, targetCourseId: string) => {
    const created = await client.createQuizForCourse(targetCourseId, {
      ...quiz,
      title: `${quiz.title} (Copy)`,
      published: false,
    });
    if (targetCourseId === courseId) addQuiz(created);
  };
  const scoreFor = (quizId: string) =>
    attempts.find((a) => a.quiz === quizId)?.score;
  // Quizzes without the date go last.
  const sortedQuizzes = !sortKey
    ? quizzes
    : [...quizzes].sort((a, b) => {
        if (!a[sortKey]) return 1;
        if (!b[sortKey]) return -1;
        return a[sortKey].localeCompare(b[sortKey]);
      });
  return (
    <div id="wd-quizzes">
      {faculty && (
        <div className="mb-4 flex justify-end">
          <button
            id="wd-add-quiz"
            type="button"
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
            onClick={onAddQuiz}
          >
            <FaPlus /> Quiz
          </button>
        </div>
      )}
      <h3
        id="wd-quizzes-title"
        className="m-0 flex cursor-pointer items-center gap-2 border border-neutral-300 bg-neutral-200 p-3 text-lg"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <FaCaretRight /> : <FaCaretDown />} Assignment Quizzes
      </h3>
      {!collapsed && sortedQuizzes.length === 0 && (
        <p
          id="wd-quizzes-empty"
          className="m-0 border border-t-0 border-neutral-300 p-4 text-neutral-600"
        >
          {faculty
            ? "No quizzes yet. Click the + Quiz button to add one."
            : "No quizzes are available yet."}
        </p>
      )}
      {!collapsed && sortedQuizzes.length > 0 && (
        <ul
          id="wd-quiz-list"
          className="m-0 list-none border border-t-0 border-neutral-300 p-0"
        >
          {sortedQuizzes.map((quiz) => (
            <QuizItem
              key={quiz._id}
              cid={courseId}
              quiz={quiz}
              faculty={faculty}
              score={scoreFor(quiz._id)}
              editQuiz={() =>
                router.push(`/courses/${courseId}/quizzes/${quiz._id}`)
              }
              deleteQuiz={() => onDeleteQuiz(quiz._id)}
              togglePublish={() => onTogglePublish(quiz)}
              sortQuizzes={setSortKey}
              courses={courses}
              copyQuiz={(targetCourseId) => onCopyQuiz(quiz, targetCourseId)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
