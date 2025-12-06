const emojiDetails = [
    { description: "Smiling face with sunglasses", emoji: "😎", keyword: "sunglasses" },
    { description: "Thumbs up", emoji: "👍", keyword: "thumbs" },
    { description: "Heart eyes", emoji: "😍", keyword: "heart" },
    { description: "Crying face", emoji: "😢", keyword: "cry" },
    { description: "Party popper", emoji: "🎉", keyword: "party" },
];

let currentEmojiIndex = 0;
let score = 0;

const guessInput = document.getElementById("guess-input");
const resultElement = document.getElementById("result");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-button");

function displayEmoji() {
    const descriptionElement = document.getElementById("description");
    descriptionElement.textContent = emojiDetails[currentEmojiIndex].emoji;
    guessInput.value = "";
    guessInput.focus();
}

function checkGuess() {
    const guess = guessInput.value.trim().toLowerCase();
    const correctKeyword = emojiDetails[currentEmojiIndex].keyword.toLowerCase();

    if (guess === correctKeyword) {
        resultElement.textContent = "Correct!";
        score++;
    } else {
        resultElement.textContent = `Wrong! Correct answer: ${correctKeyword}`;
    }

    scoreElement.textContent = `Score: ${score}`;
    nextEmoji();
}

function nextEmoji() {
    currentEmojiIndex++;
    if (currentEmojiIndex === emojiDetails.length) {
        // End of game
        resultElement.textContent = `Game Over! Final Score: ${score}`;
        restartButton.style.display = "inline-block";
        guessInput.disabled = true;
    } else {
        displayEmoji();
    }
}


restartButton.addEventListener("click", () => {
    currentEmojiIndex = 0;
    score = 0;
    guessInput.disabled = false;
    restartButton.style.display = "none";
    scoreElement.textContent = `Score: ${score}`;
    resultElement.textContent = "";
    displayEmoji();
});


guessInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkGuess();
    }
});


document.addEventListener("DOMContentLoaded", () => {
    displayEmoji();
});
