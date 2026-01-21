import { useEffect, useState } from "react";

function Leaderboard() {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/leaderboard")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched leaderboard data:", data);
        setScores(data);
      })
      .catch((e) => {
        console.error("Failed to fetch leaderboard:", e);
        setScores([]);
      });
  }, []);

  return (
    <div className="card">
      <h2>Leaderboard 🏆</h2>
      {scores.length === 0 && <p>No scores yet</p>}
      {scores.map((s, i) => (
        <p key={i}>
          {i + 1}. {s.username || "Unknown"} ({s.language || "N/A"}) - {s.score}
        </p>
      ))}
    </div>
  );
}

export default Leaderboard;
