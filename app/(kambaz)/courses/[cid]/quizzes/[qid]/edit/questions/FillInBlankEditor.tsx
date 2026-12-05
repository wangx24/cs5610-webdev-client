import { FaPlus, FaTrash } from "react-icons/fa";
import { type Question } from "../../../../../../store/quizzesStore";
export default function FillInBlankEditor({
  question,
  setQuestion,
}: {
  question: Question;
  setQuestion: (question: Question) => void;
}) {
  const answers = question.possibleAnswers;
  const setAnswers = (possibleAnswers: string[]) =>
    setQuestion({ ...question, possibleAnswers });
  return (
    <div className="wd-fib-editor">
      <p className="mb-2 text-sm text-neutral-600">
        Enter every accepted answer. Case and extra spaces are ignored.
      </p>
      {answers.map((answer, index) => (
        <div key={index} className="mb-2 flex items-center gap-2">
          <span className="w-32 text-sm">Possible Answer</span>
          <input
            value={answer}
            placeholder="Answer text"
            onChange={(e) =>
              setAnswers(
                answers.map((a, i) => (i === index ? e.target.value : a)),
              )
            }
            className="flex-1 rounded border border-neutral-300 px-2 py-1"
          />
          <FaTrash
            className="cursor-pointer text-red-600"
            onClick={() => setAnswers(answers.filter((_, i) => i !== index))}
          />
        </div>
      ))}
      <button
        type="button"
        className="inline-flex items-center gap-1 text-sm text-red-600"
        onClick={() => setAnswers([...answers, ""])}
      >
        <FaPlus /> Add Another Answer
      </button>
    </div>
  );
}
