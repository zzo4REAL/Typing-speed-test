const RANDOM_QUOTE_API_URL = 'https://api.quotable.io/random';
const quoteDisplayElement = document.getElementById('quote-display');
const quoteInputElement = document.getElementById('quote-input');
const timerElement = document.getElementById('timer');
const wpmElement = document.getElementById('wpm');
const accuracyElement = document.getElementById('accuracy');
const tryAgainBtn = document.getElementById('try-again-btn');

let startTime;
let timerInterval;

quoteInputElement.addEventListener('input', () => {
    if (!startTime) {
        startTimer();
    }
    const arrayQuote = quoteDisplayElement.querySelectorAll('span');
    const arrayValue = quoteInputElement.value.split('');

    let correct = true;
    let correctChars = 0;
    arrayQuote.forEach((characterSpan, index) => {
        const character = arrayValue[index];
        if (character == null) {
            characterSpan.classList.remove('correct');
            characterSpan.classList.remove('incorrect');
            correct = false;
        } else if (character === characterSpan.innerText) {
            characterSpan.classList.add('correct');
            characterSpan.classList.remove('incorrect');
            correctChars++;
        } else {
            characterSpan.classList.remove('correct');
            characterSpan.classList.add('incorrect');
            correct = false;
        }
    });
    updateWpm(correctChars);
    updateAccuracy(correctChars);
});

tryAgainBtn.addEventListener('click', renderNewQuote);

function startTimer() {
    timerElement.innerText = 0;
    startTime = new Date();
    timerInterval = setInterval(() => {
        timerElement.innerText = getTimerTime();
    }, 1000);
}

function getTimerTime() {
    return Math.floor((new Date() - startTime) / 1000);
}

function updateWpm(correctChars) {
    const timeInMinutes = getTimerTime() / 60;
    if (timeInMinutes > 0) {
        const wpm = Math.round((correctChars / 5) / timeInMinutes);
        wpmElement.innerText = wpm;
    }
}

function updateAccuracy(correctChars) {
    const totalChars = quoteInputElement.value.length;
    if (totalChars > 0) {
        const accuracy = Math.round((correctChars / totalChars) * 100);
        accuracyElement.innerText = accuracy;
    } else {
        accuracyElement.innerText = 100;
    }
}

async function renderNewQuote() {
    const quote = await getRandomQuote();
    quoteDisplayElement.innerHTML = '';
    quote.split('').forEach(character => {
        const characterSpan = document.createElement('span');
        characterSpan.innerText = character;
        quoteDisplayElement.appendChild(characterSpan);
    });
    quoteInputElement.value = null;
    startTime = null;
    clearInterval(timerInterval);
    timerElement.innerText = 0;
    wpmElement.innerText = 0;
    accuracyElement.innerText = 100;
}

function getRandomQuote() {
    return fetch(RANDOM_QUOTE_API_URL)
        .then(response => response.json())
        .then(data => data.content);
}

renderNewQuote();
