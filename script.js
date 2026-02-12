// === GAME OF THE DAY ===
// ===========================
// GAME OF THE DAY FEATURE
// ===========================
const gameOfTheDayList = [
    "Cyber Adventure",
    "Space Battle 3D",
    "Puzzle Quest",
    "Racing Legends",
    "Fantasy RPG",
    "Elder Quest – Epic RPG Adventure",
    "Shadow Strike – Fast-Paced Action Shooter",
    "Puzzle Master – Brain-Twisting Puzzles",
    "VR Galaxy – Immersive Virtual Reality",
    "Pixel Journey – Indie Story Game",
    "Cyber Drift – Futuristic Racing",
    "Battle Realms – Strategy Warfare",
    "Mystic Lands – Magical Open World",
    "Stealth Ops – Sneaky Espionage",
    "Arena Champions – Multiplayer Showdown"
];

function showGameOfTheDay() {
    const container = document.getElementById("game-of-the-day");
    if (container) {
        const randomGame = gameOfTheDayList[Math.floor(Math.random() * gameOfTheDayList.length)];
        container.textContent = randomGame;
    }

    const gameDayElement = document.getElementById('game-day-name');
    if (gameDayElement) {
        gameDayElement.textContent = gameOfTheDayList[Math.floor(Math.random() * gameOfTheDayList.length)];
    }
}

// ===========================
// DARK/LIGHT THEME TOGGLE
// ===========================
function toggleTheme() {
    document.body.classList.toggle("light-theme");

    // Save preference in localStorage
    if (document.body.classList.contains("light-theme")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
}

// Load saved theme on page load
window.addEventListener("DOMContentLoaded", () => {
    // Show Game of the Day
    showGameOfTheDay();

    // Load theme
    if (localStorage.getItem("theme") === "light") {
        document.body.classList.add("light-theme");
    }

    // Initialize mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active'); // Show/hide mobile menu
        });
    }

    // Initialize login form validation
    const form = document.querySelector('.login-form');
    if(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            if(username === '' || password === '') {
                alert('Please fill in both fields!');
            } else {
                alert(`Welcome, ${username}! (Login simulated)`);
            }
        });
    }
});

