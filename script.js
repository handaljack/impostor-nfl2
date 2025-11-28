// Elements
const setupPage = document.getElementById('setup-page');
const rolesPage = document.getElementById('roles-page');
const roundPage = document.getElementById('round-page');
const resultsPage = document.getElementById('results-page');

const playerNamesInput = document.getElementById('player-names');
const categorySelect = document.getElementById('category');
const startGameBtn = document.getElementById('start-game');

const playerHintsDiv = document.getElementById('player-hints');
const nextRoundBtn = document.getElementById('next-round');

const roundInfoP = document.getElementById('round-info');
const startRoundBtn = document.getElementById('start-round');

const resultsInfoDiv = document.getElementById('results-info');
const restartGameBtn = document.getElementById('restart-game');

// Game data
let players = [];
let category = "";
let impostorIndex = -1;

// Personalized hints example (you can customize)
const hintTemplates = [
  "loves spicy wings 🍗",
  "can’t stop dancing 💃",
  "always cheering for their team 📣",
  "is secretly a prankster 😎",
  "wears their lucky socks 🧦"
];

// Helper
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Start game
startGameBtn.onclick = () => {
  const names = playerNamesInput.value.split(',').map(n => n.trim()).filter(n => n);
  if (names.length < 3) {
    alert("Enter at least 3 players!");
    return;
  }
  players = names.map(name => ({
    name,
    hint: `${name} ${hintTemplates[Math.floor(Math.random()*hintTemplates.length)]}`,
    role: "Player"
  }));

  category = categorySelect.value;
  impostorIndex = Math.floor(Math.random()*players.length);
  players[impostorIndex].role = "Impostor";

  showRoles();
  setupPage.classList.add('hidden');
  rolesPage.classList.remove('hidden');
};

// Show roles and hints
function showRoles() {
  playerHintsDiv.innerHTML = "";
  players.forEach(p => {
    const div = document.createElement('div');
    div.textContent = p.hint;
    playerHintsDiv.appendChild(div);
  });
}

// Next → Round Starter
nextRoundBtn.onclick = () => {
  rolesPage.classList.add('hidden');
  roundPage.classList.remove('hidden');

  const starter = players[Math.floor(Math.random()*players.length)].name;
  const direction = Math.random() < 0.5 ? "Clockwise" : "Counterclockwise";
  roundInfoP.textContent = `Round starter: ${starter}\nDirection: ${direction}`;
};

// Start Round → reveal results
startRoundBtn.onclick = () => {
  roundPage.classList.add('hidden');
  resultsPage.classList.remove('hidden');

  resultsInfoDiv.innerHTML = "";
  players.forEach(p => {
    const div = document.createElement('div');
    div.textContent = `${p.name}: ${p.role}`;
    resultsInfoDiv.appendChild(div);
  });
};

// Restart
restartGameBtn.onclick = () => {
  resultsPage.classList.add('hidden');
  setupPage.classList.remove('hidden');
  playerNamesInput.value = "";
};
