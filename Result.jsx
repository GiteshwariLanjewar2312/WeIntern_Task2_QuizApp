function Result({ username, score, setLanguage, setShowResult }) {
  return (
    <div className="card">
      <h2>Quiz Completed 🎉</h2>
      <h3>{username}</h3>
      <p>Your Score</p>
      <h1>
        {score} / 10
      </h1>
      <button
        onClick={() => {
          setLanguage("");
          setShowResult(false);
        }}
      >
        Retake Quiz
      </button>
    </div>
  );
}

export default Result;
