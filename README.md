# FocusFlow

A clean, distraction-free **Kanban & Pomodoro productivity workspace** built with React 19, TypeScript, and Vite.

## Features

- **4-Stage Drag-and-Drop Kanban Board**: Organize tasks across `Backlog`, `In Progress`, `Review`, and `Done`.
- **Integrated Pomodoro Timer**: Switch between Focus (25m), Short Break (5m), and Long Break (15m) with progress tracking and a Web Audio completion chime.
- **Task-Linked Focus Tracking**: Pin any card to the active timer to automatically log completed Pomodoro sessions.
- **Instant Search & Priority Filtering**: Filter tasks by title, description, tags, or priority level.
- **Local Persistence & JSON Backup**: Automatic `localStorage` saving plus one-click JSON export and schema-validated import.
- **Light & Dark Themes**: Accessible custom-property theming that persists across sessions.

## Tech Stack

- **React 19** + **TypeScript (strict mode)**
- **Vite 6** for fast HMR and production bundling
- **Vitest** for unit testing core timer and board utilities
- **Lucide React** for crisp vector icons
- **GitHub Actions CI** running typecheck, tests, and production builds

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Type-check and build production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript compiler checks |
| `npm test` | Run unit tests via Vitest |

## Project Structure

```text
src/
├── components/     # Header, PomodoroBar, KanbanBoard, TaskCard, TaskModal
├── hooks/          # useLocalStorage, usePomodoro, useTheme
├── styles/         # Theme variables and responsive layout styles
├── types/          # Shared TypeScript interfaces and constants
└── utils/          # Pure formatting, filtering, storage validation, and tests
```

## License

MIT — see [LICENSE](./LICENSE).
