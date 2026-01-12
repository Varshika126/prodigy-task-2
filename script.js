let timer = null;
let seconds = 0;
let isRunning = false;
let lapCount = 0;

function start() {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
            seconds++;
            updateDisplay();
        }, 1000);
    }
}

function pause() {
    clearInterval(timer);
    isRunning = false;
}

function reset() {
    clearInterval(timer);
    seconds = 0;
    isRunning = false;
    lapCount = 0;
    updateDisplay();
    document.getElementById("laps").innerHTML = "";
}

function lap() {
    if (!isRunning) return;

    lapCount++;
    const li = document.createElement("li");
    li.innerText = `Lap ${lapCount} - ${formatTime(seconds)}`;
    document.getElementById("laps").appendChild(li);
}

function updateDisplay() {
    document.getElementById("display").innerText = formatTime(seconds);
}

function formatTime(sec) {
    let hrs = Math.floor(sec / 3600);
    let mins = Math.floor((sec % 3600) / 60);
    let secs = sec % 60;

    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
