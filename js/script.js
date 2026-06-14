// ---------------------------------------------
// CA9 - Bear Ninja Hunter Revisited
// Using Functions, Arrays, Randomizer, and Events
// ---------------------------------------------

// Game choices stored in an array
const choices = ["Bear", "Ninja", "Hunter"];

// Win counters (must persist across games)
let playerWins = 0;
let computerWins = 0;

// DOM elements
const resultsBox = document.getElementById("resultsBox");
const playerChoiceText = document.getElementById("playerChoice");
const computerChoiceText = document.getElementById("computerChoice");
const winnerMessageText = document.getElementById("winnerMessage");

const winCounter = document.getElementById("winCounter");
const playerWinsText = document.getElementById("playerWinsText");
const computerWinsText = document.getElementById("computerWinsText");

const playAgainSection = document.getElementById("playAgainSection");

// ---------------------------------------------
// Function: Main Game Logic
// ---------------------------------------------
function playGame(playerChoice) {

    // Random computer choice
    let randomIndex = Math.floor(Math.random() * choices.length);
    let computerChoice = choices[randomIndex];

    // Determine winner using CA7 logic
    let winner = "";

    if (playerChoice === computerChoice) {
        winner = "It's a tie!";
    } else if (
        (playerChoice === "Bear" && computerChoice === "Ninja") ||
        (playerChoice === "Ninja" && computerChoice === "Hunter") ||
        (playerChoice === "Hunter" && computerChoice === "Bear")
    ) {
        winner = "You win!";
        playerWins++;
    } else {
        winner = "The computer wins!";
        computerWins++;
    }

    // Display results
    playerChoiceText.innerHTML = "You chose " + playerChoice + ".";
    computerChoiceText.innerHTML = "The computer chose " + computerChoice + ".";
    winnerMessageText.innerHTML = winner;

    resultsBox.classList.remove("hidden");

    // Update win counter
    playerWinsText.innerHTML = "Your Wins: " + playerWins;
    computerWinsText.innerHTML = "Computer Wins: " + computerWins;

    winCounter.classList.remove("hidden");
    playAgainSection.classList.remove("hidden");
}

// ---------------------------------------------
// Reset UI for Play Again
// ---------------------------------------------
document.getElementById("playAgainBtn").addEventListener("click", function () {
    resultsBox.classList.add("hidden");
    winCounter.classList.add("hidden");
    playAgainSection.classList.add("hidden");
});

// ---------------------------------------------
// Button Event Listeners
// ---------------------------------------------
document.getElementById("bearBtn").addEventListener("click", function () {
    playGame("Bear");
});

document.getElementById("ninjaBtn").addEventListener("click", function () {
    playGame("Ninja");
});

document.getElementById("hunterBtn").addEventListener("click", function () {
    playGame("Hunter");
});
