import React from 'react';

// This shows all the numbers at the top
// I put it in a separate file to keep it tidy
function ScoreBoard({ score, computerScore, round, streak }) {
  return (
    <div className="stats-grid">
      <div className="stat-box">
        <p>My Score</p>
        <h2 id="playerScore">{score}</h2>
      </div>
      <div className="stat-box">
        <p>Computer Score</p>
        <h2 id="computerScore">{computerScore}</h2>
      </div>
      <div className="stat-box">
        <p>Round</p>
        <h2 id="roundCount">{round}</h2>
      </div>
      <div className="stat-box">
        <p>Win Streak</p>
        <h2 id="winStreak">{streak} 🔥</h2>
      </div>
    </div>
  );
}

export default ScoreBoard;
