"use client";
import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import * as client from "../courses/client";
import { useAccountContext } from "../account/AccountContext";
import { isFaculty } from "../account/roles";
import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";
export default function Dashboard() {
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const addCourse = useCoursesStore((state) => state.addCourse);
  const deleteCourse = useCoursesStore((state) => state.deleteCourse);
  const updateCourse = useCoursesStore((state) => state.updateCourse);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [myCourses, setMyCourses] = useState<Course[]>([]);
  const { currentUser } = useAccountContext();
  const faculty = isFaculty(currentUser);
  const isEnrolled = (courseId: string) =>
    myCourses.some((c) => c._id === courseId);
  const loadCourses = async () => {
    const mine = await client.findMyCourses();
    setMyCourses(mine);
    setCourses(showAllCourses ? await client.fetchAllCourses() : mine);
  };
  useEffect(() => {
    loadCourses();
  }, [currentUser, showAllCourses]);
  const onAddCourse = async () => {
    const newCourse = await client.createCourse(course);
    addCourse(newCourse);
    setMyCourses([...myCourses, newCourse]);
  };
  const onDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    deleteCourse(courseId);
    setMyCourses(myCourses.filter((c) => c._id !== courseId));
  };
  const onUpdateCourse = async () => {
    const saved = await client.updateCourse(course);
    updateCourse(course);
  };
  const onToggleEnrollment = async (courseId: string) => {
    if (!currentUser) return;
    if (isEnrolled(courseId)) {
      await client.unenrollFromCourse(currentUser._id, courseId);
    } else {
      await client.enrollIntoCourse(currentUser._id, courseId);
    }
    await loadCourses();
  };
  return (
    <div id="wd-dashboard">
      <div className="flex items-center justify-between">
        <h1 id="wd-dashboard-title">Dashboard</h1>
        <button
          type="button"
          id="wd-enrollments-toggle"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          onClick={() => setShowAllCourses(!showAllCourses)}
        >
          Enrollments
        </button>
      </div>
      <hr />
      {faculty && (
        <>
          <h5 className="flex flex-wrap items-center gap-2">
            New Course
            <button
              type="button"
              className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
              id="wd-add-new-course-click"
              onClick={onAddCourse}
            >
              Add
            </button>
            <button
              type="button"
              className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
              id="wd-update-course-click"
              onClick={onUpdateCourse}
            >
              Update
            </button>
          </h5>
          <input
            className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
            value={course.name}
            onChange={(e) => setCourse({ ...course, name: e.target.value })}
            id="wd-course-name"
          />
          <textarea
            className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
            rows={3}
            value={course.description}
            onChange={(e) => setCourse({ ...course, description: e.target.value })}
            id="wd-course-description"
          />
          <input
            className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
            value={course.number}
            onChange={(e) => setCourse({ ...course, number: e.target.value })}
            id="wd-course-number"
          />
          <input
            type="date"
            className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
            value={course.startDate}
            onChange={(e) => setCourse({ ...course, startDate: e.target.value })}
            id="wd-course-start-date"
          />
        </>
      )}
      <hr />
      <h2 id="wd-dashboard-published">Published Courses ({courses.length})</h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {courses.map((c) => (
          <CourseCard
            key={c._id}
            course={c}
            onEdit={() => {
              setCourse(c);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onDelete={() => onDeleteCourse(c._id)}
            enrolled={currentUser ? isEnrolled(c._id) : undefined}
            onToggleEnrollment={
              currentUser ? () => onToggleEnrollment(c._id) : undefined
            }
          />
        ))}
      </div>
    </div>
  );
}
