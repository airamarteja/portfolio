// SCREENS
let homeScreen = document.getElementById("homeScreen");
let difficultyScreen = document.getElementById("difficultyScreen");
let gameScreen = document.getElementById("gameScreen");

// BUTTONS
let startGameButton = document.getElementById("startGameButton");
let difficultyBackButton = document.getElementById("difficultyBackButton");
let difficultyButtons = document.getElementsByClassName("difficultyButton");
let playButton = document.getElementById("playButton");
let homeButton = document.getElementById("homeButton");

// GAME ELEMENTS
let numberInput = document.getElementById("numberInput");
let result = document.getElementById("result");
let attemptsLeftText = document.getElementById("attemptsLeft");
let bestScoreText = document.getElementById("bestScore");
let gameOverDiv = document.getElementById("gameOver");
let gameOverText = document.getElementById("gameOverText");

// GAME VARIABLES
let secretNumber = 0;
let maxNumber = 100;
let attemptsLeft = 0;
let totalAttempts = 0;
let bestScore = localStorage.getItem("bestScore") || "--";
let gameActive = false;

// NAVIGATION
startGameButton.onclick = function() {
    homeScreen.classList.remove("active");
    difficultyScreen.classList.add("active");
};

difficultyBackButton.onclick = function() {
    difficultyScreen.classList.remove("active");
    homeScreen.classList.add("active");
};

// SELECT DIFFICULTY
for (let i = 0; i < difficultyButtons.length; i++) {
    difficultyButtons[i].onclick = function() {
        maxNumber = parseInt(this.dataset.max);
        askAttempts();
    };
}

// ASK USER FOR ATTEMPTS
function askAttempts() {
    let attempts = prompt(`How many attempts do you want for 1-${maxNumber}?`, "5");
    attempts = parseInt(attempts);

    if (isNaN(attempts) || attempts <= 0) {
        alert("Please enter a valid number of attempts!");
        askAttempts();
        return;
    }

    totalAttempts = attempts;
    attemptsLeft = totalAttempts;
    secretNumber = Math.floor(Math.random() * maxNumber) + 1;

    gameScreen.classList.add("active");
    difficultyScreen.classList.remove("active");
    startGame();
}

// START / RESET GAME
function startGame() {
    gameActive = true;
    numberInput.value = "";
    numberInput.placeholder = `1 - ${maxNumber}`;
    result.textContent = "Guess the number!";
    attemptsLeftText.textContent = "Attempts: " + attemptsLeft;
    bestScoreText.textContent = "Best: " + bestScore;
    playButton.disabled = false;
    homeButton.style.display = "none";
    gameOverDiv.style.display = "none";
}

// GUESS BUTTON
playButton.onclick = function() {
    if (!gameActive) return;

    let guess = parseInt(numberInput.value);

    if (isNaN(guess) || guess < 1 || guess > maxNumber) {
        result.textContent = "Enter a valid number!";
        numberInput.value = "";
        shakeBody();
        return;
    }

    attemptsLeft--;
    attemptsLeftText.textContent = "Attempts: " + attemptsLeft;

    if (guess === secretNumber) {
        gameActive = false;
        result.textContent = `🎉 CORRECT! Number was ${secretNumber}`;
        gameOverDiv.style.display = "block";
        gameOverText.textContent = "YOU WIN!";
        updateBestScore(totalAttempts - attemptsLeft);
    } else if (guess < secretNumber) {
        result.textContent = "Too LOW! Try higher";
        numberInput.value = "";
        shakeBody();
    } else {
        result.textContent = "Too HIGH! Try lower";
        numberInput.value = "";
        shakeBody();
    }

    if (attemptsLeft === 0 && gameActive) {
        gameActive = false;
        result.textContent = `Game Over! Number was ${secretNumber}`;
        gameOverDiv.style.display = "block";
        gameOverText.textContent = "TRY AGAIN!";
    }

    if (!gameActive) {
        homeButton.style.display = "inline-block";
        playButton.disabled = true;
    }
};

// HOME BUTTON
homeButton.onclick = function() {
    gameScreen.classList.remove("active");
    homeScreen.classList.add("active");
    numberInput.value = "";
    secretNumber = 0;
};

// HELPER FUNCTIONS
function shakeBody() {
    document.body.classList.add("shake");
    setTimeout(() => {
        document.body.classList.remove("shake");
    }, 400);
}

// UPDATE BEST SCORE
function updateBestScore(score) {
    if (bestScore === "--" || score < bestScore) {
        bestScore = score;
        localStorage.setItem("bestScore", bestScore);
        bestScoreText.textContent = "Best: " + bestScore;
    }
}