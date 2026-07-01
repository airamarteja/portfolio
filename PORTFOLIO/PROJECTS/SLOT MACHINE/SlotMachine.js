const homeScreen = document.getElementById("homeScreen");
const gameScreen = document.getElementById("gameScreen");
const playGameButton = document.getElementById("playGameButton");
const spinButton = document.getElementById("spinButton");
const exitButton = document.getElementById("exitButton");
const slotOne = document.getElementById("slotOne");
const slotTwo = document.getElementById("slotTwo");
const slotThree = document.getElementById("slotThree");
const gameResult = document.getElementById("gameResult");
const spinCountEl = document.getElementById("spinCount");
const winCountEl = document.getElementById("winCount");
const lossCountEl = document.getElementById("lossCount");
const homeWinsEl = document.getElementById("homeWins");
const homeLossesEl = document.getElementById("homeLosses");

const fruits = ["🍎","🍌","🍇"];

let spinCount = 0;
let winCount = 0;
let lossCount = 0;

function showGame() {
    homeScreen.classList.remove("active");
    gameScreen.classList.add("active");
    updateGameStats();
    gameResult.textContent = "";
}

function exitGame() {
    gameScreen.classList.remove("active");
    homeScreen.classList.add("active");
    homeWinsEl.textContent = winCount;
    homeLossesEl.textContent = lossCount;
    gameResult.textContent = "";
}

function spin() {
    const fruitOne = fruits[Math.floor(Math.random()*fruits.length)];
    const fruitTwo = fruits[Math.floor(Math.random()*fruits.length)];
    const fruitThree = fruits[Math.floor(Math.random()*fruits.length)];

    slotOne.textContent = fruitOne;
    slotTwo.textContent = fruitTwo;
    slotThree.textContent = fruitThree;

    spinCount++;

    if(fruitOne === fruitTwo && fruitTwo === fruitThree) {
        winCount++;
        gameResult.textContent = "🎉 JACKPOT! 3 fruits matched!";
    } else {
        lossCount++;
        gameResult.textContent = "❌ Not matched. You lose!";
        gameScreen.classList.add("shake");
        setTimeout(() => gameScreen.classList.remove("shake"), 500);
    }

    updateGameStats();
}

function updateGameStats() {
    spinCountEl.textContent = spinCount;
    winCountEl.textContent = winCount;
    lossCountEl.textContent = lossCount;
}

playGameButton.onclick = showGame;
exitButton.onclick = exitGame;
spinButton.onclick = spin;