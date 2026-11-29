// 1. Icons for Round 1 (Easy: 8 pairs) and Round 2 (Hard: 10 pairs)
const easyIcons = ["🍎", "🍌", "🍇", "🍒", "🍉", "🍍", "🥝", "🍑"];
const hardIcons = ["🍎", "🍌", "🍇", "🍒", "🍉", "🍍", "🥝", "🍑", "🍓", "🥥"];

const board = document.getElementById("board");
const movesText = document.getElementById("moves");
const timeText = document.getElementById("time");
const messageText = document.getElementById("message");
const restartBtn = document.getElementById("restart");
const easyBtn = document.getElementById("easy-btn");
const hardBtn = document.getElementById("hard-btn");
const nextBtn = document.getElementById("next-btn");

let round = 1, activeIcons = easyIcons;
let firstCard = null, secondCard = null, lockBoard = false;
let moves = 0, matches = 0, seconds = 0, timer = null, mismatchTimer = null;

// 2. Fisher-Yates shuffle: mixes the cards randomly
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = list[i];
    list[i] = list[j];
    list[j] = temp;
  }
  return list;
}

// 3. Starts or restarts the selected round (Easy or Hard)
function startGame() {
  clearInterval(timer);
  clearTimeout(mismatchTimer);
  timer = null;
  firstCard = null; secondCard = null; lockBoard = false;
  moves = 0; matches = 0; seconds = 0;
  activeIcons = round === 2 ? hardIcons : easyIcons;

  easyBtn.classList.toggle("active", round === 1);
  hardBtn.classList.toggle("active", round === 2);
  board.className = round === 2 ? "board hard" : "board";

  movesText.textContent = 0;
  timeText.textContent = 0;
  messageText.textContent = "";
  nextBtn.hidden = true;
  board.innerHTML = "";

  const deck = shuffle(activeIcons.concat(activeIcons));
  deck.forEach(function (emoji) {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.emoji = emoji;
    card.innerHTML = '<div class="card-inner"><div class="card-back">?</div><div class="card-front">' + emoji + "</div></div>";
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

