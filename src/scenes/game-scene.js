import { GRID_SIZE, CELL_SIZE } from "../simulation/constants.js";

export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: "GameScene" });
  }

  preload() {
    this.load.image("food", "./public/sprites/food.png");
  }

  init(data) {
    this.gameState = data.gameState;
    this.tickTimer = 0;
  }

  create() {
    const total = GRID_SIZE * CELL_SIZE;
    const bg = this.add.graphics();
    bg.fillStyle(0x0f0f18, 1);
    bg.fillRect(0, 0, total, total);
    bg.lineStyle(1, 0x1a1a2e, 0.4);
    for (let i = 0; i <= GRID_SIZE; i++) {
      const pos = i * CELL_SIZE;
      bg.moveTo(pos, 0); bg.lineTo(pos, total);
      bg.moveTo(0, pos); bg.lineTo(total, pos);
    }
    bg.strokePath();

    this.foodSprite = this.add.sprite(0, 0, "food").setOrigin(0, 0).setVisible(false);
    this.graphics = this.add.graphics();
  }

  update(_time, delta) {
    if (this.gameState.status !== "playing") {
      this.foodSprite.setVisible(false);
      this.graphics.clear();
      return;
    }
    this.tickTimer += delta;
    if (this.tickTimer < this.gameState.tickInterval) return;
    this.tickTimer = 0;

    const snap = this.gameState.update();
    this._render(snap);
    this._updateHUD(snap);
  }

  _render(snap) {
    const g = this.graphics;
    g.clear();
    const segs = snap.snake;
    const P = 1; // uniform 1px padding for all segments

    for (let i = 0; i < segs.length; i++) {
      const s = segs[i];
      const sx = s.x * CELL_SIZE;
      const sy = s.y * CELL_SIZE;

      if (i === 0) {
        // --- Head: bright green with eyes ---
        const h = segs[0];
        const n = segs[1] || h;
        const dx = h.x - n.x;
        const dy = h.y - n.y;

        // head body
        g.fillStyle(0x4ade80, 1);
        g.fillRoundedRect(sx + P, sy + P, CELL_SIZE - P * 2, CELL_SIZE - P * 2, 6);
        // highlight
        g.fillStyle(0x86efac, 0.7);
        g.fillRoundedRect(sx + P + 2, sy + P + 2, CELL_SIZE - (P + 2) * 2, (CELL_SIZE - (P + 2) * 2) / 2, 4);

        // eyes (positioned based on direction)
        const cx = sx + CELL_SIZE / 2;
        const cy = sy + CELL_SIZE / 2;
        let perpX = 0, perpY = 0, fwdX = 0, fwdY = 0;
        if (dx === 1)      { perpY = -5; fwdX = 3; }
        else if (dx === -1) { perpY = -5; fwdX = -3; }
        else if (dy === 1)  { perpX = 5; fwdY = 3; }
        else if (dy === -1) { perpX = 5; fwdY = -3; }
        else                { perpY = -5; fwdX = 3; } // default right

        for (const side of [-1, 1]) {
          const ex = cx + perpX * side + fwdX;
          const ey = cy + perpY * side + fwdY;
          g.fillStyle(0xffffff, 1);
          g.fillCircle(ex, ey, 3.5);
          g.fillStyle(0x0a0a0f, 1);
          g.fillCircle(ex + fwdX * 0.5, ey + fwdY * 0.5, 1.8);
        }
      } else {
        // --- Body: gradient from green to dark ---
        const t = i / Math.max(segs.length - 1, 1);
        const r = Math.floor(34 + 40 * (1 - t));
        const gr = Math.floor(200 - 50 * t);
        const b = Math.floor(100 - 30 * t);
        g.fillStyle(Phaser.Display.Color.GetColor(r, gr, b), 1);
        g.fillRoundedRect(sx + P + 1, sy + P + 1, CELL_SIZE - (P + 1) * 2, CELL_SIZE - (P + 1) * 2, 5);
        // subtle highlight
        g.fillStyle(Phaser.Display.Color.GetColor(r + 40, Math.min(255, gr + 25), b + 20), 0.3);
        g.fillRoundedRect(sx + P + 2, sy + P + 2, (CELL_SIZE - (P + 2) * 2) / 2, (CELL_SIZE - (P + 2) * 2) / 2, 3);
      }
    }

    // food sprite (independent, no desync risk)
    if (snap.food.x >= 0) {
      this.foodSprite.setVisible(true).setPosition(snap.food.x * CELL_SIZE, snap.food.y * CELL_SIZE);
    } else {
      this.foodSprite.setVisible(false);
    }
  }

  _updateHUD(snap) {
    const scoreEl = document.getElementById("score-display");
    const bestEl = document.getElementById("best-display");
    if (scoreEl) scoreEl.textContent = String(snap.score);
    if (bestEl) bestEl.textContent = String(snap.bestScore);
    if (snap.status === "gameover" || snap.status === "win") this._showGameOver(snap);
  }

  _showGameOver(snap) {
    const ov = document.getElementById("overlay");
    const mp = document.getElementById("menu-panel");
    const gp = document.getElementById("gameover-panel");
    const fs = document.getElementById("final-score");
    const nb = document.getElementById("new-best-msg");
    if (ov) ov.classList.add("active");
    if (mp) mp.style.display = "none";
    if (gp) gp.style.display = "block";
    if (fs) fs.textContent = String(snap.score);
    if (nb) nb.style.display = snap.score >= snap.bestScore && snap.score > 0 ? "block" : "none";
  }
}
