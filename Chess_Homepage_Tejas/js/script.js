// Starting 64 squares of the chessboard
var startPieces = [
  'bR', 'bN', 'bB', 'bQ', 'bK', 'bB', 'bN', 'bR',
  'bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP',
  '', '', '', '', '', '', '', '',
  '', '', '', '', '', '', '', '',
  '', '', '', '', '', '', '', '',
  '', '', '', '', '', '', '', '',
  'wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP',
  'wR', 'wN', 'wB', 'wQ', 'wK', 'wB', 'wN', 'wR'
];

// Game state variables
var board = [];
var selectedIndex = -1;
var moves = 0;
var minutes = 10;
var seconds = 600;
var timerId = null;

// Page elements
var boardEl = document.getElementById('chessboard');
var statusEl = document.getElementById('statusText');
var moveCountEl = document.getElementById('moveCount');
var timerEl = document.getElementById('timer');
var sidebarEl = document.getElementById('sidebar');

// Show timer text in MM:SS format
function showTimer() {
  var m = Math.floor(seconds / 60);
  var s = seconds % 60;

  if (m < 10) {
    m = '0' + m;
  }
  if (s < 10) {
    s = '0' + s;
  }

  timerEl.textContent = m + ':' + s;
}

// Start the 1-second countdown timer
function startTimer() {
  if (timerId !== null) {
    return;
  }

  timerId = setInterval(function () {
    if (seconds > 0) {
      seconds = seconds - 1;
      showTimer();
    } else {
      clearInterval(timerId);
      timerId = null;
      alert('Time is up!');
    }
  }, 1000);
}

// Change time control (1 min, 5 min, 10 min)
function setTime(mins, btn) {
  minutes = mins;
  seconds = mins * 60;
  clearInterval(timerId);
  timerId = null;
  showTimer();

  var allBtns = document.querySelectorAll('.time-btn');
  for (var i = 0; i < allBtns.length; i++) {
    allBtns[i].className = 'time-btn';
  }
  btn.className = 'time-btn active';
}

// Draw all 64 squares and piece images on the board
function drawBoard() {
  boardEl.innerHTML = '';

  for (var i = 0; i < 64; i++) {
    var sq = document.createElement('button');
    var row = Math.floor(i / 8);
    var col = i % 8;

    if ((row + col) % 2 === 0) {
      sq.className = 'square light';
    } else {
      sq.className = 'square dark';
    }

    if (i === selectedIndex) {
      sq.className = sq.className + ' selected';
    }

    if (board[i] !== '') {
      sq.innerHTML = '<img src="images/chess-assets/pieces/' + board[i] + '.svg" alt="' + board[i] + '">';
    }

    sq.setAttribute('onclick', 'clickSquare(' + i + ')');
    boardEl.appendChild(sq);
  }
}

// Click a square to select or move a chess piece
function clickSquare(index) {
  if (selectedIndex === -1) {
    if (board[index] !== '') {
      selectedIndex = index;
      statusEl.textContent = 'Piece selected. Click a target square.';
      drawBoard();
    }
    return;
  }

  if (selectedIndex !== index) {
    board[index] = board[selectedIndex];
    board[selectedIndex] = '';
    moves = moves + 1;
    moveCountEl.textContent = 'Moves: ' + moves;
    statusEl.textContent = 'Move #' + moves + ' played!';

    if (moves === 1) {
      startTimer();
    }
  }

  selectedIndex = -1;
  drawBoard();
}

// Reset board and timer back to start
function resetBoard() {
  board = startPieces.slice();
  selectedIndex = -1;
  moves = 0;
  moveCountEl.textContent = 'Moves: 0';
  statusEl.textContent = 'White turn: click any piece to select.';

  seconds = minutes * 60;
  clearInterval(timerId);
  timerId = null;
  showTimer();
  drawBoard();
}

// Mobile menu button
document.getElementById('menuBtn').onclick = function () {
  sidebarEl.classList.toggle('show');
};

// Reset button
document.getElementById('resetBtn').onclick = resetBoard;

// Play Now button
document.getElementById('playNowBtn').onclick = function () {
  resetBoard();
  startTimer();
  alert('Game started! Make your first move.');
};

// Log In button
document.getElementById('loginBtn').onclick = function () {
  var user = prompt('Enter username to Log In:');
  if (user) {
    document.getElementById('userName').textContent = user;
    document.getElementById('bottomPlayer').textContent = '♔ ' + user;
  }
};

// Sign Up button
function signUpUser() {
  var user = prompt('Create a username:');
  if (user) {
    document.getElementById('userName').textContent = user;
    document.getElementById('bottomPlayer').textContent = '♔ ' + user;
    alert('Account created for ' + user + '!');
  }
}

document.getElementById('signupBtn').onclick = signUpUser;
document.getElementById('ctaBtn').onclick = signUpUser;

// Load board when page opens
resetBoard();
