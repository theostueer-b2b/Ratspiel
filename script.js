let num = Math.floor(Math.random() * 1000) + 1;
let anzahl = 0;
const maxVersuche = 10;
let gameOver = false;

const input = document.getElementById("guessInput");
const status = document.getElementById("status");
const history = document.getElementById("history");
const guessBtn = document.getElementById("guessBtn");
const resetBtn = document.getElementById("resetBtn");

guessBtn.addEventListener("click", checkGuess);
input.addEventListener("keydown", e => {
    if (e.key === "Enter") checkGuess();
});
resetBtn.addEventListener("click", resetGame);

function checkGuess() {
    if (gameOver) return;

    const guess = Number(input.value);

    if (!input.value || isNaN(guess)) {
        status.textContent = "Bitte Zahl eingeben!";
        return;
    }

    anzahl++;

    const li = document.createElement("li");

    if (guess < num) {
        li.textContent = anzahl + ". " + guess;
        li.style.color = "#6ecbff";
        status.textContent = "Zu niedrig";
    } 
    else if (guess > num) {
        li.textContent = anzahl + ". " + guess;
        li.style.color = "orange";
        status.textContent = "Zu hoch";
    } 
    else {
        li.textContent = anzahl + ". " + guess + " Richtig!";
        li.style.color = "lime";
        status.textContent = "Richtig in " + anzahl + " Versuchen!";
        gameOver = true;
    }

    history.appendChild(li);
    history.scrollTop = history.scrollHeight;


    if (anzahl >= maxVersuche && !gameOver) {
        status.textContent = "Zu viele Versuche! Zahl war: " + num;
        gameOver = true;
    }

    input.value = "";
    input.focus();
}

function resetGame() {
    num = Math.floor(Math.random() * 1000) + 1;
    anzahl = 0;
    gameOver = false;
    status.textContent = "Neues Spiel gestartet";
    history.innerHTML = "";
    input.value = "";
    input.focus();
}
