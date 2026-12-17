const games = [
  { id: "icedodo", title: "Ice Dodo", category: "Arcade", emoji: "🐦", color: "#355d86", players: "1 player", rating: "4.9", popular: 99, fresh: 1, description: "Dodge, jump, and race through a huge collection of 3D obstacle courses." },
  { id: "tabletennis", title: "Table Tennis Ultimate Tournament", category: "Arcade", emoji: "🏓", color: "#254f70", players: "1 player", rating: "4.8", popular: 98, fresh: 1, description: "Step up to the table and serve your way to the finals." },
  { id: "snake", title: "Neon Snake", category: "Arcade", emoji: "🐍", color: "#292044", players: "1 player", rating: "4.9", popular: 99, fresh: 1, description: "One more bite. One more turn." },
  { id: "memory", title: "Memory Garden", category: "Puzzle", emoji: "🌷", color: "#38243c", players: "1 player", rating: "4.8", popular: 96, fresh: 3, description: "Find the matching pairs." },
  { id: "market", title: "Market Meadow", category: "Casual", emoji: "🍌", color: "#234634", players: "1 player", rating: "5.0", popular: 99, fresh: 1, description: "Grow fruit, stock your stall, and build a happy little shop." },
  { id: "merge", title: "2048 Chill", category: "Brain", emoji: "🔢", color: "#39322c", players: "1 player", rating: "4.8", popular: 92, fresh: 4, description: "Slide, merge, and reach 2048." },
  { id: "tictactoe", title: "Tic Tac Toe", category: "Brain", emoji: "⭕", color: "#243444", players: "2 players", rating: "4.6", popular: 89, fresh: 10, description: "A tiny game of big strategy." },
  { id: "rps", title: "Rock Paper Scissors", category: "Casual", emoji: "✊", color: "#3d2936", players: "1 player", rating: "4.6", popular: 87, fresh: 8, description: "Settle it the classic way." },
  { id: "guess", title: "Number Ninja", category: "Puzzle", emoji: "🎯", color: "#293948", players: "1 player", rating: "4.5", popular: 83, fresh: 7, description: "Can you find the secret number?" },
  { id: "quiz", title: "Brain Spark", category: "Brain", emoji: "💡", color: "#3b3426", players: "1 player", rating: "4.7", popular: 82, fresh: 5, description: "A few fun questions for your brain." },
  { id: "whack", title: "Garden Bonk", category: "Arcade", emoji: "🐹", color: "#38533e", players: "1 player", rating: "4.4", popular: 79, fresh: 11, description: "Bonk the pop-up garden critters before they hide." },
  { id: "memory", title: "Emoji Match", category: "Casual", emoji: "🍓", color: "#3e2633", players: "1 player", rating: "4.5", popular: 78, fresh: 9, description: "Flip cards and make a match." },
  { id: "breakout", title: "Prism Breaker", category: "Arcade", emoji: "🧱", color: "#39304e", players: "1 player", rating: "4.3", popular: 76, fresh: 12, description: "Bounce your way through a wall of color." },
  { id: "guess", title: "Lucky Number", category: "Casual", emoji: "🍀", color: "#253b36", players: "1 player", rating: "4.4", popular: 74, fresh: 6, description: "Take a guess and see what happens." },
  { id: "merge", title: "Number Blocks", category: "Puzzle", emoji: "🟪", color: "#2c2d49", players: "1 player", rating: "4.4", popular: 73, fresh: 14, description: "Join the tiles. Beat your best." },
  { id: "quiz", title: "Quick Quiz", category: "Brain", emoji: "🧠", color: "#3b3038", players: "1 player", rating: "4.5", popular: 71, fresh: 13, description: "How many can you get right?" },
  { id: "tictactoe", title: "Pocket XO", category: "Puzzle", emoji: "✖️", color: "#253849", players: "2 players", rating: "4.2", popular: 69, fresh: 16, description: "Challenge a friend on one board." },
  { id: "snake", title: "Garden Snake", category: "Casual", emoji: "🍎", color: "#263d32", players: "1 player", rating: "4.4", popular: 67, fresh: 15, description: "Collect fruit. Avoid your tail." },
  { id: "platformer", title: "Skybound", category: "Brain", emoji: "☁️", color: "#29425a", players: "1 player", rating: "4.3", popular: 65, fresh: 18, description: "Hop across floating islands and gather stars." },
  { id: "memory", title: "Cosmic Pairs", category: "Puzzle", emoji: "🌙", color: "#2f2c4b", players: "1 player", rating: "4.2", popular: 63, fresh: 17, description: "A little memory trip through space." },
  { id: "catch", title: "Berry Basket", category: "Casual", emoji: "🍓", color: "#48303b", players: "1 player", rating: "4.1", popular: 61, fresh: 20, description: "Catch the falling fruit in your little basket." },
  { id: "bubble", title: "Bubble Bloom", category: "Brain", emoji: "🫧", color: "#293e52", players: "1 player", rating: "4.3", popular: 60, fresh: 19, description: "Pop a chain of matching bubbles before time runs out." },
  { id: "quiz", title: "Tiny Trivia", category: "Puzzle", emoji: "📚", color: "#40372c", players: "1 player", rating: "4.1", popular: 57, fresh: 21, description: "Little questions, satisfying answers." },
  { id: "merge", title: "Tile Tumble", category: "Arcade", emoji: "🎲", color: "#37304a", players: "1 player", rating: "4.2", popular: 55, fresh: 22, description: "A fresh board every time." },
  { id: "snake", title: "Pixel Trail", category: "Arcade", emoji: "🟩", color: "#263b3b", players: "1 player", rating: "4.1", popular: 52, fresh: 23, description: "Keep growing. Keep moving." },
  { id: "tap", title: "Star Catcher", category: "Arcade", emoji: "⭐", color: "#3e3540", players: "1 player", rating: "4.0", popular: 49, fresh: 24, description: "Catch as many stars as you can." }
];

const searchInput = document.querySelector("#game-search");
const gameGrid = document.querySelector("#game-grid");
const featuredGrid = document.querySelector("#featured-games");
const countLabel = document.querySelector("#game-count");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#game-dialog");
const stage = document.querySelector("#game-stage");
const savedGames = new Set(JSON.parse(localStorage.getItem("playroom-saved") || "[]"));
let category = "All";
let sortMode = "Featured";
let favoritesOnly = false;
let currentGame = null;
let gameCleanup = null;

function storeSaved() {
  localStorage.setItem("playroom-saved", JSON.stringify([...savedGames]));
}

function filteredGames() {
  const query = searchInput.value.trim().toLowerCase();
  let list = games.filter((game) => {
    const matchesText = `${game.title} ${game.category} ${game.description}`.toLowerCase().includes(query);
    return matchesText && (category === "All" || game.category === category) && (!favoritesOnly || savedGames.has(game.title));
  });
  if (sortMode === "Popular") list = list.slice().sort((a, b) => b.popular - a.popular);
  if (sortMode === "New") list = list.slice().sort((a, b) => a.fresh - b.fresh);
  return list;
}

function renderCard(game) {
  const saved = savedGames.has(game.title);
  return `<article class="game-card" data-title="${game.title}" tabindex="0" role="button" aria-label="Play ${game.title}">
    <div class="game-art" style="--art-bg:${game.color}">
      <span class="game-tag">${game.category}</span><span class="game-emoji" aria-hidden="true">${game.emoji}</span>
    </div>
    <div class="game-info"><div class="game-title-row"><h3>${game.title}</h3>
      <button class="card-save ${saved ? "saved" : ""}" aria-label="${saved ? "Remove from" : "Add to"} saved games" aria-pressed="${saved}" title="Save game">${saved ? "♥" : "♡"}</button></div>
      <div class="game-meta"><span>${game.players}</span><span class="game-rating">★ ${game.rating}</span></div></div>
  </article>`;
}

function renderCatalog() {
  const list = filteredGames();
  gameGrid.innerHTML = list.map(renderCard).join("");
  countLabel.textContent = `${list.length} games`;
  emptyState.hidden = list.length > 0;
  gameGrid.hidden = list.length === 0;
  document.querySelector("#load-more").hidden = list.length === 0;
  gameGrid.querySelectorAll(".game-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest(".card-save")) return;
      const selected = games.find((game) => game.title === card.dataset.title);
      if (selected) openGame(selected);
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const selected = games.find((game) => game.title === card.dataset.title);
        if (selected) openGame(selected);
      }
    });
    card.querySelector(".card-save").addEventListener("click", (event) => {
      event.stopPropagation();
      toggleSaved(card.dataset.title);
    });
  });
}

function renderFeatured() {
  const featured = [games.find((game) => game.id === "icedodo"), games.find((game) => game.id === "market"), games.find((game) => game.id === "tabletennis")];
  featuredGrid.innerHTML = featured.map((game) => `<article class="feature-card" data-title="${game.title}" tabindex="0" role="button" aria-label="Play ${game.title}">
    <span class="feature-art" aria-hidden="true">${game.emoji}</span>
    <div class="feature-info"><span class="feature-tag">${game.category} · ★ ${game.rating}</span><h3>${game.title}</h3><p>${game.description}</p></div>
    <span class="feature-play" aria-hidden="true">↗</span>
  </article>`).join("");
  featuredGrid.querySelectorAll(".feature-card").forEach((card) => {
    const launch = () => {
      const selected = games.find((game) => game.title === card.dataset.title);
      if (selected) openGame(selected);
    };
    card.addEventListener("click", launch);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); launch(); }
    });
  });
}

function toggleSaved(title) {
  if (savedGames.has(title)) savedGames.delete(title);
  else savedGames.add(title);
  storeSaved();
  renderCatalog();
  if (currentGame?.title === title) updateSaveButton();
}

