// 1. Grab the HTML elements we need to interact with
const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector("#statusText");
const restartBtn = document.querySelector("#restartBtn");

// 2. Set up the game variables
const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];
let options = ["", "", "", "", "", "", "", "", ""]; // The 9 empty squares
let currentPlayer = "X";
let running = false; // Is the game active?

// 3. Initialize the game
initializeGame();

function initializeGame() {
    // Add a click listener to every single cell
    cells.forEach(cell => cell.addEventListener("click", cellClicked));
    restartBtn.addEventListener("click", restartGame);
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
    running = true;
}

function cellClicked() {
    // Get the data-index number of the clicked cell
    const cellIndex = this.getAttribute("data-index");

    // If the cell is already full or game is over, do nothing
    if (options[cellIndex] != "" || !running) {
        return;
    }

    updateCell(this, cellIndex);
    checkWinner();
}

function updateCell(cell, index) {
    // Update our hidden array and the visible HTML
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;
}

function changePlayer() {
    // Swap X to O, or O to X
    currentPlayer = (currentPlayer == "X") ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
    let roundWon = false;

    // Loop through all 8 winning combinations to see if one is met
    for (let i = 0; i < winConditions.length; i++) {
        const condition = winConditions[i];
        const cellA = options[condition[0]];
        const cellB = options[condition[1]];
        const cellC = options[condition[2]];

        // If any cell in the combo is empty, move on
        if (cellA == "" || cellB == "" || cellC == "") {
            continue;
        }
        // If all three cells match, we have a winner!
        if (cellA == cellB && cellB == cellC) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.textContent = `${currentPlayer} WINS!`;
        running = false;
    } else if (!options.includes("")) {
        // If there is no winner and no empty spaces, it's a draw
        statusText.textContent = `Draw!`;
        running = false;
    } else {
        changePlayer();
    }
}

function restartGame() {
    // Reset all variables and clear the board
    currentPlayer = "X";
    options = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
    cells.forEach(cell => cell.textContent = "");
    running = true;
}