import React from 'react';

// This keeps track of what you picked before
// It only shows the last 5 because my screen gets too full
function History({ history }) {
  return (
    <div className="history-section">
      <h3>Recent Moves</h3>
      <ul id="historyList">
        {history.map((move, index) => (
          <li key={index}>{move}</li>
        ))}
      </ul>
    </div>
  );
}

export default History;
