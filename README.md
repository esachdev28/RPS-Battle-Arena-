# 🪨 📄 ✂️ My Epic Rock Paper Scissors Game! (React Version)

Hi! This is a Rock Paper Scissors game I built for my project. I upgraded it from simple HTML and JavaScript to **React**! It's more than just a simple game because I added some cool features like streaks and history moves (which was a bit hard for me but I did it!). 

Now I'm using **Functional Components** and **useState** for all the stats! 🚀

### Why I made this?
I wanted a game that looks modern with some "glass" effects and colors. I also added some delays so it feels like the computer is actually thinking what to pick. 🤖

### Built with:
- **React (useState):** For all the numbers and logic!
- **HTML + CSS:** Same cool design but now inside React components.
- **Vite:** To make it really fast during development.

### Cool Features:
- **Round Counter:** Keep track of how many times we've played.
- **Win Streak:** See how many times you win in a row (fires 🔥).
- **History List:** Shows the last 5 rounds so you can see if the computer is cheating (it's not, it's random!).
- **Reset Button:** One click and everything goes back to 0.
- **Cool Animations:** The text pops when you win and shakes when you lose.

### How to play:
1. Run `npm install` to get the React files (if you don't have them).
2. Type `npm run dev` in your terminal.
3. Click on the link it gives you (like `http://localhost:5173`).
4. Click on Rock, Paper, or Scissors (they have big buttons with emojis!).
5. Wait for 1 second... computer will show the result!
6. Try to get a high win streak!

### What I learned from this React version:
- **Components:** How to break my game into smaller files like `ScoreBoard.jsx` and `Choices.jsx`.
- **State Management:** Using `useState` instead of `document.getElementById` to change text. It's much cleaner!
- **Props:** Passing my scores and functions down to other components.
- **Hooks:** Learning how `useEffect` could work (but I kept it simple with `setTimeout`).
- **Lists:** Using `.map()` to show my history list on the screen.

### Future Ideas:
- Add some sound effects (like a "pop" when clicking or "clap" when winning).
- Make it multiplayer if I learn how to use a database.
- Better mobile view for small screens.
- Maybe a "hard mode" where the bot actually predicts your moves!

Hope you like my React game! 🎮🔥
