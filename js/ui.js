import { ERAS } from "./data.js";
import { playBeep } from "./audio.js";

const exploredEras = new Set();
const modal = document.getElementById("era-modal");
const modalClose = document.getElementById("modal-close");

export function renderEnergyBar() {
  const bar = document.getElementById("energy-bar");
  const text = document.getElementById("progress-text");
  bar.innerHTML = "";
  for (let i = 0; i < ERAS.length; i++) {
    const pip = document.createElement("div");
    pip.className = "energy-pip" + (i < exploredEras.size ? " filled" : "");
    bar.appendChild(pip);
  }
  text.textContent = `${exploredEras.size}/${ERAS.length}`;
}

export function renderEraGrid() {
  const grid = document.getElementById("era-grid");
  grid.innerHTML = "";
  ERAS.forEach((era) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "era-card" + (exploredEras.has(era.id) ? " explored" : "");
    card.innerHTML = `
      <div class="era-icon">${era.code}</div>
      <h3>${era.title}</h3>
      <p class="era-years">${era.years}</p>
      <p class="era-desc">${era.shortDesc}</p>
    `;
    card.addEventListener("mouseenter", () => playBeep(440, 0.04));
    card.addEventListener("click", () => openEraModal(era));
    grid.appendChild(card);
  });
}

function openEraModal(era) {
  playBeep(660, 0.1);
  exploredEras.add(era.id);
  renderEnergyBar();
  renderEraGrid();

  document.getElementById("modal-badge").textContent = `ARCHIVE // ${era.code}`;
  document.getElementById("modal-title").textContent = era.title;
  document.getElementById("modal-years").textContent = era.years;
  document.getElementById("modal-summary").textContent = era.summary;
  document.getElementById("modal-protagonist").textContent = era.protagonist;
  document.getElementById("modal-system").textContent = era.system;

  const list = document.getElementById("modal-highlights");
  list.innerHTML = "";
  era.highlights.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });

  const games = document.getElementById("modal-games");
  games.innerHTML = "";
  const eraGames = era.games || [];
  const archiveSection = document.querySelector(".game-summary-section");
  const existingIntro = archiveSection.querySelector(".game-archive-intro");
  if (existingIntro) existingIntro.remove();
  if (eraGames.length) {
    const intro = document.createElement("p");
    intro.className = "game-archive-intro";
    intro.textContent = `${era.title} archive: ${eraGames.length} ${eraGames.length === 1 ? "featured game" : "featured games"}, from ${eraGames[0].year}${eraGames.length > 1 ? ` through ${eraGames[eraGames.length - 1].year}` : ""}.`;
    archiveSection.insertBefore(intro, games);
  }
  eraGames.forEach((game) => {
    const article = document.createElement("article");
    article.className = "game-summary";

    const heading = document.createElement("h4");
    heading.textContent = `${game.title} (${game.year})`;

    const summary = document.createElement("p");
    summary.textContent = game.summary;

    article.append(heading, summary);
    games.appendChild(article);
  });

  const existingRoster = document.querySelector(".roster-section");
  if (existingRoster) existingRoster.remove();

  const roster = era.robotMasters || era.mavericks;
  if (roster) {
    const section = document.createElement("div");
    section.className = "modal-details roster-section";

    const heading = document.createElement("h3");
    heading.textContent = era.robotMasters ? "NOTABLE ROBOT MASTERS" : "NOTABLE MAVERICKS";

    const chips = document.createElement("div");
    chips.className = "roster-list";
    roster.forEach((name) => {
      const chip = document.createElement("span");
      chip.className = "roster-chip";
      chip.textContent = name;
      chips.appendChild(chip);
    });

    section.append(heading, chips);
    document.querySelector(".modal-details.game-summary-section").before(section);
  }

  modal.classList.remove("hidden");
}

function closeEraModal() {
  playBeep(300, 0.06);
  modal.classList.add("hidden");
}

export function initModalListeners() {
  modalClose.addEventListener("click", closeEraModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeEraModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) closeEraModal();
  });
}