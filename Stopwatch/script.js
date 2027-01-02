
let display = document.getElementById("display");

let startBtn = document.getElementById("start");
let stopBtn = document.getElementById("stop");
let resetBtn = document.getElementById("reset");

let lapBtn = document.getElementById("lap");
let lapList = document.getElementById("lapList");

let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

// Start Button
startBtn.addEventListener("click", function() {

    if (timer !== null) {
        return;
    }

    timer = setInterval(function() {

        seconds++;

        if (seconds == 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes == 60) {
            minutes = 0;
            hours++;
        }

        let h = String(hours).padStart(2, "0");
        let m = String(minutes).padStart(2, "0");
        let s = String(seconds).padStart(2, "0");

        display.innerText = h + ":" + m + ":" + s;

    }, 1000);

});

// Stop Button
stopBtn.addEventListener("click", function() {

    clearInterval(timer);
    timer = null;

});

// Reset Button
resetBtn.addEventListener("click", function() {

    clearInterval(timer);

    timer = null;
    seconds = 0;
    minutes = 0;
    hours = 0;

    display.innerText = "00:00:00";
    lapList.innerHTML = "";

});

// lap button

lapBtn.addEventListener("click", function() {

    if (timer === null) {
        return;
    }

    let h = String(hours).padStart(2, "0");
    let m = String(minutes).padStart(2, "0");
    let s = String(seconds).padStart(2, "0");

    let li = document.createElement("li");

    li.innerText = h + ":" + m + ":" + s;

    lapList.appendChild(li);

});