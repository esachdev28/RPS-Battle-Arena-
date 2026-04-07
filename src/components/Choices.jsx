import React from 'react';

// This is where you pick if you want rock, paper or scissors
// I added a disabled feature so you can't click while computer thinks!
function Choices({ onChoice, isThinking }) {
  return (
    <div className="choices">
      <button 
        onClick={() => onChoice('rock')} 
        className="choice-btn" 
        id="rockBtn"
        disabled={isThinking}
      >
        <span className="emoji">🪨</span>
        <span>Rock</span>
      </button>
      <button 
        onClick={() => onChoice('paper')} 
        className="choice-btn" 
        id="paperBtn"
        disabled={isThinking}
      >
        <span className="emoji">📄</span>
        <span>Paper</span>
      </button>
      <button 
        onClick={() => onChoice('scissors')} 
        className="choice-btn" 
        id="scissorsBtn"
        disabled={isThinking}
      >
        <span className="emoji">✂️</span>
        <span>Scissors</span>
      </button>
    </div>
  );
}

export default Choices;
