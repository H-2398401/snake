import { GRID_SIZE } from "./constants.js";

export class Food {
  constructor() { this.position = { x: 0, y: 0 }; }

  spawn(snake) {
    const occupied = new Set(snake.segments.map(s => `${s.x},${s.y}`));
    const free = [];
    for (let x = 0; x < GRID_SIZE; x++) {
      for (let y = 0; y < GRID_SIZE; y++) {
        if (!occupied.has(`${x},${y}`)) free.push({ x, y });
      }
    }
    if (free.length === 0) { this.position = { x: -1, y: -1 }; return; }
    this.position = free[Math.floor(Math.random() * free.length)];
  }
}
