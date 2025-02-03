const words = [
    "JAVASCRIPT", "PROGRAMMEREN", "GALGJE", "WEBSITE", "COMPUTER", "INFORMATICA", "SOFTWARE", "HARDWARE",
    "LAPTOP", "PROGRAMMA", "ALGEBRA", "GEOMETRIE", "DATABASE", "SERVER", "NETWERK", "FIREWALL", "ROUTER",
    "MODEM", "CLOUD", "STORAGE", "BACKUP", "SYSTEEM", "SECURITY", "HACKER", "ENCRYPTIE", "WACHTWOORD",
    "GEGEVENS", "BITCOIN", "BLOCKCHAIN", "CRYPTO", "ARTIFICIEEL", "INTELLIGENTIE", "AUTOMATISERING",
    "ALGORITME", "COMPILEER", "DEBUGGEN", "PROGRAMMATAAL", "SCRIPTING", "FRAMEWORK", "BROWSER", "COOKIES",
    "CACHE", "OPTIMALISATIE", "WEBDEVELOPMENT", "FRONTEND", "BACKEND", "FULLSTACK", "API", "INTERFACE",
    "RESPONSIVE", "DESIGN", "UX", "UI", "MOBILE", "APPLICATIE", "ANDROID", "IOS", "GEBRUIKERSGEMAK",
    "NAVIGATIE", "STRUCTUUR", "VISUALISATIE", "DATABRON", "EXTRACTIE", "TRIGGER", "FUNCTIE", "VARIABELE",
    "CONDITIE", "LOOP", "ARRAY", "OBJECT", "KLASSE", "METHODE", "GEBEURTENIS", "CALLBACK", "ASYNCHRONOOS",
    "MULTITASKING", "THREADING", "RENDEREN", "ANIMATIE", "VECTOR", "PIXEL", "KLEURCODE", "TYPOGRAFIE",
    "LAAG", "MASKER", "FILTER", "OVERGANG", "TRANSPARANT", "GRADIËNT", "SCHADUW", "GLOEI", "LUMINOSITEIT"
];
let selectedWord, guessedWord, attempts;

function initializeGame() {
    selectedWord = words[Math.floor(Math.random() * words.length)];
    guessedWord = Array(selectedWord.length).fill("_");
    attempts = 6;
    document.getElementById("message").textContent = "";
    document.getElementById("letterButtons").innerHTML = "";
    updateDisplayWord();
    createLetterButtons();
    drawGallows();
}

function updateDisplayWord() {
    document.getElementById("displayWord").textContent = guessedWord.join(" ");
}

function createLetterButtons() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const letterButtons = document.getElementById("letterButtons");
    letters.split("").forEach(letter => {
        let button = document.createElement("button");
        button.textContent = letter;
        button.onclick = () => guessLetter(letter, button);
        letterButtons.appendChild(button);
    });
}

function drawGallows() {
    const canvas = document.getElementById("gallows");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (attempts < 6) ctx.fillRect(20, 180, 100, 10);
    if (attempts < 5) ctx.fillRect(40, 20, 10, 160);
    if (attempts < 4) ctx.fillRect(40, 20, 80, 10);
    if (attempts < 3) ctx.fillRect(110, 30, 5, 20);
    if (attempts < 2) { ctx.beginPath(); ctx.arc(112, 55, 10, 0, Math.PI * 2); ctx.stroke(); }
    if (attempts < 1) ctx.fillRect(110, 65, 5, 40);
}

function guessLetter(letter, button) {
    button.disabled = true;
    if (selectedWord.includes(letter)) {
        for (let i = 0; i < selectedWord.length; i++) {
            if (selectedWord[i] === letter) {
                guessedWord[i] = letter;
            }
        }
    } else {
        attempts--;
        drawGallows();
    }
    updateDisplayWord();
    checkGameOver();
}

function checkGameOver() {
    if (!guessedWord.includes("_")) {
        document.getElementById("message").textContent = "Gefeliciteerd! Je hebt het woord geraden!";
        disableAllButtons();
    } else if (attempts <= 0) {
        document.getElementById("message").textContent = `Game Over! Het woord was: ${selectedWord}`;
        disableAllButtons();
    }
}

function disableAllButtons() {
    document.querySelectorAll(".letters button").forEach(button => button.disabled = true);
}

function restartGame() {
    initializeGame();
}

initializeGame();