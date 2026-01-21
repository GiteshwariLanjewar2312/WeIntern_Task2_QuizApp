import { useState } from "react";

function StartQuiz({ setUsername }) {
  const [name, setName] = useState("");

  const handleStart = () => {
    if (name.trim() === "") {
      alert("Please enter your name");
      return;
    }
    setUsername(name.trim());
  };

  return (
    <div className="card">
      <h2>Enter Your Name</h2>
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleStart}>START</button>
    </div>
  );
}

export default StartQuiz;
