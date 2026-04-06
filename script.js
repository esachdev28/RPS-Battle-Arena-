// This is where we keep track of our variables!
// Scores, rounds, streak, and history
let pScore = 0;
let cScore = 0;
let roundNumber = 0;
let streak = 0;
let moveHistory = []; // We will store moves in this array

// This function runs when we click a choice button!
function play(playerChoice) {
    // First disable buttons so people don't click too fast
    disableButtons(true);

    // Show a "Thinking..." message while we wait
    let resultText = document.getElementById("resultDisplay");
    resultText.innerText = "... 🤖 ...";
    
    // The computer picks a move randomly!
    let computerMove = "rock";
    let randomNum = Math.floor(Math.random() * 3); // Gets 0, 1, or 2

    if (randomNum === 0) {
        computerMove = "rock";
    } else if (randomNum === 1) {
        computerMove = "paper";
    } else {
        computerMove = "scissors";
    }

    // Wait for 1 second before showing the result!
    // This makes it feel like the computer is actually thinking
    setTimeout(function() {
        
        // Increase the round number only when the result is shown!
        roundNumber = roundNumber + 1;
        document.getElementById("roundCount").innerText = roundNumber;

        let result = "";
        
        // This is all the logic for who wins
        if (playerChoice === computerMove) {
            result = "DRAW";
        } else if (
            (playerChoice === "rock" && computerMove === "scissors") ||
            (playerChoice === "paper" && computerMove === "rock") ||
            (playerChoice === "scissors" && computerMove === "paper")
        ) {
            result = "WIN";
        } else {
            result = "LOSE";
        }

        // Update scores and streaks based on the result!
        if (result === "WIN") {
            pScore = pScore + 1;
            streak = streak + 1;
            resultText.innerText = "You Win! 🎉";
            resultText.className = "result-message pop-anim win-anim"; // Add cool animations
        } else if (result === "LOSE") {
            cScore = cScore + 1;
            streak = 0; // Reset streak if you lose!
            resultText.innerText = "Computer Wins! 🛑";
            resultText.className = "result-message shake-anim"; // Add shake animation
        } else {
            // result is DRAW
            // We don't reset the streak on a draw anymore!
            resultText.innerText = "It's a Draw! 🤝";
            resultText.className = "result-message pop-anim";
        }

        // Update the numbers on the screen
        document.getElementById("playerScore").innerText = pScore;
        document.getElementById("computerScore").innerText = cScore;
        document.getElementById("winStreak").innerText = streak + " 🔥";

        // Add to history!
        // We only want the last 5 moves
        let historyMsg = "You: " + playerChoice.charAt(0).toUpperCase() + playerChoice.slice(1) + " | Comp: " + computerMove.charAt(0).toUpperCase() + computerMove.slice(1);
        moveHistory.unshift(historyMsg); // Put at the start
        if(moveHistory.length > 5) {
            moveHistory.pop(); // Remove the oldest one if more than 5
        }
        updateHistoryUI(); // Refresh the list on screen

        // Enable buttons again so we can play another round!
        disableButtons(false);

    }, 1000); // 1000ms is 1 second
}

// Function to update the history list onscreen
function updateHistoryUI() {
    let list = document.getElementById("historyList");
    list.innerHTML = ""; // Clear current list
    
    // For loop to add each item
    for(let i = 0; i < moveHistory.length; i++) {
        let li = document.createElement("li");
        li.innerText = moveHistory[i];
        list.appendChild(li);
    }
}

// Helper to disable/enable buttons while computer is "thinking"
function disableButtons(status) {
    document.getElementById("rockBtn").disabled = status;
    document.getElementById("paperBtn").disabled = status;
    document.getElementById("scissorsBtn").disabled = status;
}

// This function resets everything back to the start!
function resetGame() {
    pScore = 0;
    cScore = 0;
    roundNumber = 0;
    streak = 0;
    moveHistory = [];

    // Reset all the text on the screen!
    document.getElementById("playerScore").innerText = "0";
    document.getElementById("computerScore").innerText = "0";
    document.getElementById("roundCount").innerText = "0";
    document.getElementById("winStreak").innerText = "0 🔥";
    document.getElementById("resultDisplay").innerText = "Choose your move!";
    document.getElementById("resultDisplay").className = "result-message";
    document.getElementById("historyList").innerHTML = "";
    
    // Just a little hint to the user
    console.log("Game has been reset! Good luck!");
}
