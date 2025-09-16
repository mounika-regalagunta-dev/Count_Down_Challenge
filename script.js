const clockTimer = document.getElementById("clock_timer");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

let count = 0;
let timer = null;

function startTimer() {
  if (timer) return;
  timer = setInterval(() => {
    count++;
    clockTimer.textContent = count;
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function resetTimer() {
  stopTimer();
  count = 0;
  clockTimer.textContent = count;
}

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
