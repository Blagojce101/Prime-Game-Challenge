# Prime - Casino Games Lobby

A simple casino games lobby built with **React** and **TypeScript**, users can browse, search, filter, and favorite casino games in a clean, responsive UI.

---

## Local Development

To run the project locally:

```bash
# Clone the repository
git clone https://github.com/Blagojce101/Prime-Game-Challenge

# Navigate into the project
cd Prime-Game-Challenge

# Install dependencies
npm install
# or
pnpm install
# or
yarn install

# Start development server
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open http://localhost:5173 in your browser.

---

## Live Demo

Open https://prime-game-challenge.vercel.app/ in your browser.


---

## Tech Stack

- **React 19**
- **TypeScript**
- **Material UI (MUI)** – UI components & layout
- **Notistack** – notifications/snackbars
- **Font Awesome & MUI Icons**
- **Context API** – state management
- **LocalStorage** – persist favorites & recently viewed games

---

## Features

### Game Display
- Responsive grid of game cards
- Each game shows:
  - Image
  - Name
  - Provider
  - Category
  - Favorite button
  - Play button
- Optimized for **mobile and desktop**

### Search & Filters
- Search games by name or provider
- Filter by category:
  - Slots
  - Table Games
  - Live Games
- Filter by provider
- Clear filters functionality
- Friendly empty state when no results match

### Favorites
- Add/remove games to favorites
- Favorites Page - where are shown only favorite games
- Favorites persist across refresh using **localStorage**

### Recently Viewed
- Games you interact with are tracked
- Displayed inside the game details page

### Game Details Page
- Clicking a game opens a new page where are shown game details
- Clean layout with:
  - Large game image
  - Provider & category
  - Favorite toggle
  - “Start Game” button

### Dark Mode
- Light / dark theme toggle

---

## State Management

- **GameContext**
  - Filters
  - Favorites
  - Recently viewed games
- **ThemeContext**
  - Light/Dark theme management

State is kept simple and readable using React Context and hooks.

---

## Mock Data

The app uses **mock game data** (15–20 games), each following this structure:

```ts
interface Game {
  id: string;
  name: string;
  provider: string;
  image: string;
  category: "slots" | "table" | "live";
}
```
## Project Structure

```
├── src/
│   ├── components/
│   │   ├── filters/
│   │   │   ├── CategoryFilter.tsx
│   │   │   ├── ExpandableFilters.tsx
│   │   │   ├── Filters.tsx
│   │   │   ├── ProviderFilters.tsx
│   │   │   └── SearchBar.tsx 
│   │   ├── games/
│   │   │   ├── GameCard.tsx
│   │   │   ├── GameDetails.tsx
│   │   │   ├── GamesGrid.tsx
│   │   │   └── RecentlyViewed.tsx
│   │   ├── layout/
│   │   │   └── Header.tsx
│   │   └── CasinoLobby.tsx
│   ├── contexts/
│   │   ├── GameContext/
│   │   │   └── GameContext.tsx
│   │   └── ThemeContext/
│   │       ├── themeConfig.ts
│   │       └── ThemeContext.tsx
│   ├── data/
│   │   └── db.json
│   ├── hooks/
│   │   ├── useDebounce.ts
│   │   └── useLocalStorage.ts
│   ├── types/
│   │   └── types.ts
│   ├── utils/
│   │   ├── gameFilters.ts
│   │   └── localStorage.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── README.md 
└── vite.config.ts
```
## License

MIT © Blagoja

## Author

Built with React, TypeScript, and Material-UI demonstrating modern frontend development practices.

## Contributing

Feel free to open issues or pull requests for bug fixes, enhancements, or new features.