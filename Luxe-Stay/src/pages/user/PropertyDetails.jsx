import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Box,
  Typography,
  Grid,
  Container,
  Card,
  CardMedia,
  Button,
  TextField,
  Chip,
  Rating,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Avatar,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import KingBedIcon from "@mui/icons-material/KingBed";
import BathtubIcon from "@mui/icons-material/Bathtub";
import PeopleIcon from "@mui/icons-material/People";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import StarIcon from "@mui/icons-material/Star";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { useBooking } from "../../context/BookingContext";
import { useAuth } from "../../context/AuthContext";

const AMENITY_ICONS = {
  "Private Pool": "🏊",
  "Infinity Pool": "🏊",
  "Rooftop Pool": "🏊",
  "Heated Pool": "🏊",
  Pool: "🏊",
  "Free Wi-Fi": "📶",
  WiFi: "📶",
  Spa: "💆",
  Gym: "🏋️",
  Restaurant: "🍽️",
  Parking: "🅿️",
  "Valet Parking": "🅿️",
  "Ocean View": "🌊",
  "Caldera View": "🌅",
  "Mountain View": "🏔️",
  "City View": "🏙️",
  "Beachfront": "🏖️",
  "Private Chef": "👨‍🍳",
  "Butler Service": "🤵",
  Concierge: "🛎️",
  Fireplace: "🔥",
  "Private Sauna": "🧖",
  "Hot Tub": "♨️",
  "Private Hot Tub": "♨️",
  "Wine Cellar": "🍷",
  "Wine Bar": "🍷",
  "Rooftop Terrace": "🌇",
  "Private Garden": "🌿",
  "Yoga Pavilion": "🧘",
  "Airport Transfer": "✈️",
  "Snorkeling Gear": "🤿",
  "Ski-in/Ski-out": "⛷️",
  "Ski Storage": "🎿",
  "Game Room": "🎮",
  "Mountain Shuttle": "🚐",
  BBQ: "🍖",
  "BBQ Grill": "🍖",
  "Fire Pit": "🔥",
  "Outdoor Shower": "🚿",
  "Surf Boards": "🏄",
  Vineyard: "🍇",
  "Cooking Classes": "👨‍🍳",
  Garden: "🌿",
  Library: "📚",
};

