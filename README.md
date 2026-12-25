# News Manager – React Practice Project

A small news-entry interface built with **React** and **Vite**. The app demonstrates component composition and React state management using Context API and the `useReducer` hook.

## Features
- Add a news item with title, publisher, date, and content.
- Share news state between components through React Context.
- Manage state transitions with a reducer.
- Render the news collection as reusable components.
- Bootstrap is included as a styling dependency.

## Tech Stack
- React
- JavaScript (ES Modules)
- Vite
- React Context
- `useReducer`
- Bootstrap

## State Flow
```mermaid
flowchart TD
 Form[NewsForm] -->|dispatch ADD| Context[News Context]
 Context --> Reducer[News Reducer]
 Reducer --> State[News State]
 State --> List[NewsList]
 List --> Item[NewsItem]
```

## Run Locally
```bash
git clone https://github.com/Abdalrahman7401/First_React_project.git
cd First_React_project
npm install
npm run dev
```
Open the local URL printed by Vite.

## Available Scripts
| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Current Limitations
- News items are stored in React state only and are lost when the page is refreshed.
- There is no backend or database integration.
- The reducer currently supports adding and deleting items; persistent storage and editing are not included in the documented scope.
- This is a learning exercise, not a production news platform.

## Possible Improvements
- Add form validation and accessible labels.
- Add edit functionality and confirmation before deleting.
- Persist data through local storage or a backend API.
- Improve responsive styling and add a project screenshot.
