import { useState } from "react";
import {
  type Question,
  type QuestionType,
} from "../../../../../../store/quizzesStore";
import RichTextEditor from "../../../RichTextEditor";
import { QUESTION_TYPES } from "../../../utils";
import MultipleChoiceEditor from "./MultipleChoiceEditor";
import TrueFalseEditor from "./TrueFalseEditor";
import FillInBlankEditor from "./FillInBlankEditor";
// Instructions shown above the question, as in Canvas.
const HINTS: Record<QuestionType, string> = {
  MULTIPLE_CHOICE:
    "Enter your question and multiple answers, then select the one correct answer.",
  TRUE_FALSE:
    "Enter your question text, then select if True or False is the correct answer.",
  FILL_IN_BLANK:
    "Enter your question text, then define all possible correct answers for the blank. Students will see the question followed by a small text box to type their answer.",
};
// Why the question can't be saved yet, or "" if it can.
const problemWith = (question: Question) => {
  if (!question.title.trim()) return "Enter a title.";
  if (question.type === "MULTIPLE_CHOICE") {
    if (question.choices.length < 2) return "Add at least two answers.";
    if (!question.choices.some((c) => c.correct))
      return "Select the correct answer.";
  }
  if (
    question.type === "FILL_IN_BLANK" &&
    !question.possibleAnswers.some((a) => a.trim())
  )
    return "Add at least one possible answer.";
  return "";
};
// Edits a copy of the question; the quiz only changes on Update.
export default function QuestionEditor({
  initialQuestion,
  onUpdate,
  onCancel,
}: {
  initialQuestion: Question;
  onUpdate: (question: Question) => void;
  onCancel: () => void;
}) {
  const [question, setQuestion] = useState(initialQuestion);
  const [error, setError] = useState("");
  // Blank answers are dropped before checking.
  const update = () => {
    const cleaned = {
      ...question,
      choices: question.choices.filter((c) => c.text.trim()),
      possibleAnswers: question.possibleAnswers.filter((a) => a.trim()),
    };
    const problem = problemWith(cleaned);
    if (problem) {
      setError(problem);
      return;
    }
    onUpdate(cleaned);
  };
  return (
    <div className="wd-question-editor rounded border border-neutral-300">
      <div className="flex items-center gap-2 border-b border-neutral-300 bg-neutral-100 p-3">
        <input
          value={question.title}
          placeholder="Question title"
          onChange={(e) => setQuestion({ ...question, title: e.target.value })}
          className="wd-question-title w-48 rounded border border-neutral-300 px-2 py-1"
        />
        <select
          value={question.type}
          onChange={(e) =>
            setQuestion({ ...question, type: e.target.value as QuestionType })
          }
          className="wd-question-type rounded border border-neutral-300 bg-white px-2 py-1"
        >
          {Object.entries(QUESTION_TYPES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <span className="ms-auto text-sm">pts:</span>
        <input
          type="number"
          min={0}
          value={question.points}
          onChange={(e) =>
            setQuestion({ ...question, points: Number(e.target.value) })
          }
          className="wd-question-points w-20 rounded border border-neutral-300 px-2 py-1"
        />
      </div>
      <div className="p-3">
        <p className="mb-2 text-sm text-neutral-600">{HINTS[question.type]}</p>
        <p className="mb-1 text-sm font-semibold">Question:</p>
        <div className="mb-4">
          <RichTextEditor
            id={`wd-question-text-${question._id}`}
            placeholder="Enter your question"
            value={question.question}
            onChange={(html) => setQuestion({ ...question, question: html })}
          />
        </div>
        <p className="mb-1 text-sm font-semibold">Answers:</p>
        {question.type === "MULTIPLE_CHOICE" && (
          <MultipleChoiceEditor question={question} setQuestion={setQuestion} />
        )}
        {question.type === "TRUE_FALSE" && (
          <TrueFalseEditor question={question} setQuestion={setQuestion} />
        )}
        {question.type === "FILL_IN_BLANK" && (
          <FillInBlankEditor question={question} setQuestion={setQuestion} />
        )}
        {error && (
          <div className="mt-3 rounded bg-red-100 px-3 py-2 text-red-700">
            {error}
          </div>
        )}
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            className="wd-question-cancel rounded border border-neutral-300 bg-neutral-100 px-4 py-2"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="wd-question-update rounded bg-red-600 px-4 py-2 text-white"
            onClick={update}
          >
            Update Question
          </button>
        </div>
      </div>
    </div>
  );
}
