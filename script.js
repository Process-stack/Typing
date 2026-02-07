const sentences = [
    "Typing speed improves with regular practice and focus",
    "Learning to code requires patience consistency and logic",
    "JavaScript makes websites interactive and dynamic",
    "Practice every day to increase accuracy and speed"
];

const textDisplay = document.getElementById("textDisplay");
const inputText = document.getElementById("inputText");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const percentageEl = document.getElementById("percentage");

let startTime = null;
let timerInterval;
let currentText = "";

function startTest() {
    currentText = sentences[Math.floor(Math.random() * sentences.length)];
    textDisplay.textContent = currentText;
    inputText.value = "";
    startTime = null;
    timeEl.textContent = "0s";
    wpmEl.textContent = "0";
    accuracyEl.textContent = "0%";
    percentageEl.textContent = "0%";
}

inputText.addEventListener("input", () => {
    if (!startTime) {
        startTime = new Date();
        timerInterval = setInterval(updateTime, 1000);
    }

    if (inputText.value === currentText) {
        clearInterval(timerInterval);
        calculateResult();
    }
});

function updateTime() {
    const time = Math.floor((new Date() - startTime) / 1000);
    timeEl.textContent = time + "s";
}

function calculateResult() {
    const totalTime = (new Date() - startTime) / 1000;
    const words = currentText.split(" ").length;
    const wpm = Math.round((words / totalTime) * 60);
    wpmEl.textContent = wpm;

    let correct = 0;
    for (let i = 0; i < inputText.value.length; i++) {
        if (inputText.value[i] === currentText[i]) {
            correct++;
        }
    }

    const accuracy = Math.round((correct / currentText.length) * 100);
    accuracyEl.textContent = accuracy + "%";
    percentageEl.textContent = accuracy + "%";
}

function restartTest() {
    clearInterval(timerInterval);
    startTest();
}

function shareLink() {
    const url = window.location.href;

    if (navigator.share) {
        navigator.share({
            title: "Typing Speed Test",
            text: "Try this typing speed test",
            url: url
        });
    } else {
        prompt("Copy this link and share:", url);
    }
}

startTest();
