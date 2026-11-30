// terminal.js — the goose quiz (GOOSE.EXE).
//
// 1. Loads data/quiz.json (texts + questions).
// 2. Shows one question at a time with options a–d (buttons, or keys A–D).
// 3. Right answer: short comment, next question. All right: the win box with a link on.
// 4. Wrong answer: comment + honking goose + "Better go do your research...",
//    then after a countdown the player is sent back to the wiki.

const intro = document.getElementById('intro');
const quiz = document.getElementById('quiz');
const progress = document.getElementById('progress');
const questionText = document.getElementById('question');
const options = document.getElementById('options');
const feedback = document.getElementById('feedback');
const taunt = document.getElementById('taunt');
const tauntComment = document.getElementById('taunt-comment');
const tauntText = document.getElementById('taunt-text');
const tauntLink = document.getElementById('taunt-link');
const countdown = document.getElementById('countdown');
const win = document.getElementById('win');
const winText = document.getElementById('win-text');
const winLink = document.getElementById('win-link');

const NEXT_QUESTION_DELAY = 1200;  // ms the "correct" comment stays visible

let data = null;      // the whole quiz.json
let current = 0;      // index of the question on screen
let locked = false;   // ignore answers while a reply is showing

// ---------- showing a question ----------

function showQuestion() {
  const q = data.questions[current];

  progress.textContent = `QUESTION ${current + 1} / ${data.questions.length}`;
  questionText.textContent = q.question;
  feedback.textContent = '';
  options.replaceChildren();

  // one button per option: "a) …", "b) …"
  for (const [letter, text] of Object.entries(q.options)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option';
    button.dataset.letter = letter;

    const letterSpan = document.createElement('span');
    letterSpan.className = 'option-letter';
    letterSpan.textContent = letter.toUpperCase();

    const textSpan = document.createElement('span');
    textSpan.textContent = text;

    button.append(letterSpan, textSpan);
    const item = document.createElement('li');
    item.append(button);
    options.append(item);
  }

  locked = false;
  options.querySelector('button').focus();
}

// ---------- answering ----------

function answer(letter) {
  if (locked) return;
  const q = data.questions[current];
  if (!(letter in q.options)) return;  // e.g. key D on a question with only a–c
  locked = true;

  const buttons = options.querySelectorAll('.option');
  buttons.forEach((button) => { button.disabled = true; });
  const chosen = options.querySelector(`[data-letter="${letter}"]`);

  if (letter === q.answer) {
    chosen.classList.add('is-correct');
    feedback.textContent = q.right || data.correctComment;
    setTimeout(nextQuestion, NEXT_QUESTION_DELAY);
  } else {
    chosen.classList.add('is-wrong');
    showTaunt(q.wrong);
  }
}

function nextQuestion() {
  current += 1;
  if (current < data.questions.length) {
    showQuestion();
  } else {
    showWin();
  }
}

// ---------- wrong: honk + back to the wiki ----------

function showTaunt(comment) {
  quiz.hidden = true;
  intro.hidden = true;
  feedback.textContent = '';

  tauntComment.textContent = comment || '';
  tauntText.textContent = data.taunt;
  tauntLink.href = data.wrongRedirect;
  taunt.hidden = false;
  taunt.focus();

  let secondsLeft = data.redirectSeconds;
  countdown.textContent = secondsLeft;

  const timer = setInterval(() => {
    secondsLeft -= 1;
    countdown.textContent = secondsLeft;
    if (secondsLeft <= 0) {
      clearInterval(timer);
      window.location.href = data.wrongRedirect;
    }
  }, 1000);
}

// ---------- all right: on to the next part ----------

function showWin() {
  quiz.hidden = true;
  feedback.textContent = '';
  winText.textContent = data.win.text;
  winLink.href = data.win.href;
  winLink.textContent = data.win.label;
  win.hidden = false;
  winLink.focus();
}

// ---------- input ----------

// clicks: one listener on the list catches every option button
options.addEventListener('click', (event) => {
  const button = event.target.closest('.option');
  if (button) answer(button.dataset.letter);
});

// keys A–D (only while the quiz is on screen)
document.addEventListener('keydown', (event) => {
  if (!data || quiz.hidden || event.ctrlKey || event.metaKey || event.altKey) return;
  const letter = event.key.toLowerCase();
  if (['a', 'b', 'c', 'd'].includes(letter)) answer(letter);
});

// ---------- start ----------

async function loadQuiz() {
  try {
    const response = await fetch('data/quiz.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    data = await response.json();
  } catch (error) {
    intro.textContent = 'ERROR: QUIZ.JSON NOT FOUND. (Open the page via http://localhost, not file://)';
    console.error('Could not load data/quiz.json:', error);
    return;
  }

  intro.textContent = data.intro;
  quiz.hidden = false;
  showQuestion();
}

loadQuiz();
