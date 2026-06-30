# To-Do App + Notes App (React)

UNLOX Minor Project 04 submission — a single-page React app combining a To-Do list
and a Notes app, switchable via tabs.

## Features

### To-Do App
- Add new tasks
- Mark tasks as completed (checkbox, strike-through styling)
- Delete tasks
- Filter by All / Active / Completed
- "Clear completed" action and a live remaining-task count
- Tasks persist in `localStorage`

### Notes App
- Create new notes (title + body)
- Edit notes inline
- Delete notes
- Responsive card grid layout
- Notes persist in `localStorage`

## Tech Stack
- React.js (functional components, hooks)
- Modern JavaScript (ES6+): arrow functions, destructuring, array methods
  (`map`, `filter`, spread), ES6 modules
- CSS3 (responsive grid/flexbox, no framework)
- Vite as the build tool

## Project Structure
```
src/
  App.jsx                  # Tab shell switching between Todo/Notes
  index.css                # Global styles
  main.jsx                 # React entry point
  hooks/
    useLocalStorage.js      # Reusable hook syncing state with localStorage
  components/
    Todo/
      TodoApp.jsx           # Todo state + logic (add/toggle/delete/filter)
      TaskItem.jsx          # Single task row
    Notes/
      NotesApp.jsx          # Notes state + logic (add/edit/delete)
      NoteCard.jsx          # Single note card with inline edit mode
```

## Running locally
```bash
npm install
npm run dev
```
Then open the printed local URL in your browser.

## Build for production
```bash
npm run build
npm run preview
```

## Notes
- State is managed entirely with React hooks (`useState`) plus a small custom
  `useLocalStorage` hook so data survives page reloads — no backend required.
- Components are kept small and reusable per the project's learning objectives.
