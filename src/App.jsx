import { useState, useEffect, useCallback } from "react";
import { questions } from "./data/questions";
import QuizHeader from "./components/QuizHeader";
import QuestionCard from "./components/QuestionCard";
import ResultScreen from "./components/ResultScreen";

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(15);
  const [totalTime, setTotalTime] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleNext = useCallback(() => {
    setCurrentIndex(prev => {
      if (prev + 1 < questions.length) {
        return prev + 1;
      } else {
        setIsFinished(true);
        return prev;
      }
    });
    setSelected(null);
    setTimeLeft(15);
  }, []);

  useEffect(() => {
    if (isFinished) return;
    const id = setInterval(() => {
      setTimeLeft(prev => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [currentIndex, isFinished]);

  useEffect(() => {
  if (timeLeft === 0) {
    const id = setTimeout(handleNext, 0);
    return () => clearTimeout(id);
  }
}, [timeLeft, handleNext]);

  useEffect(() => {
    if (isFinished) return;
    const id = setInterval(() => {
      setTotalTime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [isFinished]);

  function handleSelect(index) {
    if (selected !== null) return;
    setSelected(index);
    setAnswers(prev => [
      ...prev,
      {
        id: questions[currentIndex].id,
        selected: index,
        correct: questions[currentIndex].correct,
      },
    ]);
  }

  function handleRestart() {
    setCurrentIndex(0);
    setSelected(null);
    setAnswers([]);
    setTimeLeft(15);
    setTotalTime(0);
    setIsFinished(false);
  }

  if (isFinished) {
    return (
      <div className="app">
        <ResultScreen
          answers={answers}
          totalTime={totalTime}
          onRestart={handleRestart}
        />
      </div>
    );
  }

  return (
    <div className="app">
      <QuizHeader
        currentIndex={currentIndex}
        total={questions.length}
        timeLeft={timeLeft}
      />
      <QuestionCard
        question={questions[currentIndex]}
        selected={selected}
        answered={selected !== null}
        onSelect={handleSelect}
      />
      {selected !== null && (
        <button className="next-btn" onClick={handleNext}>
          {currentIndex + 1 < questions.length ? "Keyingi savol →" : "Natijani ko'rish"}
        </button>
      )}
    </div>
  );
}