export default function PropertyDetails() {
  const { id } = useParams();
  const { properties } = useBooking();
  const { user, isAuthenticated } = useAuth();

  const property = useMemo(() => properties.find((p) => p.id === id), [properties, id]);

  const [selectedImage, setSelectedImage] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [localReviews, setLocalReviews] = useState([]);

  if (!property) {
    return (
      <Container maxWidth="lg" sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Property not found
        </Typography>
        <Button component={Link} to="/search" variant="outlined">
          Back to Search
        </Button>
      </Container>
    );
  }

  const allReviews = [...(property.reviews || []), ...localReviews];

  const totalPrice = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return nights > 0 ? nights * property.pricePerNight : 0;
  }, [checkIn, checkOut, property.pricePerNight]);

  const nightsCount = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const bookingLink = (() => {
    if (!checkIn || !checkOut) return null;
    return `/booking/${id}?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`;
  })();

  const handleSubmitReview = () => {
    if (!reviewComment.trim()) return;
    const newReview = {
      userId: user?.id || "anonymous",
      userName: user?.name || "Anonymous",
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toISOString().split("T")[0],
    };
    setLocalReviews((prev) => [...prev, newReview]);
    setReviewComment("");
    setReviewRating(5);
    setReviewOpen(false);
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, md: 4 } }}>
      <Button
        component={Link}
        to="/search"
        startIcon={<ArrowBackIcon />}
        sx={{ mb: 3, textTransform: "none" }}
      >
        Back to Search
      </Button>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Box sx={{ mb: 3 }}>
            <Box
              sx={{
                borderRadius: 2,
                overflow: "hidden",
                mb: 1,
                maxHeight: 500,
              }}
            >
              <CardMedia
                component="img"
                image={property.images?.[selectedImage]}
                alt={property.name}
                sx={{ width: "100%", height: { xs: 280, md: 500 }, objectFit: "cover" }}
              />
            </Box>

            {property.images?.length > 1 && (
              <Box sx={{ display: "flex", gap: 1, overflowX: "auto", pb: 1 }}>
                {property.images.map((img, idx) => (
                  <CardMedia
                    key={idx}
                    component="img"
                    image={img}
                    alt={`${property.name} ${idx + 1}`}
                    onClick={() => setSelectedImage(idx)}
                    sx={{
                      width: 100,
                      height: 70,
                      objectFit: "cover",
                      borderRadius: 1,
                      cursor: "pointer",
                      border: selectedImage === idx ? "3px solid" : "3px solid transparent",
                      borderColor: selectedImage === idx ? "primary.main" : "transparent",
                      opacity: selectedImage === idx ? 1 : 0.7,
                      flexShrink: 0,
                      transition: "all 0.2s",
                      "&:hover": { opacity: 1 },
                    }}
                  />
                ))}
              </Box>
            )}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1, flexWrap: "wrap" }}>
            <Chip label={property.category} color="primary" variant="outlined" size="small" />
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.3, ml: "auto" }}>
              <Rating value={property.rating} precision={0.1} readOnly size="small" />
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {property.rating}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ({allReviews.length} reviews)
              </Typography>
            </Box>
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 700, mt: 1, mb: 0.5 }}>
            {property.name}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 2, color: "text.secondary" }}>
            <LocationOnIcon fontSize="small" />
            <Typography variant="body1">{property.location}</Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 3, mb: 3, flexWrap: "wrap" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <PeopleIcon color="action" />
              <Typography variant="body2">{property.maxGuests} Guests</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <KingBedIcon color="action" />
              <Typography variant="body2">{property.bedrooms} Bedrooms</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <BathtubIcon color="action" />
              <Typography variant="body2">{property.bathrooms} Bathrooms</Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
            About this property
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary", lineHeight: 1.8, mb: 3 }}>
            {property.description}
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
            Amenities
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
            {property.amenities?.map((amenity) => (
              <Chip
                key={amenity}
                label={`${AMENITY_ICONS[amenity] || "✨"} ${amenity}`}
                variant="outlined"
                sx={{ fontSize: "0.9rem", py: 2.5 }}
              />
            ))}
          </Box>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Reviews ({allReviews.length})
            </Typography>
            <Button
              variant="outlined"
              onClick={() => setReviewOpen(true)}
              size="small"
              sx={{ textTransform: "none" }}
            >
              Write a Review
            </Button>
          </Box>

          {allReviews.length === 0 ? (
            <Paper sx={{ p: 4, textAlign: "center", bgcolor: "grey.50" }}>
              <Typography color="text.secondary">
                No reviews yet. Be the first to review this property!
              </Typography>
            </Paper>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {allReviews.map((review, idx) => (
                <Paper key={idx} sx={{ p: 2.5 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1 }}>
                    <Avatar sx={{ bgcolor: "primary.main", width: 36, height: 36 }}>
                      {review.userName?.[0]?.toUpperCase()}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {review.userName}
                      </Typography>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Rating value={review.rating} readOnly size="small" />
                        <Typography variant="caption" color="text.secondary">
                          {review.date}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  <Typography variant="body2" sx={{ color: "text.secondary", ml: 5.5 }}>
                    {review.comment}
                  </Typography>
                </Paper>
              ))}
            </Box>
          )}
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            sx={{
              position: { md: "sticky" },
              top: { md: 88 },
              p: 3,
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
              ${property.pricePerNight}
              <Typography component="span" variant="body2" sx={{ color: "text.secondary", fontWeight: 400 }}>
                {" "}/ night
              </Typography>
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 3 }}>
              <Rating value={property.rating} precision={0.1} readOnly size="small" />
              <Typography variant="body2" color="text.secondary">
                {property.rating}
              </Typography>
            </Box>

            <TextField
              fullWidth
              label="Check-in"
              type="date"
              size="small"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              InputLabelProps={{ shrink: true }}
              inputProps={{
                min: new Date().toISOString().split("T")[0],
              }}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Check-out"
              type="date"
              size="small"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              InputLabelProps={{ shrink: true }}
              inputProps={{
                min: checkIn || new Date().toISOString().split("T")[0],
              }}
              sx={{ mb: 2 }}
            />

            <FormControl fullWidth size="small" sx={{ mb: 3 }}>
              <InputLabel>Guests</InputLabel>
              <Select
                value={guests}
                label="Guests"
                onChange={(e) => setGuests(e.target.value)}
              >
                {Array.from({ length: property.maxGuests }, (_, i) => (
                  <MenuItem key={i + 1} value={i + 1}>
                    {i + 1} {i + 1 === 1 ? "Guest" : "Guests"}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {totalPrice > 0 && (
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                  <Typography variant="body2" color="text.secondary">
                    ${property.pricePerNight} x {nightsCount} nights
                  </Typography>
                  <Typography variant="body2">${totalPrice}</Typography>
                </Box>
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    Total
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "primary.main" }}>
                    ${totalPrice}
                  </Typography>
                </Box>
              </Box>
            )}

            {bookingLink ? (
              <Button
                component={Link}
                to={bookingLink}
                fullWidth
                variant="contained"
                size="large"
                disabled={!property.available}
                sx={{ py: 1.5, fontWeight: 600, fontSize: "1.05rem" }}
              >
                {property.available ? "Book Now" : "Unavailable"}
              </Button>
            ) : (
              <Button fullWidth variant="contained" size="large" disabled sx={{ py: 1.5 }}>
                Select dates to book
              </Button>
            )}

            {!isAuthenticated && (
              <Typography variant="caption" sx={{ display: "block", textAlign: "center", mt: 1.5, color: "text.secondary" }}>
                <Link to="/login" style={{ color: "#1565C0" }}>Login</Link> to complete your booking
              </Typography>
            )}
          </Card>
        </Grid>
      </Grid>

      <Dialog open={reviewOpen} onClose={() => setReviewOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Write a Review</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3, pt: 1 }}>
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Your Rating
              </Typography>
              <Rating
                value={reviewRating}
                onChange={(_, val) => setReviewRating(val || 1)}
                size="large"
              />
            </Box>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Your Review"
              placeholder="Share your experience staying at this property..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setReviewOpen(false)} sx={{ textTransform: "none" }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmitReview}
            disabled={!reviewComment.trim()}
            sx={{ textTransform: "none" }}
          >
            Submit Review
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
