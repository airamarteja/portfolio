const computerRock = document.getElementById("computerRock"); 
const computerPaper = document.getElementById("computerPaper"); 
const computerScissors = document.getElementById("computerScissors"); 

const rockChoice = document.getElementById("rockChoice");
const paperChoice = document.getElementById("paperChoice");
const scissorsChoice = document.getElementById("scissorsChoice");

const result = document.getElementById("result");
let playerScore = document.getElementById("playerScore"); 
let computerScore = document.getElementById("computerScore");
const goalDisplay = document.getElementById("goalDisplay");

let _playerScore = 0; 
let _computerScore = 0; 
let gameGoal = 0;

const homeButton = document.getElementById("homeButton"); 
const continueButton = document.getElementById("continueButton"); 
const ResetButton = document.getElementById("ResetButton");
const playButton = document.getElementById("playButton");

const gameOver = document.getElementById("gameOver"); 
const gameOverText = document.getElementById("gameOverText"); 

const homeScreen = document.getElementById("homeScreen");
const goalSelection = document.getElementById("goalSelection");
const gameContainer = document.getElementById("gameContainer");
const startGameButton = document.getElementById("startGameButton");
const backToHomeButton = document.getElementById("backToHomeButton");

const goalButtons = document.getElementsByClassName('goal-button');

initializeGame();

function initializeGame() {
    computerRock.style.display = "none"; 
    computerPaper.style.display = "none"; 
    computerScissors.style.display = "none"; 

    playerScore.style.display = "none"; 
    computerScore.style.display = "none"; 
    goalDisplay.style.display = "none";

    ResetButton.style.display = "none"; 
    gameOver.style.display = "none"; 
    continueButton.style.display = "none";
    homeButton.style.display = "none";
    playButton.style.display = "none";

    startGameButton.onclick = showGoalSelection;
    backToHomeButton.onclick = showHomeScreen;
    homeButton.onclick = goHome;
    ResetButton.onclick = resetGame; 
    continueButton.onclick = continueGame;
    playButton.onclick = play; 

    for(let i = 0; i < goalButtons.length; i++) {
        goalButtons[i].onclick = function() {
            selectGoal(this.dataset.goal);
        };
    }
}

function showHomeScreen() {
    homeScreen.classList.add("active");
    goalSelection.classList.remove("active");
    gameContainer.classList.remove("active");
}

function showGoalSelection() {
    homeScreen.classList.remove("active");
    goalSelection.classList.add("active");
}

function selectGoal(goal) {
    gameGoal = parseInt(goal);
    goalDisplay.textContent = `FIRST TO ${gameGoal}`;
    
    goalSelection.classList.remove("active");
    gameContainer.classList.add("active");
    
    resetGame(); 
}

function goHome() {
    showHomeScreen();
    
    _playerScore = 0;
    _computerScore = 0;
    gameGoal = 0;
    playerScore.textContent = "Player Score: 0";
    computerScore.textContent = "Computer Score: 0";
    result.textContent = "Choose your move!";
}

function resetGame() { 
    computerRock.style.display = "none"; 
    computerPaper.style.display = "none"; 
    computerScissors.style.display = "none"; 

    playerScore.style.display = "none"; 
    computerScore.style.display = "none"; 
    goalDisplay.style.display = "none";

    _playerScore = 0; 
    _computerScore = 0; 

    playerScore.textContent = "Player Score: 0";
    computerScore.textContent = "Computer Score: 0";

    result.textContent = "Choose your move!";

    playButton.disabled = false;
    playButton.style.pointerEvents = "auto";
    playButton.style.display = "inline-block";

    continueButton.style.display = "none";
    homeButton.style.display = "none";
    ResetButton.style.display = "none"; 
    gameOver.style.display = "none";

    rockChoice.checked = false;
    paperChoice.checked = false;
    scissorsChoice.checked = false;

    rockChoice.disabled = false;
    paperChoice.disabled = false;
    scissorsChoice.disabled = false;

    rockChoice.nextElementSibling.style.pointerEvents = "auto"; 
    paperChoice.nextElementSibling.style.pointerEvents = "auto"; 
    scissorsChoice.nextElementSibling.style.pointerEvents = "auto"; 
}

