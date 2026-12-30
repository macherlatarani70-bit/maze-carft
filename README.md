# MazeCraft – Procedural Maze Generator and Intelligent Solver

MazeCraft is a full-stack web application that generates random mazes and solves them using Breadth-First Search (BFS), Depth-First Search (DFS), and A* Search.

## Technology
- Frontend: HTML5, CSS3, JavaScript, Canvas API
- Backend: Node.js and Express
- Persistence: JSON-based run history (`data/history.json`)

## Features
- Procedural maze generation using randomized depth-first search
- Adjustable maze dimensions (9–51 cells; odd dimensions recommended)
- BFS, DFS and A* pathfinding algorithms
- Visual display of explored cells and the final path
- Run history stored on the server
- Responsive dashboard for desktop and mobile

## Run in VS Code or Google Antigravity
1. Install Node.js 18 or newer.
2. Extract the ZIP and open the `MazeCraft-FullStack` folder.
3. Open the integrated terminal.
4. Run:

```bash
npm install
npm start
```

5. Visit http://localhost:3000

For development with automatic restart, use `npm run dev`.

## API endpoints
- `GET /api/health` – server status
- `POST /api/maze/generate` – generate a maze; body: `{ "rows": 21, "cols": 31 }`
- `POST /api/maze/solve` – solve a maze; body: `{ "maze": {...}, "algorithm": "bfs" }`
- `GET /api/history` – retrieve recent runs
- `POST /api/history` – save a run
- `DELETE /api/history` – clear run history

## Project structure
```text
MazeCraft-FullStack/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── src/
│   ├── maze.js
│   └── server.js
├── data/                 # created automatically at runtime
├── package.json
└── README.md
```