function updateSaveButton() {
  const button = document.querySelector("#save-game");
  const saved = currentGame && savedGames.has(currentGame.title);
  button.classList.toggle("saved", Boolean(saved));
  button.setAttribute("aria-pressed", String(Boolean(saved)));
  button.innerHTML = `${saved ? "♥" : "♡"} <span>${saved ? "Saved" : "Save"}</span>`;
}

function openGame(game) {
  currentGame = game;
  document.querySelector("#dialog-title").textContent = game.title;
  document.querySelector("#dialog-category").textContent = game.category.toUpperCase();
  updateSaveButton();
  if (gameCleanup) gameCleanup();
  stage.innerHTML = "";
  const heading = document.createElement("div");
  heading.className = "game-panel";
  stage.append(heading);
  runGame(game.id, heading);
  dialog.showModal();
}

function setPanel(panel, title, instruction) {
  panel.replaceChildren();
  const h3 = document.createElement("h3");
  h3.textContent = title;
  const p = document.createElement("p");
  p.className = "game-instructions";
  p.textContent = instruction;
  panel.append(h3, p);
}

function makeButton(label, action, secondary = false) {
  const button = document.createElement("button");
  button.className = `game-button${secondary ? " secondary" : ""}`;
  button.textContent = label;
  button.addEventListener("click", action);
  return button;
}

function addStatus(panel) {
  const status = document.createElement("p");
  status.className = "game-status";
  panel.append(status);
  return status;
}

function runGame(id, panel) {
  if (id === "icedodo") return runIceDodo(panel);
  if (id === "tabletennis") return runTableTennis(panel);
  if (id === "monkeymart") return runMonkeyMart(panel);
  if (id === "market") return runMarket(panel);
  if (id === "tap") return runTap(panel);
  if (id === "whack") return runWhack(panel);
  if (id === "breakout") return runBreakout(panel);
  if (id === "catch") return runFruitCatch(panel);
  if (id === "bubble") return runBubbleBloom(panel);
  if (id === "platformer") return runSkybound(panel);
  if (id === "guess") return runGuess(panel);
  if (id === "memory") return runMemory(panel);
  if (id === "rps") return runRps(panel);
  if (id === "tictactoe") return runTicTacToe(panel);
  if (id === "quiz") return runQuiz(panel);
  if (id === "snake") return runSnake(panel);
  if (id === "merge") return runMerge(panel);
}

function runMonkeyMart(panel) {
  return runEmbeddedGame(panel, {
    title: "Monkey Mart",
    instruction: "Loading the full game in your browser — no download needed.",
    url: "./games/monkey-mart/index.html",
    credit: "Game credit: Monkey Mart · shared via Ultimate Game Stash"
  });
}

function runTableTennis(panel) {
  return runEmbeddedGame(panel, {
    title: "Table Tennis Ultimate Tournament",
    instruction: "Loading the full game in your browser — no download needed.",
    url: "./games/table-tennis/index.html",
    credit: "Game credit: Table Tennis Ultimate Tournament · shared via Ultimate Game Stash"
  });
}

function runIceDodo(panel) {
  return runEmbeddedGame(panel, {
    title: "Ice Dodo",
    instruction: "Loading the 3D obstacle course in your browser — no download needed.",
    url: "./games/ice-dodo/index.html",
    credit: "Game credit: Ice Dodo · by Seojoon Yeon / Onionfist Studio · shared via Ultimate Game Stash"
  });
}

function runEmbeddedGame(panel, game) {
  setPanel(panel, game.title, game.instruction);
  panel.classList.add("embedded-game-panel");
  const frame = document.createElement("iframe");
  frame.className = "embedded-game-frame";
  frame.title = `${game.title} game`;
  frame.src = game.url;
  frame.referrerPolicy = "no-referrer";
  frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-pointer-lock");
  frame.allowFullscreen = true;
  frame.setAttribute("allow", "fullscreen; gamepad");

  const credit = document.createElement("p");
  credit.className = "game-credit";
  credit.textContent = game.credit;
  frame.addEventListener("load", () => {
    const instruction = panel.querySelector(".game-instructions");
    if (instruction) instruction.textContent = "Game loaded — use the controls shown inside.";
  });
  panel.append(frame, credit);
  gameCleanup = () => {
    frame.src = "about:blank";
  };
}

