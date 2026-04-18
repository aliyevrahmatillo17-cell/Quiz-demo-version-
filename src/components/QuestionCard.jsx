import OptionButton from "./OptionButton";

export default function QuestionCard({ question, selected, answered, onSelect }) {
  return (
    <div className="question-card">
      <span className="category-badge">{question.category}</span>
      <h2 className="question-text">{question.question}</h2>

      <div className="options-list">
        {question.options.map((option, index) => (
          <OptionButton
            key={index}
            text={option}
            index={index}
            selected={selected}
            correct={question.correct}
            answered={answered}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}