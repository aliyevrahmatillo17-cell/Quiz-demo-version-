export default function ResultScreen({ answers, totalTime, onRestart }) {
  
  const correctCount = answers.filter(a => a.selected === a.correct).length; 
  const wrongCount = answers.length - correctCount;
  const percentage = Math.round((correctCount / answers.length) * 100);

  const minutes = Math.floor(totalTime / 60);
  const seconds = totalTime % 60;
  const timeStr = minutes > 0 ? `${minutes}: ${String(seconds).padStart(2, "0")}` : `${seconds} soniya`

  return (
    <div className="result-screen">
      <h1>Natija</h1>

       <div className="stats-grid">
        <div className="stat-card">
          <p className="stat-label">✅ To'g'ri</p>
          <p className="stat-value green">{correctCount}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">❌ Xato</p>
          <p className="stat-value red">{wrongCount}</p>
        </div>
        <div className="stat-card">
          <p className="stat-label">⏱ Vaqt</p>
          <p className="stat-value">{timeStr}</p>
        </div>
      </div>

      <p className="percentage-label">Natija: {percentage}%</p>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <button className="restart-btn" onClick={onRestart}>
        🔄 Qayta boshlash
      </button>
    </div>
  );
}