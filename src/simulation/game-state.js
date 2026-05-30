import { Snake } from "./snake.js";
import { Food } from "./food.js";
import { TICK_INTERVAL, SPEEDUP_FACTOR } from "./constants.js";

export class GameState {
  constructor() {
    this.snake = new Snake();
    this.food = new Food();
    this.score = 0;
    this.bestScore = this._loadBest();
    this.tickInterval = TICK_INTERVAL;
    this.status = "idle";
  }

  start() {
    this.snake = new Snake();
    this.food = new Food();
    this.score = 0;
    this.tickInterval = TICK_INTERVAL;
    this.food.spawn(this.snake);
    this.status = "playing";
  }

  setDirection(dir) {
    if (this.status !== "playing") return;
    this.snake.setDirection(dir);
  }

  update() {
    if (this.status !== "playing") return this.snapshot();
    this.snake.update();
    if (this.snake.checkWallCollision() || this.snake.checkSelfCollision()) {
      this.status = "gameover";
      if (this.score > this.bestScore) { this.bestScore = this.score; this._saveBest(); }
      return this.snapshot();
    }
    const head = this.snake.head;
    if (head.x === this.food.position.x && head.y === this.food.position.y) {
      this.snake.grow();
      this.score++;
      this.tickInterval = Math.max(50, this.tickInterval * SPEEDUP_FACTOR);
      this.food.spawn(this.snake);
      if (this.food.position.x === -1) {
        this.status = "win";
        if (this.score > this.bestScore) { this.bestScore = this.score; this._saveBest(); }
      }
    }
    return this.snapshot();
  }

  snapshot() {
    return {
      snake: this.snake.segments.map(s => ({ x: s.x, y: s.y })),
      food: { x: this.food.position.x, y: this.food.position.y },
      score: this.score,
      bestScore: this.bestScore,
      tickInterval: this.tickInterval,
      status: this.status,
    };
  }

  _loadBest() {
    try { return parseInt(localStorage.getItem("snake-best") || "0", 10) || 0; }
    catch { return 0; }
  }

  _saveBest() {
    try { localStorage.setItem("snake-best", String(this.bestScore)); }
    catch { /* noop */ }
  }
}
