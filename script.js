const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const newGameButton = document.getElementById("newGame");
let currentPlayer = "🐱";
let gameOver = false;

let board = [
  "", "", "",
  "", "", "",
  "", "", ""
];

const winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (gameOver || board[index] !== "") {
      return;
    }
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    if (checkWinner()) {
      return;
    }

    if (checkDraw()) {
      statusText.textContent = "It's a Draw!!";
      gameOver = true;
      return;
    }

    currentPlayer = currentPlayer === "🐱" ? "🐰":"🐱";
    statusText.textContent =
      currentPlayer + " Turn";
  });
});

function checkWinner() {
  for (const pattern of winPatterns) {
    const [a,b,c] = pattern;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      statusText.textContent = board[a] + " Wins!!";
      gameOver = true;
      return true;
    }
  }
  return false;
}

function checkDraw() {
  return board.every( cell => cell !== "");
}
newGameButton.addEventListener("click", resetGame);

function resetGame() {
  board = [
    "", "", "",
    "", "", "",
    "", "", ""
  ];
  gameOver = false;
  currentPlayer = "🐱";
  statusText.textContent = "🐱 Turn";
  cells.forEach(cell => {
    cell.textContent = "";
  });
}