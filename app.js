const games = [
  { id: "snake", title: "Neon Snake", category: "Arcade", emoji: "🐍", color: "#292044", players: "1 player", rating: "4.9", popular: 99, fresh: 1, description: "One more bite. One more turn." },
  { id: "memory", title: "Memory Garden", category: "Puzzle", emoji: "🌷", color: "#38243c", players: "1 player", rating: "4.8", popular: 96, fresh: 3, description: "Find the matching pairs." },
  { id: "tap", title: "Cosmic Clicker", category: "Casual", emoji: "🪐", color: "#202d45", players: "1 player", rating: "4.7", popular: 93, fresh: 2, description: "How fast can you tap?" },
  { id: "merge", title: "2048 Chill", category: "Brain", emoji: "🔢", color: "#39322c", players: "1 player", rating: "4.8", popular: 92, fresh: 4, description: "Slide, merge, and reach 2048." },
  { id: "tictactoe", title: "Tic Tac Toe", category: "Brain", emoji: "⭕", color: "#243444", players: "2 players", rating: "4.6", popular: 89, fresh: 10, description: "A tiny game of big strategy." },
  { id: "rps", title: "Rock Paper Scissors", category: "Casual", emoji: "✊", color: "#3d2936", players: "1 player", rating: "4.6", popular: 87, fresh: 8, description: "Settle it the classic way." },
  { id: "guess", title: "Number Ninja", category: "Puzzle", emoji: "🎯", color: "#293948", players: "1 player", rating: "4.5", popular: 83, fresh: 7, description: "Can you find the secret number?" },
  { id: "quiz", title: "Brain Spark", category: "Brain", emoji: "💡", color: "#3b3426", players: "1 player", rating: "4.7", popular: 82, fresh: 5, description: "A few fun questions for your brain." },
  { id: "tap", title: "Button Mash", category: "Arcade", emoji: "🕹️", color: "#38253e", players: "1 player", rating: "4.4", popular: 79, fresh: 11, description: "Mash the button before time runs out." },
  { id: "memory", title: "Emoji Match", category: "Casual", emoji: "🍓", color: "#3e2633", players: "1 player", rating: "4.5", popular: 78, fresh: 9, description: "Flip cards and make a match." },
  { id: "rps", title: "Best of Five", category: "Arcade", emoji: "🧤", color: "#322941", players: "1 player", rating: "4.3", popular: 76, fresh: 12, description: "Five rounds. One winner." },
  { id: "guess", title: "Lucky Number", category: "Casual", emoji: "🍀", color: "#253b36", players: "1 player", rating: "4.4", popular: 74, fresh: 6, description: "Take a guess and see what happens." },
  { id: "merge", title: "Number Blocks", category: "Puzzle", emoji: "🟪", color: "#2c2d49", players: "1 player", rating: "4.4", popular: 73, fresh: 14, description: "Join the tiles. Beat your best." },
  { id: "quiz", title: "Quick Quiz", category: "Brain", emoji: "🧠", color: "#3b3038", players: "1 player", rating: "4.5", popular: 71, fresh: 13, description: "How many can you get right?" },
  { id: "tictactoe", title: "Pocket XO", category: "Puzzle", emoji: "✖️", color: "#253849", players: "2 players", rating: "4.2", popular: 69, fresh: 16, description: "Challenge a friend on one board." },
  { id: "snake", title: "Garden Snake", category: "Casual", emoji: "🍎", color: "#263d32", players: "1 player", rating: "4.4", popular: 67, fresh: 15, description: "Collect fruit. Avoid your tail." },
  { id: "tap", title: "Reflex Rocket", category: "Brain", emoji: "🚀", color: "#263848", players: "1 player", rating: "4.3", popular: 65, fresh: 18, description: "Tap the target as it appears." },
  { id: "memory", title: "Cosmic Pairs", category: "Puzzle", emoji: "🌙", color: "#2f2c4b", players: "1 player", rating: "4.2", popular: 63, fresh: 17, description: "A little memory trip through space." },
  { id: "rps", title: "Hand Showdown", category: "Casual", emoji: "✌️", color: "#432c37", players: "1 player", rating: "4.1", popular: 61, fresh: 20, description: "Rock, paper, scissors. Go!" },
  { id: "guess", title: "Secret Code", category: "Brain", emoji: "🔐", color: "#303044", players: "1 player", rating: "4.3", popular: 60, fresh: 19, description: "Crack the number with a few clues." },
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
  const featured = [games[0], games[1], games[2]];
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
  if (id === "tap") return runTap(panel);
  if (id === "guess") return runGuess(panel);
  if (id === "memory") return runMemory(panel);
  if (id === "rps") return runRps(panel);
  if (id === "tictactoe") return runTicTacToe(panel);
  if (id === "quiz") return runQuiz(panel);
  if (id === "snake") return runSnake(panel);
  if (id === "merge") return runMerge(panel);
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