function continueGame() {
    continueButton.style.display = "none";
    homeButton.style.display = "none";

    computerRock.style.display = "none"; 
    computerPaper.style.display = "none"; 
    computerScissors.style.display = "none"; 

    result.textContent = "Choose your move!";
    playButton.disabled = false;
    playButton.style.pointerEvents = "auto"; 
    playButton.style.display = "inline-block";
}

function checkWinner() {
    setTimeout(() => {
        if(_playerScore >= gameGoal) {
            playButton.disabled = true;
            rockChoice.disabled = true; 
            paperChoice.disabled = true; 
            scissorsChoice.disabled = true;     
            gameOver.style.display = "block"; 
            gameOverText.textContent = "YOU WIN!";
            homeButton.style.display = "inline-block";
            ResetButton.style.display = "block"; 
        }
        else if(_computerScore >= gameGoal) {
            playButton.disabled = true;
            rockChoice.disabled = true;
            paperChoice.disabled = true;
            scissorsChoice.disabled = true;
            gameOver.style.display = "block"; 
            gameOverText.textContent = "COMPUTER WINS!";
            homeButton.style.display = "inline-block";
            ResetButton.style.display = "block"; 
        }

        computerRock.style.display = "none"; 
        computerPaper.style.display = "none"; 
        computerScissors.style.display = "none"; 
        playButton.style.display = "none"; 

        rockChoice.nextElementSibling.style.pointerEvents = "none"; 
        paperChoice.nextElementSibling.style.pointerEvents = "none"; 
        scissorsChoice.nextElementSibling.style.pointerEvents = "none"; 
    }, 1500); 
}

function play() {
    ResetButton.style.display = "block"; 

    playerScore.style.display = "block"; 
    computerScore.style.display = "block"; 
    goalDisplay.style.display = "block";

    computerRock.style.display = "none"; 
    computerPaper.style.display = "none"; 
    computerScissors.style.display = "none"; 

    let playerChoice;
    
    if(rockChoice.checked) {
        playerChoice = "rock";
    }
    else if(paperChoice.checked) {
        playerChoice = "paper"; 
    }
    else if(scissorsChoice.checked) {
        playerChoice = "scissors"; 
    }
    else {
        result.textContent = "Please select a move before playing :)";
        return;
    }

    const rand = Math.floor(Math.random() * 3); 
    let computerChoice;

    if(rand === 0) computerChoice = "rock";
    else if(rand === 1) computerChoice = "paper";
    else computerChoice = "scissors";

    if(computerChoice === "rock") computerRock.style.display = "block";
    else if(computerChoice === "paper") computerPaper.style.display = "block";
    else computerScissors.style.display = "block";

    setTimeout(() => {
        if(playerChoice === computerChoice) {
            result.textContent = "It's a Tie!";
            computerRock.style.display = "none"; 
            computerPaper.style.display = "none"; 
            computerScissors.style.display = "none"; 
        }
        else if(
            (playerChoice === "rock" && computerChoice === "scissors") ||
            (playerChoice === "paper" && computerChoice === "rock") ||
            (playerChoice === "scissors" && computerChoice === "paper")
        ) {
            result.textContent = "You Win!";
            _playerScore++; 
            playerScore.textContent = `Player Score: ${_playerScore}`;
            checkWinner();
        } 
        else {
            result.textContent = "Computer Wins!";
            _computerScore++; 
            computerScore.textContent = `Computer Score: ${_computerScore}`;

            document.body.classList.add("shake");
            setTimeout(() => {
                document.body.classList.remove("shake");
            }, 400);

            checkWinner();
        }

        playButton.disabled = true;
        playButton.style.pointerEvents = "none";
        continueButton.style.display = "inline-flex"; 
        homeButton.style.display = "inline-flex"; 
    }, 800); 
}