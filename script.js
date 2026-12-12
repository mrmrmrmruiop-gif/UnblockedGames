const gameGrid = document.getElementById('gameGrid');
const searchBar = document.getElementById('searchBar');
const playerModal = document.getElementById('playerModal');
const gameFrame = document.getElementById('gameFrame');
const currentGameTitle = document.getElementById('currentGameTitle');
const closeBtn = document.getElementById('closeBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');

let allGames = [];

// Fetch games from JSON file
async function loadGames() {
  try {
    const response = await fetch('games.json');
    if (!response.ok) throw new Error('Failed to load games.json');
    allGames = await response.json();
    displayGames(allGames);
  } catch (error) {
    gameGrid.innerHTML = `<p style="color: #ff4757;">Error loading games. Make sure you are running this on a local server (e.g., Live Server) or web host.</p>`;
    console.error(error);
  }
}

// Render game cards to the page
function displayGames(games) {
  gameGrid.innerHTML = '';

  if (games.length === 0) {
    gameGrid.innerHTML = '<p>No games found.</p>';
    return;
  }

  games.forEach(game => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.innerHTML = `
      <img src="${game.thumbnail}" alt="${game.title}" loading="lazy">
      <div class="game-info">
        <h3>${game.title}</h3>
        <span>${game.category}</span>
      </div>
    `;
    card.addEventListener('click', () => openGame(game));
    gameGrid.appendChild(card);
  });
}

// Open game in modal
function openGame(game) {
  currentGameTitle.textContent = game.title;
  gameFrame.src = game.iframeUrl;
  playerModal.classList.remove('hidden');
}

// Close modal and stop game audio/processes
function closeGame() {
  playerModal.classList.add('hidden');
  gameFrame.src = ''; 
}

// Search filter
searchBar.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = allGames.filter(game => 
    game.title.toLowerCase().includes(term) || 
    game.category.toLowerCase().includes(term)
  );
  displayGames(filtered);
});

// Fullscreen toggle
fullscreenBtn.addEventListener('click', () => {
  if (gameFrame.requestFullscreen) {
    gameFrame.requestFullscreen();
  } else if (gameFrame.webkitRequestFullscreen) {
    gameFrame.webkitRequestFullscreen();
  }
});

closeBtn.addEventListener('click', closeGame);

// Initialize
loadGames();
