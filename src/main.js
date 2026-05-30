import { GameScene } from "./scenes/game-scene.js";
import { GameState } from "./simulation/game-state.js";
import { Direction } from "./simulation/constants.js";
import { GRID_SIZE, CELL_SIZE } from "./simulation/constants.js";

const gameState = new GameState();

const config = {
  type: Phaser.CANVAS,
  canvas: document.getElementById("game-canvas"),
  width: GRID_SIZE * CELL_SIZE,
  height: GRID_SIZE * CELL_SIZE,
  backgroundColor: "#0f0f18",
  scene: [GameScene],
  banner: false,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
};

const game = new Phaser.Game(config);

// ── Keyboard ──────────────────────────────────────────
const keyMap = {
  ArrowUp: Direction.Up, ArrowDown: Direction.Down,
  ArrowLeft: Direction.Left, ArrowRight: Direction.Right,
  w: Direction.Up, s: Direction.Down, a: Direction.Left, d: Direction.Right,
  W: Direction.Up, S: Direction.Down, A: Direction.Left, D: Direction.Right,
};

window.addEventListener("keydown", (e) => {
  const dir = keyMap[e.key];
  if (dir) { e.preventDefault(); gameState.setDirection(dir); }
});

// ── Touch D-pad ───────────────────────────────────────
const dirMap = {
  up: Direction.Up, down: Direction.Down,
  left: Direction.Left, right: Direction.Right,
};

document.querySelectorAll(".dpad-btn").forEach((btn) => {
  const dir = dirMap[btn.dataset.dir];
  if (!dir) return;

  btn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    gameState.setDirection(dir);
    btn.classList.add("pressed");
  });

  btn.addEventListener("pointerup", (e) => {
    e.preventDefault();
    btn.classList.remove("pressed");
  });

  btn.addEventListener("pointerleave", (e) => {
    btn.classList.remove("pressed");
  });

  btn.addEventListener("pointercancel", (e) => {
    btn.classList.remove("pressed");
  });
});

// Prevent double-tap zoom on D-pad
document.getElementById("dpad")?.addEventListener("touchstart", (e) => {
  e.preventDefault();
}, { passive: false });

// ── Buttons ───────────────────────────────────────────
function startGame() {
  gameState.start();
  const ov = document.getElementById("overlay");
  const mp = document.getElementById("menu-panel");
  const gp = document.getElementById("gameover-panel");
  if (ov) ov.classList.remove("active");
  if (mp) mp.style.display = "none";
  if (gp) gp.style.display = "none";
  game.scene.getScene("GameScene").scene.restart({ gameState });
}

document.getElementById("btn-start")?.addEventListener("click", startGame);
document.getElementById("btn-restart")?.addEventListener("click", startGame);

const bestEl = document.getElementById("best-display");
if (bestEl) bestEl.textContent = String(gameState.bestScore);

game.scene.start("GameScene", { gameState });
