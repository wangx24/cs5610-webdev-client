import { type Question } from "../../../../../../store/quizzesStore";
export default function TrueFalseEditor({
  question,
  setQuestion,
}: {
  question: Question;
  setQuestion: (question: Question) => void;
}) {
  return (
    <div className="wd-tf-editor">
      <p className="mb-2 text-sm text-neutral-600">
        Select the correct answer.
      </p>
      {[true, false].map((value) => (
        <div key={String(value)} className="mb-2 flex items-center gap-2">
          <input
            type="radio"
            id={`wd-tf-${question._id}-${value}`}
            name={`wd-tf-${question._id}`}
            checked={question.correctAnswer === value}
            onChange={() => setQuestion({ ...question, correctAnswer: value })}
          />
          <label
            htmlFor={`wd-tf-${question._id}-${value}`}
            className={
              question.correctAnswer === value
                ? "font-semibold text-green-700"
                : ""
            }
          >
            {value ? "True" : "False"}
          </label>
        </div>
      ))}
    </div>
  );
}
