import { Box, Typography, Grid, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useGameContext } from "../../contexts/GameContext/GameContext";
import GameCard from "../games/GameCard";

const FavoritesPage = () => {
  const { games, favorites, isLoading } = useGameContext();
  const navigate = useNavigate();

  const favoriteGames = games.filter((game) => favorites.includes(game.id));

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
        <Typography variant="h6" color="text.secondary">
          Loading favorites...
        </Typography>
      </Box>
    );
  }

  if (favoriteGames.length === 0) {
    return (
      <Box
        sx={{
          minHeight: { xs: "80vh", md: "90vh" },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          px: 3,
        }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          There are no favorite games yet !
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 2, maxWidth: 500 }}>
          Start exploring the lobby and add your favorite games by clicking the
          heart icon.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={() => navigate("/")}>
          Go to Lobby
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ py: 4, px: { xs: 2, sm: 3, md: 4 } }}>
      <Typography variant="h5" component="h1" fontWeight={700}>
        Favorite Games
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        {favoriteGames.length} {favoriteGames.length === 1 ? "game" : "games"}
      </Typography>

      <Grid container spacing={3}>
        {favoriteGames.map((game) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={game.id}>
            <GameCard game={game} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default FavoritesPage;
