import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  IconButton,
  Chip,
  Button,
  Divider,
  Tooltip,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useGameContext } from "../../contexts/GameContext/GameContext";
import { useSnackbar } from "notistack";
import {
  getCategoryColor,
  getCategoryDisplayName,
} from "../../utils/gameFilters";
import RecentlyViewed from "../games/RecentlyViewed";

const GameDetailsPage = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { games, favorites, toggleFavorite, addToRecentlyViewed } =
    useGameContext();

  const game = games.find((g) => String(g.id) === gameId);

  if (!game) {
    return (
      <Box
        p={4}
        textAlign="center"
        minHeight="90vh"
        display="flex"
        flexDirection="column"
        justifyContent="center">
        <Typography variant="h5" gutterBottom>
          Game not found
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate(-1)}
          sx={{ mt: 3, maxWidth: 200, mx: "auto" }}>
          Go back
        </Button>
      </Box>
    );
  }

  const isFavorite = favorites.includes(game.id);

  const handlePlay = () => {
    addToRecentlyViewed(game.id);
    enqueueSnackbar(`Starting ${game.name}!`, { variant: "info" });
  };

  const handleFavorite = () => {
    toggleFavorite(game.id);
    enqueueSnackbar(
      isFavorite
        ? `${game.name} removed from favorites`
        : `${game.name} added to favorites`,
      {
        variant: isFavorite ? "warning" : "success",
        anchorOrigin: { vertical: "top", horizontal: "left" },
      },
    );
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
      }}>
      <Box
        sx={{
          position: "relative",
          height: { xs: "50vh", sm: "60vh", md: "70vh" },
          overflow: "hidden",
          background: `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.7) 80%), url(${game.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}>
        <Chip
          label={getCategoryDisplayName(game.category)}
          color={getCategoryColor(game)}
          size="medium"
          sx={{
            position: "absolute",
            top: 24,
            left: 24,
            zIndex: 10,
            fontWeight: 700,
            fontSize: "0.9rem",
            px: 2,
            py: 2.5,
            boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
          }}
        />

        <Tooltip
          title={isFavorite ? "Remove from favorites" : "Add to favorites"}>
          <IconButton
            onClick={handleFavorite}
            size="large"
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              zIndex: 10,
              color: isFavorite ? "error.main" : "text.primary",
              "&:hover": { bgcolor: "action.hover" },
            }}>
            {isFavorite ? (
              <FavoriteIcon fontSize="large" />
            ) : (
              <FavoriteBorderIcon fontSize="large" />
            )}
          </IconButton>
        </Tooltip>

        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            p: { xs: 3, md: 6 },
            background: "linear-gradient(to top, rgba(0,0,0,0.9), transparent)",
            color: "white",
          }}>
          <Typography
            variant="h3"
            component="h1"
            fontWeight={800}
            sx={{
              mb: 1,
              textShadow: "0 3px 10px rgba(0,0,0,0.8)",
              fontSize: { xs: "1.5rem", sm: "2rem", md: "3.5rem" },
            }}>
            {game.name}
          </Typography>
          <Typography
            variant="h6"
            sx={{
              opacity: 0.9,
              fontWeight: 500,
              textShadow: "0 2px 6px rgba(0,0,0,0.7)",
              fontSize: { xs: "1rem", sm: "1.5rem", md: "3.5rem" },
            }}>
            by {game.provider}
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          my: 2,
          mx: "auto",
          px: { xs: 2, sm: 4, md: 6 },
        }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mb: 2,
            flexDirection: "column",
            gap: 2,
          }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={<PlayArrowIcon />}
            onClick={handlePlay}
            sx={{
              fontSize: "1.2rem",
              fontWeight: 700,
              borderRadius: 50,
              boxShadow: "0 8px 32px rgba(25,118,210,0.4)",
              minWidth: {
                xs: 250,
                sm: 350,
                md: 550,
                lg: 650,
              },
            }}>
            Start Game
          </Button>

          <Typography color="text.secondary">
            Enjoy one of our premium{" "}
            {getCategoryDisplayName(game.category).toLowerCase()} games by{" "}
            <strong>{game.provider}</strong>. Fully optimized for desktop and
            mobile play with stunning graphics and smooth performance.
          </Typography>
        </Box>

        <Divider sx={{ mb: 2, borderColor: "divider" }} />

        <Box sx={{ mt: 2 }}>
          <RecentlyViewed />
        </Box>
      </Box>
    </Box>
  );
};

export default GameDetailsPage;
