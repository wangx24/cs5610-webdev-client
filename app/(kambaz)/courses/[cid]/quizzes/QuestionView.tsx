import { FaCheck, FaTimes } from "react-icons/fa";
import { type Question } from "../../../store/quizzesStore";
// One question as a student sees it. Without onAnswer it is read-only;
// with `correct` set it shows the result.
export default function QuestionView({
  question,
  index,
  answer,
  onAnswer,
  correct,
}: {
  question: Question;
  index: number;
  answer: string;
  onAnswer?: (answer: string) => void;
  correct?: boolean;
}) {
  const readOnly = !onAnswer;
  const name = `wd-answer-${question._id}`;
  const options =
    question.type === "TRUE_FALSE"
      ? [
          { value: "true", text: "True" },
          { value: "false", text: "False" },
        ]
      : question.choices.map((c) => ({ value: c._id, text: c.text }));
  let border = "border-neutral-300";
  if (correct === true) border = "border-green-600";
  if (correct === false) border = "border-red-600";
  return (
    <div className={`wd-question-view mb-4 rounded border ${border}`}>
      <div className="flex items-center gap-2 border-b border-neutral-300 bg-neutral-100 p-3">
        {correct === true && <FaCheck className="text-green-600" />}
        {correct === false && <FaTimes className="text-red-600" />}
        <b>
          Question {index + 1}: {question.title}
        </b>
        <span className="ms-auto text-sm">{question.points} pts</span>
      </div>
      <div className="p-3">
        <div
          className="mb-3"
          dangerouslySetInnerHTML={{ __html: question.question }}
        />
        {question.type === "FILL_IN_BLANK" ? (
          <input
            value={answer}
            readOnly={readOnly}
            placeholder={readOnly ? "(no answer)" : "Your answer"}
            onChange={(e) => onAnswer?.(e.target.value)}
            className="w-full max-w-md rounded border border-neutral-300 px-2 py-1"
          />
        ) : (
          options.map((option) => (
            <div
              key={option.value}
              className="flex items-center gap-2 border-t border-neutral-200 py-2"
            >
              <input
                type="radio"
                id={`${name}-${option.value}`}
                name={name}
                checked={answer === option.value}
                disabled={readOnly}
                onChange={() => onAnswer?.(option.value)}
              />
              <label htmlFor={`${name}-${option.value}`}>{option.text}</label>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
