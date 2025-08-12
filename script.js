const board = document.getElementById("board");
const statusText = document.getElementById("status");
const aiMode = document.getElementById("aiMode");
const resetBtn = document.getElementById("resetBtn");

let cells = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function createBoard() {
    board.innerHTML = "";
    cells.forEach((_, index) => {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.index = index;
        cell.addEventListener("click", handleCellClick);
        board.appendChild(cell);
    });
}

function handleCellClick(e) {
    const index = e.target.dataset.index;
    if (cells[index] !== "" || !gameActive) return;

    cells[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    if (checkWin()) {
        statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
        gameActive = false;
        return;
    }

    if (cells.every(cell => cell !== "")) {
        statusText.textContent = "It's a Draw! 🤝";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;

    if (aiMode.checked && currentPlayer === "O" && gameActive) {
        setTimeout(aiMove, 500);
    }
}

function checkWin() {
    return winningConditions.some(condition => {
        return condition.every(index => cells[index] === currentPlayer);
    });
}

function aiMove() {
    let emptyCells = cells
        .map((val, idx) => (val === "" ? idx : null))
        .filter(val => val !== null);
    let move = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    cells[move] = "O";
    board.children[move].textContent = "O";

    if (checkWin()) {
        statusText.textContent = "AI Wins! 🤖";
        gameActive = false;
        return;
    }

    if (cells.every(cell => cell !== "")) {
        statusText.textContent = "It's a Draw! 🤝";
        gameActive = false;
        return;
    }

    currentPlayer = "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function resetGame() {
    cells = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = `Player X's Turn`;
    createBoard();
}

resetBtn.addEventListener("click", resetGame);

createBoard();