import { FaPlus, FaTrash } from "react-icons/fa";
import { type Question } from "../../../../../../store/quizzesStore";
export default function MultipleChoiceEditor({
  question,
  setQuestion,
}: {
  question: Question;
  setQuestion: (question: Question) => void;
}) {
  const addChoice = () =>
    setQuestion({
      ...question,
      choices: [
        ...question.choices,
        { _id: crypto.randomUUID(), text: "", correct: false },
      ],
    });
  const updateChoiceText = (choiceId: string, text: string) =>
    setQuestion({
      ...question,
      choices: question.choices.map((c) =>
        c._id === choiceId ? { ...c, text } : c,
      ),
    });
  // Only one choice is correct.
  const markCorrect = (choiceId: string) =>
    setQuestion({
      ...question,
      choices: question.choices.map((c) => ({
        ...c,
        correct: c._id === choiceId,
      })),
    });
  const removeChoice = (choiceId: string) =>
    setQuestion({
      ...question,
      choices: question.choices.filter((c) => c._id !== choiceId),
    });
  return (
    <div className="wd-mc-editor">
      <p className="mb-2 text-sm text-neutral-600">
        Enter the answers and select the correct one.
      </p>
      {question.choices.map((choice) => (
        <div key={choice._id} className="mb-2 flex items-center gap-2">
          <input
            type="radio"
            name={`wd-correct-${question._id}`}
            checked={choice.correct === true}
            onChange={() => markCorrect(choice._id)}
          />
          <span
            className={`w-32 text-sm ${
              choice.correct ? "font-semibold text-green-700" : ""
            }`}
          >
            {choice.correct ? "Correct Answer" : "Possible Answer"}
          </span>
          <input
            value={choice.text}
            placeholder="Answer text"
            onChange={(e) => updateChoiceText(choice._id, e.target.value)}
            className="flex-1 rounded border border-neutral-300 px-2 py-1"
          />
          <FaTrash
            className="cursor-pointer text-red-600"
            onClick={() => removeChoice(choice._id)}
          />
        </div>
      ))}
      <button
        type="button"
        className="inline-flex items-center gap-1 text-sm text-red-600"
        onClick={addChoice}
      >
        <FaPlus /> Add Another Answer
      </button>
    </div>
  );
}
