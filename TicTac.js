let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let gameOver = false;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const resetGame = () => {
  gameOver = false;
  boxes.forEach(box => {
    box.innerText = "";
    box.className = "box";
    box.disabled = false;
  });
  msgContainer.classList.add("hide");
};

boxes.forEach((box, index) => {
  box.addEventListener("click", () => {
    if (box.innerText || gameOver) return;

    box.innerText = "X";
    box.classList.add("x");
    box.disabled = true;

    if (checkWinner("X")) return;

    setTimeout(aiMove, 500);
  });
});

const aiMove = () => {
  let emptyBoxes = [...boxes].filter(b => b.innerText === "");
  if (emptyBoxes.length === 0) return;

  // Try winning or blocking
  let move = findBestMove("O") || findBestMove("X");

  if (!move) {
    move = emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];
  }

  move.innerText = "O";
  move.classList.add("o");
  move.disabled = true;

  checkWinner("O");
};

const findBestMove = (player) => {
  for (let pattern of winPatterns) {
    let values = pattern.map(i => boxes[i].innerText);
    if (values.filter(v => v === player).length === 2 &&
        values.includes("")) {
      return boxes[pattern[values.indexOf("")]];
    }
  }
  return null;
};

const checkWinner = (player) => {
  for (let pattern of winPatterns) {
    if (pattern.every(i => boxes[i].innerText === player)) {
      pattern.forEach(i => boxes[i].classList.add("win"));
      msg.innerText = `🎉 ${player} Wins!`;
      msgContainer.classList.remove("hide");
      gameOver = true;
      return true;
    }
  }

  if ([...boxes].every(b => b.innerText !== "")) {
    msg.innerText = "🤝 Draw!";
    msgContainer.classList.remove("hide");
    gameOver = true;
  }
};

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);
