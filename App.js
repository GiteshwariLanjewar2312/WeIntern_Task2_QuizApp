import React, { useState } from "react";
import StartQuiz from "./components/StartQuiz";
import LanguageSelect from "./components/LanguageSelect";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import Leaderboard from "./components/Leaderboard";
import "./styles.css";

function App() {
  const [username, setUsername] = useState("");
  const [language, setLanguage] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  return (
    <div>
      {!username && <StartQuiz setUsername={setUsername} />}
      {username && !language && <LanguageSelect setLanguage={setLanguage} />}
      {username && language && !showResult && (
        <Quiz
          username={username}
          language={language}
          setScore={setScore}
          setShowResult={setShowResult}
        />
      )}
      {showResult && (
        <>
          <Result
            username={username}
            score={score}
            setLanguage={setLanguage}
            setShowResult={setShowResult}
          />
          <Leaderboard />
        </>
      )}
    </div>
  );
}

export default App;
