const LETTERS = ["A", "B", "C", "D"];
export default function OptionButton({ text, index, selected, correct, answered, onSelect }) {
  const getClassName = () => {
    if (!answered) return "option-btn";
    if (index === correct) return "option-btn correct";
    if (index === selected) return "option-btn wrong";
    return "option-btn";
  }

  return (
    <button
    className={getClassName()}
    disabled={answered}
    onClick={() => onSelect(index)}
    >
      <span className="option-letter">{LETTERS[index]}</span>
      {text}
    </button>
  );
}