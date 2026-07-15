import { Link } from "react-router-dom";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Rating,
  Chip,
  IconButton,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PeopleIcon from "@mui/icons-material/People";
import KingBedIcon from "@mui/icons-material/KingBed";
import BathtubIcon from "@mui/icons-material/Bathtub";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

export default function PropertyCard({ property }) {
  const {
    id,
    name,
    location,
    pricePerNight,
    rating,
    images,
    amenities,
    maxGuests,
    bedrooms,
    bathrooms,
    available,
  } = property;

  return (
    <Card
      component={Link}
      to={`/property/${id}`}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        textDecoration: "none",
        color: "inherit",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          height="220"
          image={images?.[0]}
          alt={name}
          sx={{ objectFit: "cover" }}
        />
        {!available && (
          <Chip
            label="Unavailable"
            color="error"
            size="small"
            sx={{
              position: "absolute",
              top: 12,
              left: 12,
              fontWeight: 600,
            }}
          />
        )}
        <IconButton
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            bgcolor: "rgba(255,255,255,0.85)",
            "&:hover": { bgcolor: "rgba(255,255,255,1)" },
          }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <FavoriteBorderIcon fontSize="small" />
        </IconButton>
      </Box>

      <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column", gap: 0.5 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <Typography variant="h6" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
            {name}
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.3, flexShrink: 0 }}>
            <Rating value={rating} precision={0.1} readOnly size="small" />
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {rating}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "text.secondary" }}>
          <LocationOnIcon fontSize="small" />
          <Typography variant="body2">{location}</Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 2, mt: 1, color: "text.secondary" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
            <PeopleIcon fontSize="small" />
            <Typography variant="caption">{maxGuests} guests</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
            <KingBedIcon fontSize="small" />
            <Typography variant="caption">{bedrooms} bed</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
            <BathtubIcon fontSize="small" />
            <Typography variant="caption">{bathrooms} bath</Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 1 }}>
          {amenities?.slice(0, 3).map((a) => (
            <Chip key={a} label={a} size="small" variant="outlined" sx={{ fontSize: "0.7rem" }} />
          ))}
          {amenities?.length > 3 && (
            <Chip label={`+${amenities.length - 3}`} size="small" variant="outlined" sx={{ fontSize: "0.7rem" }} />
          )}
        </Box>

        <Box sx={{ mt: "auto", pt: 1.5, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: "primary.main" }}>
            ${pricePerNight}
            <Typography component="span" variant="body2" sx={{ color: "text.secondary", fontWeight: 400 }}>
              {" "}/ night
            </Typography>
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
