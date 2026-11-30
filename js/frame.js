// frame.js — shared by every page INSIDE the maze (not the landing page).
// Counts how often the player uses the "THE MAZE" logo to start over.
// js/landing.js reads the same counter to decide when to offer a hint.
//
// sessionStorage: the count is forgotten when the tab is closed,
// so every new visit (and every user tester) starts fresh.

const mazeLogo = document.querySelector('.maze-logo');

mazeLogo.addEventListener('click', () => {
  const returns = Number(sessionStorage.getItem('mazeReturns')) || 0;
  sessionStorage.setItem('mazeReturns', returns + 1);
});
