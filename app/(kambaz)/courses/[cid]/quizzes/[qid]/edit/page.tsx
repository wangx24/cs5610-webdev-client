"use client";
import { useState } from "react";
import { useQuizzesStore } from "../../../../../store/quizzesStore";
import RichTextEditor from "../../RichTextEditor";
import {
  QUIZ_TYPES,
  ASSIGNMENT_GROUPS,
  SHOW_CORRECT_ANSWERS,
  totalPoints,
  toLocalInput,
  fromLocalInput,
} from "../../utils";
export default function QuizDetailsEditor() {
  const draft = useQuizzesStore((state) => state.draft);
  const setDraft = useQuizzesStore((state) => state.setDraft);
  // Kept apart from timeLimit so clearing the number doesn't uncheck it.
  const [hasTimeLimit, setHasTimeLimit] = useState((draft?.timeLimit ?? 0) > 0);
  if (!draft) return null;
  return (
    <div id="wd-quiz-details-editor">
      <label htmlFor="wd-quiz-title" className="mb-1 block text-sm">
        Quiz Title
      </label>
      <input
        id="wd-quiz-title"
        placeholder="Quiz title"
        value={draft.title}
        onChange={(e) => setDraft({ ...draft, title: e.target.value })}
        className="mb-4 w-full rounded border border-neutral-300 px-3 py-2"
      />
      <label htmlFor="wd-quiz-description" className="mb-1 block text-sm">
        Quiz Instructions
      </label>
      <div className="mb-6">
        <RichTextEditor
          id="wd-quiz-description"
          placeholder="Quiz instructions"
          value={draft.description}
          onChange={(description) => setDraft({ ...draft, description })}
        />
      </div>

      <div className="mb-4 flex gap-4">
        <label
          htmlFor="wd-quiz-type"
          className="w-40 shrink-0 pt-2 text-right text-sm"
        >
          Quiz Type
        </label>
        <select
          id="wd-quiz-type"
          value={draft.quizType}
          onChange={(e) => setDraft({ ...draft, quizType: e.target.value })}
          className="flex-1 rounded border border-neutral-300 bg-white px-3 py-2"
        >
          {Object.entries(QUIZ_TYPES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4 flex gap-4">
        <span className="w-40 shrink-0 text-right text-sm">Points</span>
        <span id="wd-quiz-points" className="flex-1">
          {totalPoints(draft)}
          <span className="ms-2 text-sm text-neutral-500">
            (sum of the question points)
          </span>
        </span>
      </div>

      <div className="mb-4 flex gap-4">
        <label
          htmlFor="wd-quiz-group"
          className="w-40 shrink-0 pt-2 text-right text-sm"
        >
          Assignment Group
        </label>
        <select
          id="wd-quiz-group"
          value={draft.assignmentGroup}
          onChange={(e) =>
            setDraft({ ...draft, assignmentGroup: e.target.value })
          }
          className="flex-1 rounded border border-neutral-300 bg-white px-3 py-2"
        >
          {Object.entries(ASSIGNMENT_GROUPS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4 flex gap-4">
        <span className="w-40 shrink-0 text-right text-sm">Options</span>
        <div className="flex-1">
          <div className="mb-3 flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-shuffle"
              checked={draft.shuffleAnswers}
              onChange={(e) =>
                setDraft({ ...draft, shuffleAnswers: e.target.checked })
              }
            />
            <label htmlFor="wd-quiz-shuffle">Shuffle Answers</label>
          </div>
          <div className="mb-3 flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-has-time-limit"
              checked={hasTimeLimit}
              onChange={(e) => {
                setHasTimeLimit(e.target.checked);
                setDraft({ ...draft, timeLimit: e.target.checked ? 20 : 0 });
              }}
            />
            <label htmlFor="wd-quiz-has-time-limit">Time Limit</label>
            <input
              type="number"
              id="wd-quiz-time-limit"
              min={1}
              placeholder="20"
              disabled={!hasTimeLimit}
              value={draft.timeLimit || ""}
              onChange={(e) =>
                setDraft({ ...draft, timeLimit: Number(e.target.value) })
              }
              // Empty while typing; back to the default 20 if left below 1.
              onBlur={() => {
                if (draft.timeLimit < 1) setDraft({ ...draft, timeLimit: 20 });
              }}
              className="w-20 rounded border border-neutral-300 px-2 py-1 disabled:bg-neutral-100"
            />
            <span>Minutes</span>
          </div>
          <div className="mb-3 rounded border border-neutral-300 p-3">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="wd-quiz-multiple-attempts"
                checked={draft.multipleAttempts}
                onChange={(e) =>
                  setDraft({ ...draft, multipleAttempts: e.target.checked })
                }
              />
              <label htmlFor="wd-quiz-multiple-attempts">
                Allow Multiple Attempts
              </label>
            </div>
            {draft.multipleAttempts && (
              <div className="mt-2 flex items-center gap-2">
                <label htmlFor="wd-quiz-attempts">How Many Attempts</label>
                <input
                  type="number"
                  id="wd-quiz-attempts"
                  min={1}
                  placeholder="1"
                  value={draft.howManyAttempts || ""}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      howManyAttempts: Number(e.target.value),
                    })
                  }
                  onBlur={() =>
                    setDraft({
                      ...draft,
                      howManyAttempts: Math.max(1, draft.howManyAttempts),
                    })
                  }
                  className="w-20 rounded border border-neutral-300 px-2 py-1"
                />
              </div>
            )}
          </div>
          <div className="mb-3 flex items-center gap-2">
            <label htmlFor="wd-quiz-show-correct">Show Correct Answers</label>
            <select
              id="wd-quiz-show-correct"
              value={draft.showCorrectAnswers}
              onChange={(e) =>
                setDraft({ ...draft, showCorrectAnswers: e.target.value })
              }
              className="rounded border border-neutral-300 bg-white px-2 py-1"
            >
              {Object.entries(SHOW_CORRECT_ANSWERS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div className="mb-3 flex items-center gap-2">
            <label htmlFor="wd-quiz-access-code">Access Code</label>
            <input
              id="wd-quiz-access-code"
              placeholder="Leave blank for none"
              value={draft.accessCode}
              onChange={(e) =>
                setDraft({ ...draft, accessCode: e.target.value })
              }
              className="rounded border border-neutral-300 px-2 py-1"
            />
          </div>
          <div className="mb-3 flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-one-at-a-time"
              checked={draft.oneQuestionAtATime}
              onChange={(e) =>
                setDraft({ ...draft, oneQuestionAtATime: e.target.checked })
              }
            />
            <label htmlFor="wd-quiz-one-at-a-time">
              One Question at a Time
            </label>
          </div>
          <div className="mb-3 flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-webcam"
              checked={draft.webcamRequired}
              onChange={(e) =>
                setDraft({ ...draft, webcamRequired: e.target.checked })
              }
            />
            <label htmlFor="wd-quiz-webcam">Webcam Required</label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="wd-quiz-lock"
              checked={draft.lockQuestionsAfterAnswering}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  lockQuestionsAfterAnswering: e.target.checked,
                })
              }
            />
            <label htmlFor="wd-quiz-lock">
              Lock Questions After Answering
            </label>
          </div>
        </div>
      </div>

      <div className="mb-4 flex gap-4">
        <span className="w-40 shrink-0 pt-2 text-right text-sm">Assign</span>
        <div className="flex-1 rounded border border-neutral-300 p-4">
          <label htmlFor="wd-quiz-due" className="mb-1 block font-semibold">
            Due
          </label>
          <input
            type="datetime-local"
            id="wd-quiz-due"
            value={toLocalInput(draft.due)}
            onChange={(e) =>
              setDraft({ ...draft, due: fromLocalInput(e.target.value) })
            }
            className="mb-4 w-full rounded border border-neutral-300 px-3 py-2"
          />
          <div className="flex gap-3">
            <div className="flex-1">
              <label
                htmlFor="wd-quiz-available"
                className="mb-1 block font-semibold"
              >
                Available from
              </label>
              <input
                type="datetime-local"
                id="wd-quiz-available"
                value={toLocalInput(draft.available)}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    available: fromLocalInput(e.target.value),
                  })
                }
                className="w-full rounded border border-neutral-300 px-3 py-2"
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor="wd-quiz-until"
                className="mb-1 block font-semibold"
              >
                Until
              </label>
              <input
                type="datetime-local"
                id="wd-quiz-until"
                value={toLocalInput(draft.until)}
                onChange={(e) =>
                  setDraft({ ...draft, until: fromLocalInput(e.target.value) })
                }
                className="w-full rounded border border-neutral-300 px-3 py-2"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
