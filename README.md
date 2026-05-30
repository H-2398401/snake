# 🐍 贪吃蛇 (Snake Game)

经典贪吃蛇街机游戏，纯前端实现，零构建依赖，桌面端和手机端均可畅玩。

## 🎮 在线试玩

```
http://localhost:8080/
```

## ✨ 特性

- **桌面端**：方向键 / WASD 控制
- **手机端**：触屏十字方向键，自适应屏幕
- **渐进加速**：每吃一个食物速度递增
- **最高分记录**：自动保存在浏览器本地
- **精灵图资产**：蛇头带眼睛方向旋转，食物含茎叶细节
- **暗色主题**：护眼的深色 UI + 毛玻璃面板

## 🏗️ 架构

```
src/
├── main.js              ← 入口：Phaser 初始化 + 输入映射
├── simulation/          ← 🧠 纯逻辑层（零渲染依赖）
│   ├── constants.js     ← 网格、速度、方向常量
│   ├── snake.js         ← 蛇的移动、碰撞、增长
│   ├── food.js          ← 食物随机生成
│   └── game-state.js    ← 状态机 + 快照
└── scenes/
    └── game-scene.js    ← 🎨 Phaser 渲染 + 精灵图
```

**设计原则**：模拟层与渲染层严格分离 —— `simulation/` 不知道 Phaser 的存在，只输出纯数据快照。

## 🚀 启动

### 方式一：Python HTTP（推荐，零依赖）

```bash
python -m http.server 8080 --directory snake-game
```

浏览器打开 `http://localhost:8080/`

### 方式二：npm + Vite（需要 Node.js）

```bash
cd snake-game
npm install
npm run dev
```

## 🧪 测试

```bash
python tests/playtest.py
```

覆盖 HTTP 端点、HTML 结构、CSS 主题、模拟逻辑、状态机的 56 项自动化检查。

## 📁 项目结构

```
snake-game/
├── index.html           ← 游戏页面 + CSS + D-pad
├── package.json         ← 依赖声明（Vite 构建用）
├── .gitignore
├── public/sprites/      ← 精灵图资源
│   ├── snake-head.png
│   ├── snake-body.png
│   ├── snake-tail.png
│   └── food.png
├── scripts/
│   └── gen_sprites.py   ← 精灵图生成脚本
├── tests/
│   └── playtest.py      ← 自动化测试套件
└── src/                 ← 游戏源码
```

## 🛠️ 技术栈

- [Phaser 3.80](https://phaser.io/) — 2D 游戏引擎（CDN 加载）
- 原生 ES Modules — 无需打包
- Python + Pillow — 精灵图生成
- Python HTTP Server — 静态托管

## 📄 License

MIT
