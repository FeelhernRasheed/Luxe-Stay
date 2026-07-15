import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Chip,
  Container,
  InputAdornment,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useBooking } from "../../context/BookingContext";
import PropertyCard from "../../components/property/PropertyCard";

const categories = [
  { label: "Beach", icon: "🏖️", image: "/images/categories/beach.jpg" },
  { label: "Mountain", icon: "🏔️", image: "/images/categories/mountain.jpg" },
  { label: "City", icon: "🏙️", image: "/images/categories/city.jpg" },
  { label: "Villa", icon: "🏡", image: "/images/categories/villa.jpg" },
  { label: "Resort", icon: "🌴", image: "/images/categories/resort.jpg" },
];

export default function Home() {
  const [searchLocation, setSearchLocation] = useState("");
  const navigate = useNavigate();
  const { properties } = useBooking();

  const featuredProperties = properties.filter((p) => p.available).slice(0, 4);

  const handleSearch = () => {
    if (searchLocation.trim()) {
      navigate(`/search?location=${encodeURIComponent(searchLocation.trim())}`);
    } else {
      navigate("/search");
    }
  };

  return (
    <Box>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: "85vh", md: "90vh" },
          backgroundImage:
            'url("/images/hero.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.55) 100%)",
          }}
        />
        <Container maxWidth="md" sx={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <Typography
            variant="h1"
            sx={{
              color: "#fff",
              fontSize: { xs: "2.4rem", md: "4rem" },
              mb: 2,
              textShadow: "0 2px 20px rgba(0,0,0,0.3)",
            }}
          >
            Discover Your Perfect Stay
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: "rgba(255,255,255,0.85)",
              mb: 5,
              fontWeight: 400,
              fontFamily: "'Inter', sans-serif",
              display: { xs: "none", sm: "block" },
            }}
          >
            Handpicked luxury properties in the world's most stunning destinations
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 1,
              maxWidth: 560,
              mx: "auto",
              bgcolor: "rgba(255,255,255,0.95)",
              borderRadius: 2,
              p: 1,
              boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
            }}
          >
            <TextField
              fullWidth
              placeholder="Where do you want to go?"
              variant="outlined"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  bgcolor: "#fff",
                  "& fieldset": { borderColor: "transparent" },
                  "&:hover fieldset": { borderColor: "#1565C0" },
                },
              }}
            />
            <Button
              variant="contained"
              onClick={handleSearch}
              sx={{ px: 4, flexShrink: 0, fontWeight: 600 }}
            >
              Search
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <Typography variant="h4" sx={{ mb: 1, textAlign: "center" }}>
          Browse by Category
        </Typography>
        <Typography
          variant="body1"
          sx={{ mb: 4, textAlign: "center", color: "text.secondary" }}
        >
          Find the perfect property type for your getaway
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 3,
            overflowX: "auto",
            pb: 1,
            justifyContent: "center",
            flexWrap: { xs: "nowrap", sm: "wrap" },
            "&::-webkit-scrollbar": { height: 4 },
            "&::-webkit-scrollbar-thumb": {
              bgcolor: "grey.300",
              borderRadius: 2,
            },
          }}
        >
          {categories.map((cat) => (
            <Card
              key={cat.label}
              component={Link}
              to={`/search?category=${cat.label}`}
              sx={{
                minWidth: { xs: 160, sm: 180 },
                maxWidth: 200,
                flex: "1 1 auto",
                cursor: "pointer",
                textDecoration: "none",
                color: "inherit",
                position: "relative",
                overflow: "hidden",
                borderRadius: 3,
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
                  "& .cat-overlay": {
                    bgcolor: "rgba(0,0,0,0.4)",
                  },
                  "& .cat-title": {
                    color: "#42A5F5",
                  },
                },
                transition: "all 0.3s ease",
              }}
            >
              <CardMedia
                component="img"
                height="140"
                image={cat.image}
                alt={cat.label}
                sx={{ objectFit: "cover" }}
              />
              <Box
                className="cat-overlay"
                sx={{
                  position: "absolute",
                  inset: 0,
                  bgcolor: "rgba(0,0,0,0.55)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s ease",
                }}
              >
                <Typography
                  className="cat-title"
                  variant="h6"
                  sx={{
                    color: "#fff",
                    fontWeight: 700,
                    letterSpacing: "0.5px",
                    transition: "color 0.3s ease",
                  }}
                >
                  {cat.label}
                </Typography>
              </Box>
            </Card>
          ))}
        </Box>
      </Container>

      <Box sx={{ bgcolor: "grey.50", py: { xs: 5, md: 7 } }}>
        <Container maxWidth="lg">
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
            <Box>
              <Typography variant="h4">Featured Properties</Typography>
              <Typography variant="body1" sx={{ color: "text.secondary", mt: 0.5 }}>
                Our most popular luxury stays
              </Typography>
            </Box>
            <Button
              component={Link}
              to="/search"
              endIcon={<ArrowForwardIcon />}
              sx={{ textTransform: "none", fontWeight: 600 }}
            >
              View All Properties
            </Button>
          </Box>

          <Grid container spacing={3}>
            {featuredProperties.map((property) => (
              <Grid item key={property.id} xs={12} sm={6} md={3}>
                <PropertyCard property={property} />
              </Grid>
            ))}
          </Grid>

          <Box sx={{ textAlign: "center", mt: 5, display: { xs: "block", sm: "none" } }}>
            <Button
              component={Link}
              to="/search"
              variant="outlined"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{ textTransform: "none" }}
            >
              View All Properties
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
