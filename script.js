let ms = 0, s = 0, m = 0, h = 0;
let timer;

const display = document.querySelector(".timer-Display");
const laps = document.querySelector(".laps");

const startBtn = document.getElementById("startTimer");
const pauseBtn = document.getElementById("pauseTimer");
const resetBtn = document.getElementById("resetTime");
const restartBtn = document.getElementById("restartTimer");
const lapBtn = document.getElementById("lap");
const resetLapBtn = document.getElementById("resetLap");

function start() {
    if (!timer) {
        timer = setInterval(run, 10);
    }
}

function run() {
    display.innerHTML = getTimer();
    ms++;
    if (ms === 100) {
        ms = 0;
        s++;
    }
    if (s === 60) {
        s = 0;
        m++;
    }
    if (m === 60) {
        m = 0;
        h++;
    }
}

function getTimer() {
    return (
        (h < 10 ? "0" + h : h) + " : " +
        (m < 10 ? "0" + m : m) + " : " +
        (s < 10 ? "0" + s : s) + " : " +
        (ms < 10 ? "0" + ms : ms)
    );
}

function pause() {
    stopTimer();
}

function stopTimer() {
    clearInterval(timer);
    timer = false;
}

function reset() {
    stopTimer();
    ms = 0; s = 0; m = 0; h = 0;
    display.innerHTML = getTimer();
}

function restart() {
    reset();
    start();
}

function lap() {
    if (timer) {
        let li = document.createElement("li");
        li.innerHTML = getTimer();
        laps.appendChild(li);
    }
}

function resetLap() {
    laps.innerHTML = "";
}

// Button Events
startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
resetBtn.addEventListener("click", reset);
restartBtn.addEventListener("click", restart);
lapBtn.addEventListener("click", lap);
resetLapBtn.addEventListener("click", resetLap);
