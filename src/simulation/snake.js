import { Direction, GRID_SIZE, OPPOSITE } from "./constants.js";

export class Snake {
  constructor() {
    const center = Math.floor(GRID_SIZE / 2);
    this.segments = [
      { x: center, y: center },
      { x: center - 1, y: center },
      { x: center - 2, y: center },
    ];
    this.direction = Direction.Right;
    this._nextDirection = Direction.Right;
    this._growPending = false;
  }

  get head() { return this.segments[0]; }

  setDirection(dir) {
    if (OPPOSITE[dir] !== this.direction) this._nextDirection = dir;
  }

  grow() { this._growPending = true; }

  update() {
    this.direction = this._nextDirection;
    const head = this.head;
    const newHead = { x: head.x, y: head.y };
    switch (this.direction) {
      case Direction.Up:    newHead.y--; break;
      case Direction.Down:  newHead.y++; break;
      case Direction.Left:  newHead.x--; break;
      case Direction.Right: newHead.x++; break;
    }
    this.segments.unshift(newHead);
    if (!this._growPending) this.segments.pop();
    this._growPending = false;
  }

  checkSelfCollision() {
    const h = this.head;
    for (let i = 1; i < this.segments.length; i++) {
      if (this.segments[i].x === h.x && this.segments[i].y === h.y) return true;
    }
    return false;
  }

  checkWallCollision() {
    const h = this.head;
    return h.x < 0 || h.x >= GRID_SIZE || h.y < 0 || h.y >= GRID_SIZE;
  }

  occupies(x, y) {
    return this.segments.some(s => s.x === x && s.y === y);
  }
}