function runMarket(panel) {
  setPanel(panel, "Market Meadow", "Run a tiny fruit shop! Move with WASD or arrows. Space harvests; E stocks the stall.");
  panel.classList.add("market-panel");
  const canvas = document.createElement("canvas");
  canvas.className = "game-canvas market-canvas";
  canvas.width = 560;
  canvas.height = 360;
  canvas.setAttribute("aria-label", "Market Meadow game board");
  const status = addStatus(panel);
  status.className += " market-status";
  const upgradeRow = document.createElement("div");
  upgradeRow.className = "market-upgrades";
  const helperButton = makeButton("Hire a helper · 30 coins", () => {});
  const stallButton = makeButton("Bigger stall · 45 coins", () => {}, true);
  upgradeRow.append(helperButton, stallButton);
  const tip = document.createElement("p");
  tip.className = "keyboard-hint";
  tip.textContent = "Pick ripe fruit, then visit the counter to restock. Keep the customers happy!";
  panel.append(canvas, status, upgradeRow, tip);

  const ctx = canvas.getContext("2d");
  canvas.width = 1120;
  canvas.height = 720;
  ctx.scale(2, 2);
  const tile = 40;
  const state = {
    player: { x: 6, y: 6, drawX: 6, drawY: 6, facing: 1 },
    fruit: [{ x: 2, y: 2, ripe: true, grow: 0 }, { x: 3, y: 2, ripe: true, grow: 0 }, { x: 2, y: 3, ripe: true, grow: 0 }, { x: 3, y: 3, ripe: false, grow: 0 }, { x: 2, y: 4, ripe: true, grow: 0 }],
    carried: 0,
    stock: 3,
    capacity: 6,
    coins: 0,
    sales: 0,
    customers: [],
    customerTimer: 1.8,
    saleTimer: 0,
    helper: false,
    expanded: false,
    toast: "Welcome! Your first customers are on their way.",
    toastTime: 3,
    animation: 0,
    ended: false
  };
  const fruitPalette = ["#ffdc72", "#ffae6d", "#78e1be", "#ff84ad", "#a28aff"];
  let frame = 0;
  let lastTime = 0;

  function roundedRect(x, y, width, height, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  }

  function drawPlant(plot, index) {
    const x = plot.x * tile + 20;
    const y = 40 + plot.y * tile + 24;
    const soil = ctx.createRadialGradient(x, y + 7, 2, x, y + 7, 24);
    soil.addColorStop(0, "#71503c");
    soil.addColorStop(1, "#9d7650");
    ctx.fillStyle = "#467b4f";
    ctx.beginPath();
    ctx.ellipse(x, y + 11, 23, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = soil;
    ctx.beginPath();
    ctx.ellipse(x, y + 8, 19, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#c59b67";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y + 8, 19, 8, 0, 0, Math.PI * 2);
    ctx.stroke();
    for (let leaf = 0; leaf < 7; leaf++) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((leaf / 7) * Math.PI * 2 + index * .15);
      const leafGradient = ctx.createLinearGradient(0, -18, 7, 5);
      leafGradient.addColorStop(0, leaf % 2 ? "#b3e779" : "#8fe078");
      leafGradient.addColorStop(1, leaf % 2 ? "#4caa66" : "#349268");
      ctx.fillStyle = leafGradient;
      ctx.beginPath();
      ctx.ellipse(0, -8, 6, 14, -.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#d0f09b88";
      ctx.lineWidth = .8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -17);
      ctx.stroke();
      ctx.restore();
    }
    if (plot.ripe) {
      const color = fruitPalette[index % fruitPalette.length];
      [[-9, -11], [7, -15], [2, -3], [-5, -1]].forEach(([dx, dy], fruitIndex) => {
        const fruitY = y + dy + Math.sin(state.animation * 4 + fruitIndex) * 1.5;
        ctx.fillStyle = "#42333b55";
        ctx.beginPath();
        ctx.ellipse(x + dx, fruitY + 2, 5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        const fruitGradient = ctx.createRadialGradient(x + dx - 2, fruitY - 2, 1, x + dx, fruitY, 8);
        fruitGradient.addColorStop(0, "#fff3bb");
        fruitGradient.addColorStop(.28, color);
        fruitGradient.addColorStop(1, index % 2 ? "#d46d63" : "#d59747");
        ctx.fillStyle = fruitGradient;
        ctx.beginPath();
        ctx.ellipse(x + dx, fruitY, 5.5, 7, fruitIndex % 2 ? .35 : -.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#5c9b57";
        ctx.beginPath();
        ctx.ellipse(x + dx + 2, fruitY - 7, 3.5, 1.6, -.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff99";
        ctx.beginPath();
        ctx.arc(x + dx - 1.8, fruitY - 2, 1, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      ctx.strokeStyle = "#65ad68";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y + 5);
      ctx.quadraticCurveTo(x - 1, y - 4, x, y - 9);
      ctx.stroke();
      ctx.fillStyle = "#a3db7b";
      ctx.beginPath();
      ctx.ellipse(x - 4, y - 4, 5, 2.5, -.6, 0, Math.PI * 2);
      ctx.ellipse(x + 4, y - 7, 5, 2.5, .6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawCustomer(customer, index) {
    const bob = Math.sin(state.animation * 5 + index) * 1.5;
    const x = customer.x * tile + 20;
    const y = 40 + customer.y * tile + 20 + bob;
    ctx.fillStyle = "#263b3544";
    ctx.beginPath();
    ctx.ellipse(x, y + 15, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#453d50";
    ctx.beginPath();
    ctx.ellipse(x - 4, y + 14, 4, 2, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 4, y + 14, 4, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffd2ae";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 8, y + 1); ctx.lineTo(x - 12, y + 8);
    ctx.moveTo(x + 8, y + 1); ctx.lineTo(x + 12, y + 7);
    ctx.stroke();
    const body = ctx.createLinearGradient(x - 9, y, x + 9, y + 14);
    body.addColorStop(0, "#fff0d3");
    body.addColorStop(.18, customer.color);
    body.addColorStop(1, customer.color);
    roundedRect(x - 9, y - 1, 18, 16, 7, body);
    ctx.fillStyle = "#ffe0c5";
    ctx.beginPath();
    ctx.ellipse(x, y - 7, 7.5, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = ["#583b39", "#402d48", "#805342", "#343849"][index % 4];
    ctx.beginPath();
    ctx.ellipse(x, y - 12, 8, 5, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#44344a";
    ctx.beginPath();
    ctx.arc(x - 2.5, y - 7, .8, 0, Math.PI * 2);
    ctx.arc(x + 2.5, y - 7, .8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#cf8877";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.arc(x, y - 4, 2, .15, Math.PI - .15);
    ctx.stroke();
    roundedRect(x + 7, y + 4, 7, 9, 2, "#c98f59");
    if (customer.state === "waiting") {
      ctx.fillStyle = "#00000020";
      ctx.beginPath();
      ctx.ellipse(x, y - 26, 17, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      roundedRect(x - 15, y - 34, 30, 18, 8, "#fff9e9");
      ctx.fillStyle = "#f4d38b";
      ctx.beginPath();
      ctx.moveTo(x - 4, y - 17); ctx.lineTo(x, y - 12); ctx.lineTo(x + 3, y - 18);
      ctx.fill();
      ctx.fillStyle = "#756347";
      ctx.font = "700 10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(state.stock ? "6  ✦" : "…", x, y - 22);
    }
  }

  function drawPlayer() {
    const x = state.player.drawX * tile + 20;
    const y = 40 + state.player.drawY * tile + 20;
    const bob = Math.sin(state.animation * 9) * (Math.abs(state.player.x - state.player.drawX) + Math.abs(state.player.y - state.player.drawY) > .05 ? 1.5 : .35);
    ctx.fillStyle = "#263b3550";
    ctx.beginPath();
    ctx.ellipse(x, y + 16, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#403b55";
    ctx.beginPath();
    ctx.ellipse(x - 4, y + 14, 4, 2, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 4, y + 14, 4, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    roundedRect(x - 12, y + 1 + bob, 24, 16, 7, "#6088bd");
    roundedRect(x - 13, y - 1 + bob, 7, 12, 3, "#eebd9d");
    roundedRect(x + 6, y - 1 + bob, 7, 12, 3, "#eebd9d");
    roundedRect(x - 13, y - 1 + bob, 6, 11, 3, "#eda95e");
    ctx.fillStyle = "#ffdfc2";
    ctx.beginPath();
    ctx.ellipse(x, y - 8 + bob, 8, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#5e4542";
    ctx.beginPath();
    ctx.ellipse(x, y - 14 + bob, 9, 5, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f5c955";
    ctx.beginPath();
    ctx.ellipse(x, y - 13 + bob, 13, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#493a48";
    ctx.beginPath();
    ctx.arc(x + state.player.facing * 3, y - 8 + bob, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#bd7568";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x + state.player.facing * 1.5, y - 5 + bob, 2, .2, Math.PI - .2);
    ctx.stroke();
    roundedRect(x + 6, y + 4 + bob, 8, 10, 3, "#9b6b4c");
    roundedRect(x + 8, y + 6 + bob, 4, 3, 1.5, "#f5d485");
    if (state.carried > 0) {
      ctx.font = "13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("🍌".repeat(Math.min(state.carried, 3)), x, y - 27 + bob);
    }
  }

  function drawTree(x, y, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = "#456c45";
    ctx.beginPath();
    ctx.ellipse(0, 9, 15, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    roundedRect(-4, -2, 8, 20, 4, "#966342");
    [[-9, -8, 13, "#4d9b62"], [5, -12, 14, "#70b86d"], [0, -22, 14, "#8bc975"], [-12, -19, 9, "#69ad65"], [12, -20, 9, "#62a765"]].forEach(([leafX, leafY, radius, color]) => {
      ctx.fillStyle = "#345f49";
      ctx.beginPath();
      ctx.arc(leafX + 1, leafY + 2, radius, 0, Math.PI * 2);
      ctx.fill();
      const leaf = ctx.createRadialGradient(leafX - 4, leafY - 5, 1, leafX, leafY, radius);
      leaf.addColorStop(0, "#c4e98b");
      leaf.addColorStop(.5, color);
      leaf.addColorStop(1, "#3d895a");
      ctx.fillStyle = leaf;
      ctx.beginPath();
      ctx.arc(leafX, leafY, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff48";
      ctx.beginPath();
      ctx.arc(leafX - 4, leafY - 4, 2, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawFlower(x, y, color, size = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    ctx.strokeStyle = "#488d5c";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 3); ctx.lineTo(0, 12); ctx.stroke();
    ctx.fillStyle = "#fffcdb";
    for (let petal = 0; petal < 5; petal++) {
      ctx.save();
      ctx.rotate((petal / 5) * Math.PI * 2);
      ctx.beginPath(); ctx.ellipse(0, -5, 3, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function draw() {
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 560, 360);
    const sky = ctx.createLinearGradient(0, 0, 0, 360);
    sky.addColorStop(0, "#a9e7e6");
    sky.addColorStop(.35, "#c7edce");
    sky.addColorStop(1, "#83c77c");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 560, 360);
    roundedRect(0, 0, 560, 360, 18, sky);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(0, 0, 560, 360, 18);
    ctx.clip();

    ctx.fillStyle = "#ffffff62";
    [[65, 72, 22], [83, 68, 17], [101, 73, 21], [300, 58, 18], [319, 54, 15], [336, 59, 18]].forEach(([x, y, radius]) => {
      ctx.beginPath(); ctx.arc(x, y, radius, Math.PI, 0); ctx.fill();
    });
    ctx.fillStyle = "#e8d0a1";
    ctx.beginPath();
    ctx.moveTo(0, 204); ctx.bezierCurveTo(132, 188, 184, 255, 264, 242);
    ctx.bezierCurveTo(362, 226, 385, 166, 560, 187);
    ctx.lineTo(560, 260); ctx.bezierCurveTo(425, 251, 362, 303, 263, 286);
    ctx.bezierCurveTo(162, 269, 102, 236, 0, 258); ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#fff2ce";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#f3dfb9";
    ctx.beginPath();
    ctx.moveTo(0, 211); ctx.bezierCurveTo(120, 198, 185, 265, 266, 250);
    ctx.bezierCurveTo(379, 232, 418, 180, 560, 195);
    ctx.lineTo(560, 245); ctx.bezierCurveTo(427, 237, 358, 291, 268, 275);
    ctx.bezierCurveTo(163, 257, 99, 224, 0, 244); ctx.closePath();
    ctx.fill();

    for (let tuft = 0; tuft < 46; tuft++) {
      const x = (tuft * 113 + 25) % 550;
      const y = 68 + ((tuft * 67 + 29) % 273);
      ctx.strokeStyle = tuft % 3 ? "#518e5c70" : "#e2f0a980";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y + 3);
      ctx.quadraticCurveTo(x - 3, y - 3, x - 4, y - 6);
      ctx.moveTo(x + 2, y + 3);
      ctx.quadraticCurveTo(x + 5, y - 1, x + 5, y - 5);
      ctx.stroke();
    }

    drawTree(214, 144, .82);
    drawTree(535, 147, .8);
    drawTree(208, 328, .66);
    drawFlower(235, 308, "#ff94b3", .9);
    drawFlower(224, 319, "#ffd36d", .72);
    drawFlower(337, 287, "#ff8ba6", .8);
    drawFlower(346, 300, "#f9db74", .65);
    drawFlower(536, 286, "#c398ff", .8);

    ctx.fillStyle = "#517f4c";
    ctx.beginPath(); ctx.roundRect(17, 73, 166, 185, 18); ctx.fill();
    ctx.fillStyle = "#7a503c";
    ctx.beginPath(); ctx.roundRect(21, 69, 158, 182, 16); ctx.fill();
    const garden = ctx.createLinearGradient(24, 76, 174, 245);
    garden.addColorStop(0, "#b88b55"); garden.addColorStop(1, "#8b6344");
    ctx.fillStyle = garden;
    ctx.beginPath(); ctx.roundRect(25, 74, 150, 171, 13); ctx.fill();
    ctx.strokeStyle = "#dfbd7d";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#fff2cf";
    ctx.font = "700 11px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("SUNNY LITTLE ORCHARD", 33, 89);
    ctx.fillStyle = "#f4daac";
    ctx.font = "9px sans-serif";
    ctx.fillText("fresh fruit grows here", 33, 100);

    state.fruit.forEach(drawPlant);

    drawTree(24, 304, .77);
    drawFlower(72, 307, "#ff7fa8", 1.1);
    drawFlower(91, 316, "#ffe17b", .85);
    drawFlower(185, 298, "#df9cff", .9);

    ctx.fillStyle = "#00000018";
    ctx.beginPath(); ctx.ellipse(443, 207, 100, 19, 0, 0, Math.PI * 2); ctx.fill();
    roundedRect(357, 91, 179, 125, 13, "#82543a");
    roundedRect(351, 84, 179, 126, 12, "#d28b54");
    roundedRect(359, 92, 163, 110, 9, "#fff1d2");
    ctx.fillStyle = "#fff9e8";
    ctx.beginPath(); ctx.roundRect(371, 98, 139, 34, 6); ctx.fill();
    ctx.fillStyle = "#417651";
    ctx.font = "800 16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("MEADOW MARKET", 440, 114);
    ctx.fillStyle = "#8b7153";
    ctx.font = "10px sans-serif";
    ctx.fillText("a happy little fruit shop", 440, 126);

    const awningY = 136;
    ctx.fillStyle = "#fff6dc";
    ctx.fillRect(344, awningY, 193, 15);
    const awning = ["#ec866d", "#fff1d2", "#e7a65a", "#fff1d2", "#e87981", "#fff1d2", "#72b982"];
    awning.forEach((color, index) => {
      const stripeX = 344 + index * 27.5;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(stripeX, awningY);
      ctx.lineTo(stripeX + 27.5, awningY);
      ctx.lineTo(stripeX + 26, awningY + 20);
      ctx.quadraticCurveTo(stripeX + 13.5, awningY + 29, stripeX + 1, awningY + 20);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#ffffff69";
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    roundedRect(350, 163, 183, 53, 5, "#b57445");
    roundedRect(356, 167, 171, 38, 4, "#e5aa6b");
    ctx.fillStyle = "#fff0ce";
    ctx.fillRect(356, 197, 171, 8);
    ctx.strokeStyle = "#f1d497";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(361, 202); ctx.lineTo(522, 202); ctx.stroke();
    ctx.fillStyle = "#815637";
    ctx.font = "700 10px sans-serif";
    ctx.fillText("FRESH PICK · 6 COINS", 441, 184);
    for (let fruit = 0; fruit < Math.min(state.stock, 10); fruit++) {
      const x = 373 + (fruit % 5) * 31;
      const y = 194 - Math.floor(fruit / 5) * 7;
      const color = fruitPalette[fruit % fruitPalette.length];
      ctx.fillStyle = "#75493477";
      ctx.beginPath(); ctx.ellipse(x, y + 3, 8, 3, 0, 0, Math.PI * 2); ctx.fill();
      const glow = ctx.createRadialGradient(x - 3, y - 4, 1, x, y, 10);
      glow.addColorStop(0, "#fff0bb"); glow.addColorStop(.35, color); glow.addColorStop(1, "#ce6e68");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.ellipse(x, y - 1, 7, 9, fruit % 2 ? .3 : -.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#5b9b57";
      ctx.beginPath(); ctx.ellipse(x + 3, y - 8, 4, 2, -.55, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#7d513e";
    ctx.fillRect(369, 209, 6, 23);
    ctx.fillRect(508, 209, 6, 23);
    roundedRect(373, 221, 138, 12, 5, "#ddb77a");
    ctx.fillStyle = "#705039";
    ctx.font = "700 9px sans-serif";
    ctx.fillText("PRESS E TO RESTOCK", 442, 230);

    ctx.fillStyle = "#fff6de";
    ctx.beginPath(); ctx.roundRect(255, 75, 74, 23, 11); ctx.fill();
    ctx.fillStyle = "#54865a";
    ctx.font = "700 9px sans-serif";
    ctx.fillText("MARKET LANE", 292, 89);
    ctx.fillStyle = "#f8e6c6";
    ctx.fillRect(383, 265, 126, 3);
    ctx.fillStyle = "#ae8253";
    ctx.fillRect(383, 269, 126, 6);
    ctx.fillStyle = "#6c543e";
    ctx.font = "700 8px sans-serif";
    ctx.fillText("HAPPY CUSTOMERS", 446, 288);

    state.customers.forEach(drawCustomer);
    drawPlayer();
    drawFlower(317 + Math.sin(state.animation * 2) * 5, 126, "#fff3ab", .7);

    ctx.restore();
    roundedRect(0, 0, 560, 38, [18, 18, 0, 0], "#27354deF");
    const hud = ctx.createLinearGradient(0, 0, 0, 38);
    hud.addColorStop(0, "#3a4b67");
    hud.addColorStop(1, "#26364b");
    roundedRect(0, 0, 560, 38, [18, 18, 0, 0], hud);
    ctx.fillStyle = "#ffdb72";
    ctx.beginPath(); ctx.arc(20, 19, 11, 0, Math.PI * 2); ctx.fill();
    ctx.font = "14px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("🍌", 20, 24);
    ctx.fillStyle = "#f8f2e4";
    ctx.font = "700 12px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`${state.carried} PICKED`, 37, 23);
    ctx.fillStyle = "#a7e39c";
    ctx.beginPath(); ctx.arc(133, 19, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillText("🧺", 133, 24);
    ctx.fillStyle = "#f8f2e4";
    ctx.fillText(`${state.stock}/${state.capacity}`, 149, 23);
    ctx.fillStyle = "#ffd579";
    ctx.beginPath(); ctx.arc(204, 19, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#4d4560";
    ctx.font = "700 12px sans-serif";
    ctx.fillText("✦", 204, 23);
    ctx.fillStyle = "#f8f2e4";
    ctx.font = "700 11px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`${state.coins} COINS`, 221, 23);

    roundedRect(435, 7, 113, 24, 12, "#ffffff19");
    ctx.textAlign = "right";
    ctx.fillStyle = "#e7ddff";
    ctx.font = "700 10px sans-serif";
    ctx.fillText(`TODAY ${state.sales}/20`, 538, 23);

    if (state.toastTime > 0) {
      const toastWidth = Math.min(440, Math.max(220, state.toast.length * 5.9));
      ctx.fillStyle = "#25394b33";
      ctx.beginPath(); ctx.roundRect(280 - toastWidth / 2, 320, toastWidth, 27, 13); ctx.fill();
      roundedRect(280 - toastWidth / 2, 317, toastWidth, 27, 13, "#fffaf0");
      ctx.fillStyle = "#526448";
      ctx.font = "600 10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(state.toast, 280, 334, toastWidth - 18);
    }
    const progress = state.sales >= 20 ? "Market star!" : `Shop goal: serve 20 customers · ${state.sales}/20`;
    status.textContent = `${progress} · 🧺 ${state.stock}/${state.capacity} · 🍌 ${Math.floor(state.carried)} · 🪙 ${state.coins}`;
  }

  function say(message) {
    state.toast = message;
    state.toastTime = 2.4;
  }

  function move(dx, dy) {
    if (state.ended) return;
    const x = Math.max(0, Math.min(13, state.player.x + dx));
    const y = Math.max(0, Math.min(7, state.player.y + dy));
    if (x === state.player.x && y === state.player.y) return;
    state.player.x = x;
    state.player.y = y;
    state.player.facing = dx || state.player.facing;
    const ripe = state.fruit.find((plot) => plot.x === x && plot.y === y && plot.ripe);
    if (ripe) {
      if (state.carried < 5) {
        ripe.ripe = false;
        ripe.grow = 5;
        state.carried += 1;
        say("Fresh fruit picked! Head to the stall to stock it.");
      } else say("Your basket is full — stock the stall first!");
    }
  }

  function interact() {
    const nearStall = Math.abs(state.player.x - 10) <= 1 && Math.abs(state.player.y - 3) <= 1;
    if (!nearStall) {
      say("Move beside the fruit stall to stock it.");
      return;
    }
    if (state.carried === 0) {
      say("Your basket is empty. Pick ripe fruit in the garden!");
      return;
    }
    const added = Math.min(state.carried, state.capacity - state.stock);
    if (added <= 0) {
      say("The stall is full. A bigger stall adds more space.");
      return;
    }
    state.stock += added;
    state.carried -= added;
    say(`Stall restocked with ${added} fresh ${added === 1 ? "fruit" : "fruits"}!`);
  }

  function handleKey(event) {
    const key = event.key.toLowerCase();
    const directions = {
      arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1],
      arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0]
    };
    if (directions[key]) {
      event.preventDefault();
      move(...directions[key]);
    } else if (key === "e") {
      event.preventDefault();
      interact();
    } else if (event.code === "Space" || key === " " || key === "spacebar") {
      event.preventDefault();
      const ripe = state.fruit.find((plot) => Math.abs(plot.x - state.player.x) + Math.abs(plot.y - state.player.y) <= 1 && plot.ripe);
      if (ripe && state.carried < 5) {
        ripe.ripe = false; ripe.grow = 5; state.carried += 1;
        say("Picked a ripe fruit!");
      } else say("Walk up to a ripe plant to harvest.");
    }
  }

  function upgrade(kind) {
    if (kind === "helper") {
      if (state.helper) return say("Your garden helper is already on the team!");
      if (state.coins < 30) return say("The garden helper costs 30 coins. Make a few more sales!");
      state.coins -= 30; state.helper = true;
      helperButton.textContent = "✓ Garden helper hired";
      helperButton.disabled = true;
      say("A garden helper joined! They harvest and restock for you.");
    } else {
      if (state.expanded) return say("Your fruit stall is already expanded!");
      if (state.coins < 45) return say("A bigger stall costs 45 coins. Keep serving customers!");
      state.coins -= 45; state.capacity += 6; state.expanded = true;
      stallButton.textContent = "✓ Bigger stall built";
      stallButton.disabled = true;
      say("Stall expanded! It can hold more fresh fruit.");
    }
  }
  helperButton.addEventListener("click", () => upgrade("helper"));
  stallButton.addEventListener("click", () => upgrade("stall"));

  const dpad = document.createElement("div");
  dpad.className = "market-dpad";
  [["↑", 0, -1], ["←", -1, 0], ["↓", 0, 1], ["→", 1, 0]].forEach(([label, dx, dy]) => {
    const button = makeButton(label, () => move(dx, dy), true);
    button.setAttribute("aria-label", `Move ${label}`);
    dpad.append(button);
  });
  const stockButton = makeButton("Stock stall", interact);
  stockButton.classList.add("market-stock-button");
  panel.append(dpad, stockButton);

  function tick(time) {
    const delta = Math.min((time - lastTime) / 1000 || 0, .05);
    lastTime = time;
    state.animation += delta;
    state.toastTime -= delta;
    state.player.drawX += (state.player.x - state.player.drawX) * Math.min(delta * 12, 1);
    state.player.drawY += (state.player.y - state.player.drawY) * Math.min(delta * 12, 1);
    state.fruit.forEach((plot) => {
      if (!plot.ripe) {
        plot.grow -= delta;
        if (plot.grow <= 0) plot.ripe = true;
      }
    });
    state.customerTimer -= delta;
    if (state.customerTimer <= 0 && state.customers.length < 4) {
      state.customers.push({
        x: 12, y: 5 + (state.customers.length % 3), wait: 0, state: "walking",
        color: ["#ec7790", "#78a8e1", "#e7ae5e", "#8b79c9"][Math.floor(Math.random() * 4)]
      });
      state.customerTimer = 4;
    }
    const first = state.customers[0];
    if (first) {
      if (first.state === "walking") {
        first.x += (10.4 - first.x) * Math.min(delta * 2, 1);
        first.y += (4.4 - first.y) * Math.min(delta * 2, 1);
        if (Math.abs(first.x - 10.4) < .12) first.state = "waiting";
      } else if (state.stock > 0) {
        state.saleTimer += delta;
        if (state.saleTimer > 1.6) {
          state.saleTimer = 0;
          state.stock -= 1;
          state.coins += 6;
          state.sales += 1;
          say("Lovely! A customer bought fresh fruit · +6 coins");
          state.customers.shift();
        }
      } else {
        first.wait += delta;
        if (first.wait > 13) {
          state.customers.shift();
          say("A customer left. Stock your stall to keep the queue happy.");
        }
      }
    } else state.saleTimer = 0;
    if (state.helper) {
      state.customerTimer -= delta * .35;
      state.carried = Math.min(state.carried + delta * .45, 5);
      if (state.stock < state.capacity && state.carried >= 1.9) {
        state.carried -= 1;
        state.stock += 1;
      }
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  window.addEventListener("keydown", handleKey);
  frame = requestAnimationFrame(tick);
  gameCleanup = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("keydown", handleKey);
  };
}

function runWhack(panel) {
  setPanel(panel, "Garden Bonk", "Catch the cheeky critters! Tap them before they pop back underground.");
  const board = document.createElement("div");
  board.className = "whack-grid";
  const status = addStatus(panel);
  let score = 0;
  let active = -1;
  let timeLeft = 25;
  let ticker;
  const holes = Array.from({ length: 9 }, (_, index) => {
    const hole = document.createElement("button");
    hole.className = "whack-hole";
    hole.setAttribute("aria-label", `Garden hole ${index + 1}`);
    hole.innerHTML = '<span class="hole-dirt"></span><span class="hole-critter">🐹</span>';
    hole.addEventListener("click", () => {
      if (index !== active) return;
      score += 1;
      status.textContent = `Score ${score} · ${timeLeft}s`;
      hole.classList.remove("popped");
      active = -1;
    });
    board.append(hole);
    return hole;
  });
  const start = makeButton("Start garden patrol", () => {
    start.disabled = true;
    active = -1;
    ticker = setInterval(() => {
      timeLeft -= 1;
      status.textContent = `Score ${score} · ${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(ticker);
        holes.forEach((hole) => hole.classList.remove("popped"));
        status.textContent = `Time! You bonked ${score} critters.`;
        start.disabled = false;
        start.textContent = "Play again";
        return;
      }
      holes.forEach((hole) => hole.classList.remove("popped"));
      active = Math.floor(Math.random() * holes.length);
      holes[active].classList.add("popped");
    }, 750);
  });
  panel.append(board, start);
  status.textContent = "Score 0 · 25s";
  gameCleanup = () => clearInterval(ticker);
}

function runBreakout(panel) {
  setPanel(panel, "Prism Breaker", "Move your mouse or use ← → to steer. Click the board to launch the ball.");
  const canvas = document.createElement("canvas");
  canvas.className = "game-canvas arcade-canvas";
  canvas.width = 440; canvas.height = 290;
  const status = addStatus(panel);
  status.className += " score-line";
  const ctx = canvas.getContext("2d");
  const paddle = { x: 187, y: 263, width: 66, height: 11 };
  const ball = { x: 220, y: 245, dx: 2.8, dy: -3.2, radius: 7, launched: false };
  const colors = ["#ff84ad", "#ffbd73", "#ffdc72", "#78e1be", "#91b9ff", "#b59aff"];
  const bricks = [];
  let score = 0; let lives = 3; let running = true; let frame = 0;
  for (let row = 0; row < 5; row++) for (let column = 0; column < 8; column++) bricks.push({ x: 18 + column * 51, y: 35 + row * 25, alive: true, color: colors[row] });

  function draw() {
    const gradient = ctx.createLinearGradient(0, 0, 440, 290);
    gradient.addColorStop(0, "#18182b"); gradient.addColorStop(1, "#202039");
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, 440, 290);
    ctx.fillStyle = "#ffffff09";
    for (let i = 0; i < 36; i++) {
      const x = (i * 73 + 19) % 440; const y = (i * 41 + 13) % 290;
      ctx.beginPath(); ctx.arc(x, y, i % 3 ? 1 : 2, 0, Math.PI * 2); ctx.fill();
    }
    bricks.forEach((brick) => {
      if (!brick.alive) return;
      roundedBrick(brick.x, brick.y, 45, 16, brick.color);
    });
    const glow = ctx.createLinearGradient(paddle.x, 0, paddle.x + paddle.width, 0);
    glow.addColorStop(0, "#a48aff"); glow.addColorStop(1, "#78e1be");
    roundedBrick(paddle.x, paddle.y, paddle.width, paddle.height, glow);
    ctx.shadowColor = "#ffdc72"; ctx.shadowBlur = 16;
    ctx.fillStyle = "#fff1bc"; ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
    status.textContent = `Score ${score}  ·  ${"♥".repeat(lives)}${"♡".repeat(3 - lives)}`;
    if (!ball.launched) {
      ctx.fillStyle = "#ffffffa8"; ctx.font = "12px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("CLICK TO LAUNCH", 220, 235);
    }
  }

  function roundedBrick(x, y, width, height, color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x, y, width, height, 5); ctx.fill();
    ctx.fillStyle = "#ffffff35"; ctx.fillRect(x + 5, y + 3, width - 10, 2);
  }

  function step() {
    if (!running) return;
    frame = requestAnimationFrame(step);
    if (ball.launched) {
      ball.x += ball.dx; ball.y += ball.dy;
      if (ball.x < ball.radius || ball.x > 440 - ball.radius) ball.dx *= -1;
      if (ball.y < ball.radius) ball.dy *= -1;
      if (ball.dy > 0 && ball.y + ball.radius >= paddle.y && ball.y < paddle.y + paddle.height && ball.x > paddle.x - 4 && ball.x < paddle.x + paddle.width + 4) {
        const hit = (ball.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2);
        ball.dx = hit * 4.2;
        ball.dy = -Math.max(2.6, Math.sqrt(19 - ball.dx * ball.dx));
        ball.y = paddle.y - ball.radius;
      }
      const brick = bricks.find((item) => item.alive && ball.x >= item.x - ball.radius && ball.x <= item.x + 45 + ball.radius && ball.y >= item.y - ball.radius && ball.y <= item.y + 16 + ball.radius);
      if (brick) {
        brick.alive = false; ball.dy *= -1; score += 10;
      }
      if (ball.y > 300) {
        lives -= 1;
        if (lives <= 0) {
          running = false; status.textContent = `Game over · Final score ${score}`;
        } else {
          ball.x = paddle.x + paddle.width / 2; ball.y = paddle.y - 10; ball.launched = false;
        }
      }
      if (bricks.every((item) => !item.alive)) {
        bricks.forEach((item) => { item.alive = true; });
        ball.dy = -Math.abs(ball.dy); score += 100;
      }
    }
    draw();
  }
  function movePaddle(x) { paddle.x = Math.max(0, Math.min(440 - paddle.width, x - paddle.width / 2)); }
  function pointer(event) {
    const bounds = canvas.getBoundingClientRect();
    movePaddle((event.clientX - bounds.left) * canvas.width / bounds.width);
  }
  function keydown(event) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      paddle.x = Math.max(0, Math.min(440 - paddle.width, paddle.x + (event.key === "ArrowLeft" ? -24 : 24)));
    }
    if (event.code === "Space" && !ball.launched && running) { event.preventDefault(); ball.launched = true; }
  }
  function launch() { if (running) ball.launched = true; }
  canvas.addEventListener("pointermove", pointer);
  canvas.addEventListener("click", launch);
  window.addEventListener("keydown", keydown);
  panel.append(canvas);
  frame = requestAnimationFrame(step);
  gameCleanup = () => { running = false; cancelAnimationFrame(frame); canvas.removeEventListener("pointermove", pointer); canvas.removeEventListener("click", launch); window.removeEventListener("keydown", keydown); };
}

function runFruitCatch(panel) {
  setPanel(panel, "Berry Basket", "Move your basket with your mouse or ← →. Catch fruit; dodge the grumpy weeds!");
  const canvas = document.createElement("canvas");
  canvas.className = "game-canvas arcade-canvas";
  canvas.width = 400; canvas.height = 290;
  const status = addStatus(panel);
  status.className += " score-line";
  const ctx = canvas.getContext("2d");
  const basket = { x: 180, y: 250, width: 48, height: 24 };
  const falling = [];
  const colors = ["#ff84ad", "#ffdc72", "#78e1be", "#ffad74", "#af98ff"];
  let score = 0; let misses = 0; let spawn = 0; let last = 0; let running = true; let frame = 0;
  function draw() {
    const bg = ctx.createLinearGradient(0, 0, 0, 290);
    bg.addColorStop(0, "#172d4a"); bg.addColorStop(1, "#315578");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 400, 290);
    for (let star = 0; star < 36; star++) {
      ctx.fillStyle = `rgba(255,255,255,${.18 + (star % 4) * .1})`;
      ctx.beginPath(); ctx.arc((star * 97) % 400, (star * 53) % 200, star % 5 === 0 ? 2 : 1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#43815d"; ctx.fillRect(0, 276, 400, 14);
    falling.forEach((fruit) => {
      ctx.font = "25px sans-serif"; ctx.textAlign = "center"; ctx.fillText(fruit.bad ? "🌵" : fruit.icon, fruit.x, fruit.y);
    });
    ctx.fillStyle = "#ffca72"; ctx.beginPath(); ctx.roundRect(basket.x, basket.y, basket.width, basket.height, [4, 4, 13, 13]); ctx.fill();
    ctx.fillStyle = "#f8e6bd"; ctx.fillRect(basket.x - 3, basket.y, basket.width + 6, 4);
    status.textContent = `Fruit ${score}  ·  Misses ${misses}/5`;
  }
  function step(time) {
    if (!running) return;
    const delta = Math.min((time - last) / 1000 || 0, .04); last = time;
    spawn += delta;
    if (spawn > .72) {
      falling.push({ x: 20 + Math.random() * 360, y: -15, speed: 90 + Math.random() * 80, icon: ["🍓", "🍊", "🍋", "🍐", "🍎"][Math.floor(Math.random() * 5)], bad: Math.random() < .15 });
      spawn = 0;
    }
    falling.forEach((fruit) => {
      fruit.y += fruit.speed * delta;
      if (fruit.y > basket.y && fruit.y < basket.y + basket.height + 12 && fruit.x > basket.x - 8 && fruit.x < basket.x + basket.width + 8) {
        if (fruit.bad) misses += 1; else score += 1;
        fruit.y = 400;
      } else if (fruit.y > 290) {
        if (!fruit.bad) misses += 1;
        fruit.y = 400;
      }
    });
    for (let i = falling.length - 1; i >= 0; i--) if (falling[i].y > 350) falling.splice(i, 1);
    if (misses >= 5) { running = false; status.textContent = `Garden closed · You caught ${score} fruit`; draw(); return; }
    draw();
    frame = requestAnimationFrame(step);
  }
  function move(event) {
    if (event.type === "pointermove") {
      const bounds = canvas.getBoundingClientRect();
      basket.x = Math.max(0, Math.min(400 - basket.width, (event.clientX - bounds.left) * 400 / bounds.width - basket.width / 2));
    } else {
      basket.x = Math.max(0, Math.min(400 - basket.width, basket.x + (event.key === "ArrowLeft" ? -23 : 23)));
    }
  }
  canvas.addEventListener("pointermove", move);
  const keyHandler = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event); }
  };
  window.addEventListener("keydown", keyHandler);
  frame = requestAnimationFrame(step);
  gameCleanup = () => { running = false; cancelAnimationFrame(frame); canvas.removeEventListener("pointermove", move); window.removeEventListener("keydown", keyHandler); };
  panel.append(canvas);
}

function runBubbleBloom(panel) {
  setPanel(panel, "Bubble Bloom", "Match the glowing color! Clear as many bubbles as you can in 20 seconds.");
  const palette = [{ name: "pink", icon: "✿", color: "#ff84ad" }, { name: "mint", icon: "❋", color: "#78e1be" }, { name: "sun", icon: "✦", color: "#ffdc72" }, { name: "lilac", icon: "✧", color: "#a28aff" }];
  const grid = document.createElement("div");
  grid.className = "bubble-grid";
  const status = addStatus(panel);
  const target = document.createElement("div");
  target.className = "bubble-target";
  let wanted = palette[Math.floor(Math.random() * palette.length)];
  let score = 0; let timeLeft = 0; let timer;
  function nextTarget() {
    wanted = palette[Math.floor(Math.random() * palette.length)];
    target.innerHTML = `POP THE <strong style="color:${wanted.color}">${wanted.name.toUpperCase()}</strong> BLOOMS ${wanted.icon}`;
  }
  target.className = "bubble-target";
  const cells = Array.from({ length: 20 }, () => {
    const bubble = document.createElement("button");
    bubble.className = "bubble-cell";
    const flower = palette[Math.floor(Math.random() * palette.length)];
    bubble.dataset.kind = flower.name;
    bubble.textContent = flower.icon;
    bubble.disabled = true;
    bubble.style.setProperty("--bubble-color", flower.color);
    bubble.setAttribute("aria-label", `${flower.name} bubble`);
    bubble.addEventListener("click", () => {
      if (timeLeft <= 0) return;
      if (bubble.dataset.kind === wanted.name) {
        score += 1; status.textContent = `Bloom score ${score} · ${timeLeft}s`;
        bubble.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(1.7)", opacity: 0 }], { duration: 180 });
        const flower2 = palette[Math.floor(Math.random() * palette.length)];
        bubble.dataset.kind = flower2.name; bubble.textContent = flower2.icon;
        bubble.style.setProperty("--bubble-color", flower2.color);
        nextTarget();
      } else {
        score = Math.max(0, score - 1); status.textContent = `Wrong color! Score ${score} · ${timeLeft}s`;
        bubble.classList.add("bubble-wrong"); setTimeout(() => bubble.classList.remove("bubble-wrong"), 250);
      }
    });
    grid.append(bubble);
    return bubble;
  });
  nextTarget();
  status.textContent = "Ready when you are!";
  const start = makeButton("Start blooming", begin);
  function begin() {
    clearInterval(timer);
    score = 0;
    timeLeft = 20;
    cells.forEach((bubble) => { bubble.disabled = false; });
    status.textContent = `Bloom score 0 · ${timeLeft}s`;
    start.disabled = true;
    start.textContent = "Blooming…";
    timer = setInterval(() => {
      timeLeft -= 1; status.textContent = `Bloom score ${score} · ${timeLeft}s`;
      if (timeLeft <= 0) {
        clearInterval(timer); cells.forEach((bubble) => { bubble.disabled = true; });
        status.textContent = `Time! You grew a bloom score of ${score}.`;
        start.textContent = "Play again"; start.disabled = false;
      }
    }, 1000);
  }
  panel.append(target, grid, start);
  gameCleanup = () => clearInterval(timer);
}

function runSkybound(panel) {
  setPanel(panel, "Skybound", "Move with ← → or A/D. Press Space or ↑ to jump. Gather stars and reach the flag!");
  const canvas = document.createElement("canvas");
  canvas.className = "game-canvas arcade-canvas";
  canvas.width = 440; canvas.height = 280;
  const status = addStatus(panel);
  status.className += " score-line";
  const ctx = canvas.getContext("2d");
  const platforms = [{ x: 0, y: 255, width: 110 }, { x: 140, y: 215, width: 88 }, { x: 258, y: 175, width: 82 }, { x: 360, y: 132, width: 80 }];
  const stars = [{ x: 180, y: 189, found: false }, { x: 297, y: 149, found: false }, { x: 399, y: 106, found: false }];
  const player = { x: 35, y: 210, vx: 0, vy: 0, grounded: false };
  const keys = new Set();
  let won = false; let frame = 0; let last = 0;
  function draw() {
    const sky = ctx.createLinearGradient(0, 0, 0, 280);
    sky.addColorStop(0, "#283b73"); sky.addColorStop(1, "#a182cd");
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 440, 280);
    for (let i = 0; i < 36; i++) {
      ctx.fillStyle = "#fff9";
      ctx.beginPath(); ctx.arc((i * 89) % 440, (i * 51) % 220, i % 5 === 0 ? 2 : 1, 0, Math.PI * 2); ctx.fill();
    }
    platforms.forEach((platform) => {
      ctx.fillStyle = "#4a4270"; ctx.beginPath(); ctx.roundRect(platform.x, platform.y, platform.width, 16, 8); ctx.fill();
      ctx.fillStyle = "#79d6b1"; ctx.beginPath(); ctx.roundRect(platform.x, platform.y - 5, platform.width, 10, 6); ctx.fill();
    });
    stars.forEach((star) => {
      if (star.found) return;
      ctx.fillStyle = "#ffdf76"; ctx.shadowColor = "#ffe68d"; ctx.shadowBlur = 12;
      ctx.font = "22px sans-serif"; ctx.textAlign = "center"; ctx.fillText("✦", star.x, star.y); ctx.shadowBlur = 0;
    });
    ctx.fillStyle = "#ff84ad"; ctx.fillRect(418, 88, 3, 44);
    ctx.fillStyle = "#ffdc72"; ctx.beginPath(); ctx.moveTo(420, 88); ctx.lineTo(438, 96); ctx.lineTo(420, 104); ctx.fill();
    ctx.fillStyle = "#ffe1bf"; ctx.beginPath(); ctx.arc(player.x + 10, player.y + 8, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#a28aff"; ctx.beginPath(); ctx.roundRect(player.x, player.y + 14, 20, 15, 6); ctx.fill();
    ctx.fillStyle = "#4e436a"; ctx.beginPath(); ctx.arc(player.x + 13, player.y + 7, 1.5, 0, Math.PI * 2); ctx.fill();
    const count = stars.filter((star) => star.found).length;
    status.textContent = won ? `Island reached! All ${count} stars collected ✨` : `Stars ${count}/3 · Find the flag!`;
  }
  function step(time) {
    if (won) { draw(); return; }
    const delta = Math.min((time - last) / 1000 || .016, .04); last = time;
    const previousBottom = player.y + 29;
    if (keys.has("ArrowLeft") || keys.has("a")) player.vx = -125;
    else if (keys.has("ArrowRight") || keys.has("d")) player.vx = 125;
    else player.vx *= .8;
    player.x = Math.max(0, Math.min(420, player.x + player.vx * delta));
    player.vy = Math.min(player.vy + 430 * delta, 300);
    player.y += player.vy * delta;
    player.grounded = false;
    platforms.forEach((platform) => {
      if (player.vy >= 0 && previousBottom <= platform.y && player.y + 29 >= platform.y && player.x + 18 > platform.x && player.x + 2 < platform.x + platform.width) {
        player.y = platform.y - 29; player.vy = 0; player.grounded = true;
      }
    });
    stars.forEach((star) => {
      if (Math.abs(player.x + 10 - star.x) < 18 && Math.abs(player.y + 12 - star.y) < 23) star.found = true;
    });
    if (player.y > 290) { player.x = 35; player.y = 210; player.vx = 0; player.vy = 0; }
    if (player.x > 406 && player.y < 140) won = true;
    draw();
    frame = requestAnimationFrame(step);
  }
  function keydown(event) {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(event.key)) event.preventDefault();
    keys.add(event.key);
    if ((event.code === "Space" || event.key === "ArrowUp" || event.key.toLowerCase() === "w") && player.grounded) player.vy = -260;
  }
  function keyup(event) { keys.delete(event.key); }
  window.addEventListener("keydown", keydown);
  window.addEventListener("keyup", keyup);
  frame = requestAnimationFrame(step);
  gameCleanup = () => { cancelAnimationFrame(frame); window.removeEventListener("keydown", keydown); window.removeEventListener("keyup", keyup); };
  panel.append(canvas);
}

function runTap(panel) {
  setPanel(panel, "Ready, set, tap!", "Tap the button as many times as you can in 10 seconds.");
  const button = makeButton("Start tapping", start);
  const status = addStatus(panel);
  panel.append(button);
  let timer;
  let count = 0;
  function start() {
    count = 0;
    button.textContent = "TAP!";
    status.textContent = "0 taps";
    button.onclick = () => { count += 1; status.textContent = `${count} taps`; };
    timer = setTimeout(() => {
      button.disabled = true;
      button.textContent = "Time’s up!";
      status.textContent = `You got ${count} taps. Nice work!`;
    }, 10000);
  }
  gameCleanup = () => clearTimeout(timer);
}

function runGuess(panel) {
  setPanel(panel, "Find the number", "I’m thinking of a number between 1 and 100. You have 7 tries.");
  const form = document.createElement("form");
  form.className = "guess-form";
  const input = document.createElement("input");
  input.type = "number"; input.min = "1"; input.max = "100"; input.placeholder = "1–100"; input.required = true;
  input.setAttribute("aria-label", "Your guess");
  const submit = document.createElement("button"); submit.className = "game-button"; submit.textContent = "Guess";
  form.append(input, submit);
  const status = addStatus(panel);
  panel.append(form);
  let target = Math.floor(Math.random() * 100) + 1;
  let tries = 0;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const guess = Number(input.value);
    if (!Number.isInteger(guess) || guess < 1 || guess > 100) return;
    tries += 1;
    if (guess === target) {
      status.textContent = `You got it in ${tries} ${tries === 1 ? "try" : "tries"}!`;
      submit.disabled = true;
    } else if (tries >= 7) {
      status.textContent = `Out of tries! The number was ${target}.`;
      submit.disabled = true;
    } else {
      status.textContent = `${guess < target ? "A little higher" : "A little lower"} · ${7 - tries} tries left`;
    }
    input.value = "";
    input.focus();
  });
  input.focus();
}

function runMemory(panel) {
  setPanel(panel, "Find the pairs", "Match all 8 pairs in as few moves as you can.");
  const icons = ["🍋", "🐸", "🌈", "🍄", "🐙", "🌼", "🍇", "🐝"];
  const deck = [...icons, ...icons].sort(() => Math.random() - .5);
  const grid = document.createElement("div"); grid.className = "memory-grid";
  const status = addStatus(panel); status.textContent = "0 moves";
  let first = null; let locked = false; let matches = 0; let moves = 0; let timeout;
  deck.forEach((icon, index) => {
    const cell = document.createElement("button");
    cell.className = "memory-cell"; cell.textContent = "?"; cell.setAttribute("aria-label", "Hidden card");
    cell.addEventListener("click", () => {
      if (locked || cell.classList.contains("revealed")) return;
      cell.textContent = icon; cell.classList.add("revealed"); cell.setAttribute("aria-label", icon);
      if (!first) { first = { cell, icon }; return; }
      moves += 1; status.textContent = `${moves} ${moves === 1 ? "move" : "moves"}`;
      if (first.icon === icon) {
        matches += 1; first = null;
        if (matches === icons.length) status.textContent = `All matched in ${moves} moves!`;
      } else {
        const prior = first.cell; first = null; locked = true;
        timeout = setTimeout(() => {
          prior.textContent = "?"; cell.textContent = "?";
          prior.classList.remove("revealed"); cell.classList.remove("revealed");
          prior.setAttribute("aria-label", "Hidden card"); cell.setAttribute("aria-label", "Hidden card");
          locked = false;
        }, 700);
      }
    });
    grid.append(cell);
  });
  panel.append(grid);
  gameCleanup = () => clearTimeout(timeout);
}

function runRps(panel) {
  setPanel(panel, "Make your move", "First to 3 wins. Choose rock, paper, or scissors.");
  const scores = { you: 0, cpu: 0 }; const status = addStatus(panel); status.textContent = "You 0 · CPU 0";
  const outcomes = document.createElement("p"); outcomes.className = "game-status";
  const row = document.createElement("div"); row.className = "button-row";
  [["✊", "Rock"], ["✋", "Paper"], ["✌️", "Scissors"]].forEach(([emoji, choice]) => {
    const button = document.createElement("button"); button.className = "rps-choice"; button.innerHTML = `${emoji}<span>${choice}</span>`;
    button.addEventListener("click", () => {
      const cpu = ["Rock", "Paper", "Scissors"][Math.floor(Math.random() * 3)];
      const wins = { Rock: "Scissors", Paper: "Rock", Scissors: "Paper" };
      if (choice !== cpu) {
        if (wins[choice] === cpu) scores.you += 1;
        else if (wins[cpu] !== choice) return;
        else scores.cpu += 1;
      }
      outcomes.textContent = choice === cpu ? `A tie — you both picked ${choice}.` : `${choice} vs ${cpu} — ${wins[choice] === cpu ? "you win this round!" : "CPU wins this round."}`;
      status.textContent = `You ${scores.you} · CPU ${scores.cpu}`;
      if (scores.you === 3 || scores.cpu === 3) {
        outcomes.textContent += scores.you === 3 ? " You won the match!" : " Better luck next time!";
        row.querySelectorAll("button").forEach((item) => { item.disabled = true; });
      }
    });
    row.append(button);
  });
  panel.append(row, outcomes);
}

function runTicTacToe(panel) {
  setPanel(panel, "Tic Tac Toe", "Two players, one device. X goes first.");
  const grid = document.createElement("div"); grid.className = "ttt-grid";
  const cells = Array(9).fill(""); let turn = "X"; let done = false;
  const status = addStatus(panel); status.textContent = "X’s turn";
  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  cells.forEach((_, index) => {
    const button = document.createElement("button"); button.className = "ttt-cell"; button.setAttribute("aria-label", `Square ${index + 1}`);
    button.addEventListener("click", () => {
      if (done || cells[index]) return;
      cells[index] = turn; button.textContent = turn; button.setAttribute("aria-label", `${turn}, square ${index + 1}`);
      if (wins.some((line) => line.every((spot) => cells[spot] === turn))) { status.textContent = `${turn} wins!`; done = true; return; }
      if (cells.every(Boolean)) { status.textContent = "It’s a draw!"; done = true; return; }
      turn = turn === "X" ? "O" : "X"; status.textContent = `${turn}’s turn`;
    });
    grid.append(button);
  });
  panel.append(grid, makeButton("New round", () => runTicTacToe(panel), true));
}

const quizQuestions = [
  { question: "Which planet is known as the Red Planet?", answers: ["Mars", "Venus", "Jupiter"], correct: "Mars" },
  { question: "How many sides does a hexagon have?", answers: ["Five", "Six", "Eight"], correct: "Six" },
  { question: "What do bees make?", answers: ["Jam", "Honey", "Milk"], correct: "Honey" },
  { question: "Which ocean is the largest?", answers: ["Atlantic", "Indian", "Pacific"], correct: "Pacific" },
  { question: "What is the fastest land animal?", answers: ["Cheetah", "Horse", "Lion"], correct: "Cheetah" },
  { question: "How many colors are in a rainbow?", answers: ["Five", "Seven", "Nine"], correct: "Seven" }
];

function runQuiz(panel) {
  let questionIndex = 0; let score = 0;
  setPanel(panel, "Tiny Trivia", "Answer 5 quick questions and see your score.");
  const question = document.createElement("p"); question.className = "game-instructions";
  const options = document.createElement("div"); options.className = "quiz-options";
  const status = addStatus(panel); panel.append(question, options);
  function showQuestion() {
    if (questionIndex >= 5) {
      question.textContent = `You got ${score} out of 5 right!`;
      options.replaceChildren(makeButton("Play again", () => runQuiz(panel)));
      status.textContent = score >= 4 ? "Trivia superstar! ✨" : "Nice brain stretch!";
      return;
    }
    const item = quizQuestions[Math.floor(Math.random() * quizQuestions.length)];
    question.textContent = `${questionIndex + 1} / 5 · ${item.question}`;
    options.replaceChildren();
    item.answers.forEach((answer) => {
      options.append(makeButton(answer, () => {
        options.querySelectorAll("button").forEach((button) => { button.disabled = true; });
        if (answer === item.correct) { score += 1; status.textContent = "That’s right!"; }
        else status.textContent = `Not quite — it was ${item.correct}.`;
        questionIndex += 1;
        const next = makeButton(questionIndex === 5 ? "See score" : "Next question", showQuestion);
        next.classList.add("secondary"); options.append(next);
      }, true));
    });
  }
  showQuestion();
}

function runSnake(panel) {
  setPanel(panel, "Neon Snake", "Use arrow keys or WASD. Eat dots, don’t hit the walls!");
  const canvas = document.createElement("canvas"); canvas.className = "game-canvas"; canvas.width = 320; canvas.height = 320;
  const status = addStatus(panel); status.className += " score-line"; status.textContent = "Score: 0";
  const hint = document.createElement("p"); hint.className = "keyboard-hint"; hint.textContent = "Press an arrow key to start · Space to restart";
  panel.append(canvas, hint);
  const ctx = canvas.getContext("2d"); const size = 16; const cells = 20;
  let snake, direction, nextDirection, food, score, running, timer;
  function reset() {
    snake = [{ x: 9, y: 10 }, { x: 8, y: 10 }, { x: 7, y: 10 }];
    direction = { x: 1, y: 0 }; nextDirection = direction; score = 0; running = false;
    placeFood(); status.textContent = "Score: 0"; draw();
  }
  function placeFood() {
    do { food = { x: Math.floor(Math.random() * cells), y: Math.floor(Math.random() * cells) }; }
    while (snake.some((segment) => segment.x === food.x && segment.y === food.y));
  }
  function draw() {
    ctx.fillStyle = "#10101a"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ff84ad"; ctx.beginPath(); ctx.arc(food.x * size + 8, food.y * size + 8, 6, 0, Math.PI * 2); ctx.fill();
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? "#b6a4ff" : "#7869ad";
      ctx.beginPath(); ctx.roundRect(segment.x * size + 1, segment.y * size + 1, size - 2, size - 2, 5); ctx.fill();
    });
  }
  function tick() {
    if (!running) return;
    direction = nextDirection;
    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
    if (head.x < 0 || head.x >= cells || head.y < 0 || head.y >= cells || snake.some((segment) => segment.x === head.x && segment.y === head.y)) {
      running = false; status.textContent = `Game over · Score: ${score}`; return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) { score += 1; status.textContent = `Score: ${score}`; placeFood(); }
    else snake.pop();
    draw();
  }
  function keydown(event) {
    const map = { ArrowUp: [0,-1], w: [0,-1], ArrowDown: [0,1], s: [0,1], ArrowLeft: [-1,0], a: [-1,0], ArrowRight: [1,0], d: [1,0] };
    if (event.code === "Space") { event.preventDefault(); reset(); return; }
    const move = map[event.key];
    if (!move) return;
    event.preventDefault();
    if (move[0] !== -direction.x && move[1] !== -direction.y) nextDirection = { x: move[0], y: move[1] };
    if (!running) { running = true; timer = setInterval(tick, 115); }
  }
  window.addEventListener("keydown", keydown);
  reset();
  gameCleanup = () => { clearInterval(timer); window.removeEventListener("keydown", keydown); };
}

function runMerge(panel) {
  setPanel(panel, "2048 Chill", "Use arrow keys or WASD to slide. Combine matching tiles to reach 2048.");
  const board = document.createElement("div");
  board.style.cssText = "width:min(300px,100%);display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:12px auto;padding:8px;border-radius:10px;background:#282638";
  const status = addStatus(panel); status.className += " score-line";
  let cells = Array(16).fill(0); let score = 0; let ended = false;
  function addTile() {
    const empty = cells.map((value, index) => value === 0 ? index : -1).filter((index) => index >= 0);
    if (empty.length) cells[empty[Math.floor(Math.random() * empty.length)]] = Math.random() < .9 ? 2 : 4;
  }
  function render() {
    board.replaceChildren();
    cells.forEach((value) => {
      const tile = document.createElement("div");
      tile.style.cssText = `aspect-ratio:1;display:grid;place-items:center;border-radius:6px;background:${value ? tileColor(value) : "#1d1c2a"};color:${value > 4 ? "#fff" : "#262331"};font:700 ${value > 128 ? 17 : 21}px "Space Grotesk",sans-serif`;
      tile.textContent = value || "";
      board.append(tile);
    });
    status.textContent = `Score: ${score}${cells.includes(2048) ? " · You reached 2048!" : ""}`;
  }
  function tileColor(value) {
    return ({2:"#d6d1ed",4:"#bcb0ed",8:"#a38deb",16:"#8a76db",32:"#ff97b2",64:"#f7789c",128:"#ffd96e",256:"#ffca50",512:"#84dfbc",1024:"#50c99d",2048:"#79e1be"})[value] || "#544c6f";
  }
  function slide(direction) {
    if (ended) return;
    const before = cells.join(",");
    for (let line = 0; line < 4; line++) {
      let indexes = Array.from({ length: 4 }, (_, n) => direction === "left" ? line * 4 + n : direction === "right" ? line * 4 + (3 - n) : direction === "up" ? n * 4 + line : (3 - n) * 4 + line);
      let values = indexes.map((index) => cells[index]).filter(Boolean);
      for (let n = 0; n < values.length - 1; n++) if (values[n] === values[n + 1]) {
        values[n] *= 2; score += values[n]; values.splice(n + 1, 1);
      }
      values = [...values, ...Array(4 - values.length).fill(0)];
      indexes.forEach((index, n) => { cells[index] = values[n]; });
    }
    if (before !== cells.join(",")) addTile();
    render();
    if (!cells.includes(0) && !hasAdjacentMatch()) {
      ended = true; status.textContent = `No moves left · Score: ${score}`;
    }
  }
  function hasAdjacentMatch() {
    for (let row = 0; row < 4; row++) {
      for (let column = 0; column < 4; column++) {
        const index = row * 4 + column;
        if (column < 3 && cells[index] === cells[index + 1]) return true;
        if (row < 3 && cells[index] === cells[index + 4]) return true;
      }
    }
    return false;
  }
  function keydown(event) {
    const map = { ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right", ArrowUp: "up", w: "up", ArrowDown: "down", s: "down" };
    if (!map[event.key]) return;
    event.preventDefault(); slide(map[event.key]);
  }
  const restart = makeButton("New game", () => runMerge(panel), true);
  panel.append(board, restart);
  window.addEventListener("keydown", keydown);
  addTile(); addTile(); render();
  gameCleanup = () => window.removeEventListener("keydown", keydown);
}

searchInput.addEventListener("input", renderCatalog);
document.querySelectorAll(".category-button").forEach((button) => button.addEventListener("click", () => {
  category = button.dataset.filter;
  favoritesOnly = false;
  document.querySelectorAll(".category-button").forEach((item) => item.classList.toggle("selected", item === button));
  renderCatalog();
}));
document.querySelectorAll(".sort-button").forEach((button) => button.addEventListener("click", () => {
  sortMode = button.dataset.sort;
  document.querySelectorAll(".sort-button").forEach((item) => item.classList.toggle("active", item === button));
  renderCatalog();
}));
document.querySelector("#type-filter").addEventListener("change", (event) => {
  category = event.target.value;
  document.querySelectorAll(".category-button").forEach((button) => button.classList.toggle("selected", button.dataset.filter === category));
  renderCatalog();
});
document.querySelector("#favorites-button").addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  category = "All";
  document.querySelectorAll(".category-button").forEach((button) => button.classList.toggle("selected", button.dataset.filter === "All"));
  renderCatalog();
  document.querySelector("#favorites-button").classList.toggle("favorites-active", favoritesOnly);
  document.querySelector("#favorites-button").title = favoritesOnly ? "Show all games" : "Show saved games";
});
document.querySelectorAll(".text-button[data-filter]").forEach((button) => button.addEventListener("click", () => {
  category = "All";
  sortMode = button.dataset.filter;
  document.querySelectorAll(".sort-button").forEach((item) => item.classList.toggle("active", item.dataset.sort === sortMode));
  renderCatalog();
  document.querySelector("#games").scrollIntoView({ behavior: "smooth" });
}));
document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = ""; category = "All"; favoritesOnly = false;
  document.querySelector("#favorites-button").classList.remove("favorites-active");
  renderCatalog();
});
document.querySelector("#save-game").addEventListener("click", () => { if (currentGame) toggleSaved(currentGame.title); });
document.querySelector("#close-game").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => { if (gameCleanup) gameCleanup(); gameCleanup = null; });
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault(); searchInput.focus();
  }
});

renderFeatured();
renderCatalog();
