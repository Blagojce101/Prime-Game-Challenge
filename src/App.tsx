import { SnackbarProvider } from "notistack";
import CasinoLobby from "./components/pages/CasinoLobby";
import { GameProvider } from "./contexts/GameContext/GameContext";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import GameDetailsPage from "./components/pages/GameDetailsPage";
import Header from "./components/layout/Header";
import FavoritesPage from "./components/pages/FavoritesPage";

const App = () => {
  return (
    <GameProvider>
      <SnackbarProvider
        maxSnack={3}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        autoHideDuration={2500}>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<CasinoLobby />} />
            <Route path="/:gameId" element={<GameDetailsPage />} />
            <Route path="favorites" element={<FavoritesPage />} />
            <Route path="*" element={<div>404 - Game not found</div>} />
          </Routes>
        </BrowserRouter>
      </SnackbarProvider>
    </GameProvider>
  );
};

export default App;
