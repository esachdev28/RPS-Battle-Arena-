import React, { useState } from 'react';
import './style.css'; // This is where all my styles are
// Import all components!
import ScoreBoard from './components/ScoreBoard';
import Choices from './components/Choices';
import Result from './components/Result';
import History from './components/History';

function App() {
  // All our game state variables
  // I tried to keep them simple like a beginner should!
  const [score, setScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [round, setRound] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);
  const [resultMessage, setResultMessage] = useState('Choose your move!');
  const [animClass, setAnimClass] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  // This function does the magic when you hit a button
  const play = (playerChoice) => {
    // Stop them from clicking while we wait
    setIsThinking(true);
    setResultMessage('... 🤖 ...');
    setAnimClass('');

    // Wait for 1 second like the old code did
    setTimeout(() => {
      // Pick random move for computer
      const moves = ['rock', 'paper', 'scissors'];
      const computerMove = moves[Math.floor(Math.random() * 3)];

      // Count the round!
      setRound((prev) => prev + 1);

      let result = '';
      if (playerChoice === computerMove) {
        result = 'DRAW';
      } else if (
        (playerChoice === 'rock' && computerMove === 'scissors') ||
        (playerChoice === 'paper' && computerMove === 'rock') ||
        (playerChoice === 'scissors' && computerMove === 'paper')
      ) {
        result = 'WIN';
      } else {
        result = 'LOSE';
      }

      // Update what we see after thinking 
      if (result === 'WIN') {
        setScore((prev) => prev + 1);
        setStreak((prev) => prev + 1);
        setResultMessage('You Win! 🎉');
        setAnimClass('pop-anim win-anim'); // Add the cool pop and win glow
      } else if (result === 'LOSE') {
        setComputerScore((prev) => prev + 1);
        setStreak(0); // Lose means score goes to 0
        setResultMessage('Computer Wins! 🛑');
        setAnimClass('shake-anim'); // Shake it because you lost
      } else {
        setResultMessage("It's a Draw! 🤝");
        setAnimClass('pop-anim');
      }

      // Add to history list but only keep last 5
      const historyItem = `You: ${playerChoice.charAt(0).toUpperCase() + playerChoice.slice(1)} | Comp: ${computerMove.charAt(0).toUpperCase() + computerMove.slice(1)}`;
      setHistory((prev) => {
        const newHistory = [historyItem, ...prev];
        if (newHistory.length > 5) {
          newHistory.pop(); // Take out the old one
        }
        return newHistory;
      });

      // Done thinking!
      setIsThinking(false);
    }, 1000);
  };

  // Turn everything back to how it started
  const resetGame = () => {
    setScore(0);
    setComputerScore(0);
    setRound(0);
    setStreak(0);
    setHistory([]);
    setResultMessage('Choose your move!');
    setAnimClass('');
    setIsThinking(false);
    console.log('Game has been reset! Good luck!');
  };

  return (
    <div className="game-container">
      <h1>Rock Paper Scissors</h1>
      
      {/* Passing all the info down to components */}
      <ScoreBoard 
        score={score} 
        computerScore={computerScore} 
        round={round} 
        streak={streak} 
      />

      <Result 
        resultMessage={resultMessage} 
        animClass={animClass} 
      />

      <Choices 
        onChoice={play} 
        isThinking={isThinking} 
      />

      <History 
        history={history} 
      />

      <button onClick={resetGame} className="reset-btn">Reset Game</button>
    </div>
  );
}

export default App;
