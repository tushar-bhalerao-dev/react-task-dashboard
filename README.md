# FocusBoard — React Task Dashboard

A productivity dashboard built with **React 18 and Vite**. It manages tasks with priorities, status workflow, search, filters, live statistics and browser persistence.

## Features
- Add tasks with High / Medium / Low priority
- Status workflow: To do → In progress → Done
- Filter by status and search by title
- Live dashboard statistics: total, in progress, completed, high-priority open
- Overall completion percentage
- Delete tasks with an empty-state message when nothing matches
- Tasks persist in `localStorage` between visits
- Responsive layout for mobile and desktop

## Tech stack
- **React 18** with hooks (`useState`, `useEffect`, `useMemo`)
- **Vite** for development server and production build
- **CSS3** Grid and Flexbox for the responsive dashboard layout

## Project structure
```
react-task-dashboard/
├── index.html          # Application entry page
├── package.json        # Scripts and dependencies
├── vite.config.js      # Vite + React plugin configuration
└── src/
    ├── main.jsx        # React root rendering
    ├── App.jsx         # Dashboard logic and UI
    └── styles.css      # Responsive dashboard styling
```

## Run locally
```bash
git clone https://github.com/tushar-bhalerao-dev/react-task-dashboard.git
cd react-task-dashboard
npm install
npm run dev
```
Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production
```bash
npm run build
npm run preview
```

## What this demonstrates
- Component state management with React hooks
- Derived data with `useMemo` for statistics and filtering
- Side effects with `useEffect` for local-storage persistence
- Accessible form controls with labels and keyboard-friendly buttons

## Author
**Tushar Nitin Bhalerao** — Frontend Developer (HTML5, CSS3, JavaScript, React) with manual QA experience, based in Pune, India.
