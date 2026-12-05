"use client";
import { useState } from "react";
import { FaPencilAlt, FaPlus, FaTrash } from "react-icons/fa";
import {
  useQuizzesStore,
  type Question,
} from "../../../../../../store/quizzesStore";
import { QUESTION_TYPES, newQuestion, totalPoints } from "../../../utils";
import QuestionEditor from "./QuestionEditor";
export default function QuizQuestionsEditor() {
  const draft = useQuizzesStore((state) => state.draft);
  const setDraft = useQuizzesStore((state) => state.setDraft);
  // Existing questions open in the editor.
  const [editingIds, setEditingIds] = useState<string[]>([]);
  // New questions join the quiz only after Update.
  const [newQuestions, setNewQuestions] = useState<Question[]>([]);
  if (!draft) return null;
  const closeEditor = (questionId: string) =>
    setEditingIds(editingIds.filter((id) => id !== questionId));
  const updateQuestion = (question: Question) => {
    setDraft({
      ...draft,
      questions: draft.questions.map((q) =>
        q._id === question._id ? question : q,
      ),
    });
    closeEditor(question._id);
  };
  const deleteQuestion = (questionId: string) =>
    setDraft({
      ...draft,
      questions: draft.questions.filter((q) => q._id !== questionId),
    });
  const addNewQuestion = (question: Question) => {
    setDraft({ ...draft, questions: [...draft.questions, question] });
    setNewQuestions(newQuestions.filter((q) => q._id !== question._id));
  };
  const cancelNewQuestion = (questionId: string) =>
    setNewQuestions(newQuestions.filter((q) => q._id !== questionId));
  return (
    <div id="wd-quiz-questions-editor">
      {draft.questions.length === 0 && newQuestions.length === 0 && (
        <p className="mb-4 text-neutral-600">
          No questions yet. Click New Question to add one.
        </p>
      )}
      <ul className="m-0 list-none p-0">
        {draft.questions.map((question, index) => (
          <li key={question._id} className="mb-4">
            {editingIds.includes(question._id) ? (
              <QuestionEditor
                initialQuestion={question}
                onUpdate={updateQuestion}
                onCancel={() => closeEditor(question._id)}
              />
            ) : (
              <div className="wd-question rounded border border-neutral-300">
                <div className="flex items-center gap-3 border-b border-neutral-300 bg-neutral-100 p-3">
                  <b>
                    Question {index + 1}: {question.title}
                  </b>
                  <span className="text-sm text-neutral-600">
                    {QUESTION_TYPES[question.type]}
                  </span>
                  <span className="ms-auto text-sm">{question.points} pts</span>
                  <FaPencilAlt
                    className="wd-question-edit cursor-pointer text-neutral-600"
                    onClick={() =>
                      setEditingIds([...editingIds, question._id])
                    }
                  />
                  <FaTrash
                    className="wd-question-delete cursor-pointer text-red-600"
                    onClick={() => deleteQuestion(question._id)}
                  />
                </div>
                <div
                  className="p-3"
                  dangerouslySetInnerHTML={{ __html: question.question }}
                />
              </div>
            )}
          </li>
        ))}
        {newQuestions.map((question) => (
          <li key={question._id} className="mb-4">
            <QuestionEditor
              initialQuestion={question}
              onUpdate={addNewQuestion}
              onCancel={() => cancelNewQuestion(question._id)}
            />
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between">
        <button
          type="button"
          id="wd-add-question"
          className="inline-flex items-center gap-1 rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
          onClick={() => setNewQuestions([...newQuestions, newQuestion()])}
        >
          <FaPlus /> New Question
        </button>
        <span id="wd-questions-total">
          Total points: <b>{totalPoints(draft)}</b>
        </span>
      </div>
    </div>
  );
}
