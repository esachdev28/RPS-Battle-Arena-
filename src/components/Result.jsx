import React from 'react';

// This is where we show if you won, lost or if it was a tie
// I add different classes to make it bounce or shake!
function Result({ resultMessage, animClass }) {
  return (
    <div 
        id="resultDisplay" 
        className={`result-message ${animClass}`}
    >
        {resultMessage}
    </div>
  );
}

export default Result;
