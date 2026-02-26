import { Box, Container } from "@mui/material";
import GamesGrid from "../games/GamesGrid";
import RecentlyViewed from "../games/RecentlyViewed";
import Filters from "../filters/Filters";

const CasinoLobby = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "background.default",
      }}>
      <Container
        maxWidth="xl"
        sx={{
          py: { xs: 2, sm: 3, md: 4 },
          px: { xs: 2, sm: 3 },
        }}>
        {/* <-------- FILTERS --------> */}
        <Box sx={{ mb: 2 }}>
          <Filters />
        </Box>

        {/* <-------- RECENTLY VIEWED --------> */}
        <Box sx={{ mb: 1.5 }}>
          <RecentlyViewed />
        </Box>

        {/* <-------- GAMES GRID --------> */}
        <GamesGrid />
      </Container>
    </Box>
  );
};

export default CasinoLobby;
