export default function QuizHeader({ currentIndex, total, timeLeft }) {
  const progress = ((currentIndex + 1) / total) * 100;
  const isLow = timeLeft <= 5

  return (
     <div className="quiz-header">
      <div className="header-top">
        <span className="question-label">
          Savol {currentIndex + 1} / {total}
        </span>
        <span className={`timer ${isLow ? "timer-danger" : ""}`}>
          ⏱ {timeLeft}s
        </span>
      </div>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}