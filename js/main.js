import { toggleSfx, playBeep } from "./audio.js";
import { renderEnergyBar, renderEraGrid, initModalListeners } from "./ui.js";
import { initQuiz } from "./quiz.js";

let crtEnabled = true;

document.getElementById("toggle-crt").addEventListener("click", (e) => {
  crtEnabled = !crtEnabled;
  document.getElementById("crt-overlay").classList.toggle("off", !crtEnabled);
  e.target.textContent = `CRT: ${crtEnabled ? "ON" : "OFF"}`;
  playBeep(crtEnabled ? 580 : 320, 0.06);
});

document.getElementById("toggle-sfx").addEventListener("click", (e) => {
  const enabled = toggleSfx();
  e.target.textContent = `SFX: ${enabled ? "ON" : "OFF"}`;
});

renderEnergyBar();
renderEraGrid();
initModalListeners();
initQuiz();