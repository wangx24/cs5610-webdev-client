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
  const graded = correct !== undefined;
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
    <div className="wd-question-view mb-6">
      {graded && (
        <span
          className={`inline-block rounded-t px-3 py-1 text-white ${
            correct ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {correct ? "Correct" : "Incorrect"}
        </span>
      )}
      <div className={`border ${border}`}>
        <div className="flex items-center border-b border-neutral-300 bg-neutral-100 px-5 py-3">
          <span className="text-xl font-semibold">Question {index + 1}</span>
          <span className="ms-auto font-semibold">
            {graded
              ? `${correct ? question.points : 0} / ${question.points} pts`
              : `${question.points} pts`}
          </span>
        </div>
        <div className="px-5 py-4">
          <div
            className="mb-4"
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
                className="flex items-center gap-3 border-t border-neutral-200 py-3"
              >
                <input
                  type="radio"
                  id={`${name}-${option.value}`}
                  name={name}
                  checked={answer === option.value}
                  disabled={readOnly}
                  onChange={() => onAnswer?.(option.value)}
                />
                <label
                  htmlFor={`${name}-${option.value}`}
                  className="whitespace-pre-line"
                >
                  {option.text}
                </label>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
