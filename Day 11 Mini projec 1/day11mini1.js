let startTime = sessionStorage.getItem("startTime");
let elapsed = parseInt(sessionStorage.getItem("elapsed")) || 0;
let running = sessionStorage.getItem("running") === "true";
let timer;

function format(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
}

function updateDisplay() {
    const now = Date.now();
    const time = running ? now - startTime + elapsed : elapsed;
    document.getElementById("display").textContent = format(time);
}

function start() {
    if (!running) {
        startTime = Date.now();
        sessionStorage.setItem("startTime", startTime);
        running = true;
        sessionStorage.setItem("running", "true");
        timer = setInterval(updateDisplay, 1000);
    }
}

function stop() {
    if (running) {
        clearInterval(timer);
        const now = Date.now();
        elapsed += now - startTime;
        sessionStorage.setItem("elapsed", elapsed);
        running = false;
        sessionStorage.setItem("running", "false");
    }
}

function reset() {
    clearInterval(timer);
    elapsed = 0;
    startTime = null;
    running = false;
    sessionStorage.clear();
    document.getElementById("display").textContent = "00:00:00";
}

if (running) {
    timer = setInterval(updateDisplay, 1000);
} else {
    updateDisplay();
}
