import { useEffect, useState } from "react";

function Quiz({ language, username, setScore, setShowResult }) {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [timer, setTimer] = useState(15);
  const [localScore, setLocalScore] = useState(0);
  const [loading, setLoading] = useState(true);
  const [disableOptions, setDisableOptions] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/api/questions/${language}`)
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [language]);

  useEffect(() => {
    if (loading) return;

    if (timer === 0) {
      handleNext();
      return;
    }

    const interval = setInterval(() => {
      setTimer((t) => t - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer, loading]);

  const handleOptionClick = (option) => {
    if (disableOptions) return;

    setDisableOptions(true);

    if (option === questions[current].answer) {
      setLocalScore((prev) => prev + 1);
    }

    setTimeout(() => {
      handleNext();
    }, 500);
  };

  const handleNext = () => {
    setDisableOptions(false);

    if (current + 1 === questions.length) {
      setScore(localScore);
      setShowResult(true);
      saveScoreToBackend(localScore);
    } else {
      setCurrent((prev) => prev + 1);
      setTimer(15);
    }
  };

  const saveScoreToBackend = async (finalScore) => {
  if (!username || !language || finalScore === undefined) {
    console.error("Invalid data for saving score:", { username, language, finalScore });
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, language, score: finalScore }),
    });
    if (!response.ok) {
      const errorText = await response.text();
      console.error("Failed to save score:", errorText);
    } else {
      console.log("Score saved successfully on backend");
    }
  } catch (err) {
    console.error("Network error while saving score:", err);
  }
};


  if (loading) return <h3>Loading questions...</h3>;
  if (!questions.length) return <h3>No questions available for {language}</h3>;

  return (
    <div className="quiz-card">
      <h2>{language} Quiz</h2>
      <p>
        Question {current + 1} / {questions.length}
      </p>
      <h3>{questions[current].question}</h3>
      {questions[current].options.map((opt) => (
        <button
          key={opt}
          onClick={() => handleOptionClick(opt)}
          disabled={disableOptions}
        >
          {opt}
        </button>
      ))}
      <p>Time Left: {timer}s</p>
    </div>
  );
}

export default Quiz;
