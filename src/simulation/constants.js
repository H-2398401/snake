// 网格尺寸与游戏常量
export const GRID_SIZE = 20;
export const CELL_SIZE = 30;
export const TICK_INTERVAL = 150;
export const SPEEDUP_FACTOR = 0.95;

export const Direction = {
  Up: "UP",
  Down: "DOWN",
  Left: "LEFT",
  Right: "RIGHT",
};

export const OPPOSITE = {
  [Direction.Up]: Direction.Down,
  [Direction.Down]: Direction.Up,
  [Direction.Left]: Direction.Right,
  [Direction.Right]: Direction.Left,
};
