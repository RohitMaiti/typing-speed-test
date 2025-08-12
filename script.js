const quotes = [
    "Technology has become an inseparable part of our daily lives, shaping the way we communicate, work, and even think. The evolution from handwritten letters to instant messaging happened in the blink of an eye in human history. While these advancements bring convenience, they also challenge us to find balance, to remember that the tools we create should serve humanity rather than control it. The most successful innovations are those that not only solve problems but also respect the values and well-being of the people who use them.",

    "The journey of learning a new skill often begins with excitement, quickly followed by frustration when challenges arise. Many give up too soon, not realizing that persistence is the invisible bridge that carries you from beginner to expert. Every mistake, every failed attempt, and every obstacle is a lesson disguised as hardship. The key is to keep showing up, even when the progress feels invisible. Over time, those small, consistent steps become the foundation of mastery.",

    "The internet is more than just a collection of websites; it is the heartbeat of modern communication, commerce, and creativity. From global conferences conducted over video calls to small businesses thriving through online marketplaces, the opportunities it offers are limitless. Yet, this same interconnectedness demands responsibility. A single piece of misinformation can spread faster than the truth. Therefore, digital literacy is no longer optional; it is essential for anyone who wishes to navigate this complex and powerful ecosystem.",

    "Collaboration is the invisible force that drives innovation forward. History is filled with examples of teams achieving what individuals alone could not. When diverse minds come together, their perspectives intertwine, creating solutions that are more creative, resilient, and impactful. Whether in science, art, or technology, breakthroughs rarely happen in isolation. They are the result of shared effort, where every voice matters, and every idea, no matter how small, has the potential to change the world.",

    "Time is the most valuable currency we possess, yet it is the one we often spend carelessly. In the rush to meet deadlines and achieve goals, we sometimes forget to pause and appreciate the journey. Productivity is important, but so is reflection, rest, and connection with others. The most fulfilled people are not those who simply worked the hardest, but those who learned to harmonize ambition with gratitude, speed with patience, and progress with peace of mind."
];

let timer;
let timeLeft = 60;
let correctChars = 0;
let totalTyped = 0;
let currentQuote = "";
let currentIndex = 0;
let isTestRunning = false;

const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const startBtn = document.getElementById("startBtn");

function loadQuote() {
    currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteEl.innerHTML = "";
    currentQuote.split("").forEach(char => {
        const span = document.createElement("span");
        span.textContent = char;
        quoteEl.appendChild(span);
    });
    currentIndex = 0;
    inputEl.value = "";
}

const timeLevelSelect = document.getElementById("timeLevel");

function startTest() {
    loadQuote();
    inputEl.disabled = false;
    inputEl.focus();
    timeLeft = parseInt(timeLevelSelect.value); // use selected time
    correctChars = 0;
    totalTyped = 0;
    isTestRunning = true;
    timeEl.textContent = timeLeft;
    wpmEl.textContent = 0;
    accuracyEl.textContent = 0;
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;
        if (timeLeft <= 0) {
            endTest();
        }
    }, 1000);
}


function endTest() {
    isTestRunning = false;
    inputEl.disabled = true;
    clearInterval(timer);
}

inputEl.addEventListener("input", () => {
    const typedText = inputEl.value;
    const quoteChars = quoteEl.querySelectorAll("span");
    totalTyped++;

    if (typedText.length === currentQuote.length) {
        // Completed paragraph, load new one immediately
        loadQuote();
    }

    correctChars = 0;

    quoteChars.forEach((charSpan, index) => {
        const char = typedText[index];
        if (char == null) {
            charSpan.classList.remove("correct", "incorrect");
        } else if (char === charSpan.textContent) {
            charSpan.classList.add("correct");
            charSpan.classList.remove("incorrect");
            correctChars++;
        } else {
            charSpan.classList.add("incorrect");
            charSpan.classList.remove("correct");
        }
    });

    let wpm = Math.round((correctChars / 5) / ((60 - timeLeft) / 60 || 1));
    let accuracy = Math.round((correctChars / totalTyped) * 100);
    wpmEl.textContent = isNaN(wpm) ? 0 : wpm;
    accuracyEl.textContent = isNaN(accuracy) ? 0 : accuracy;
});

startBtn.addEventListener("click", startTest);
