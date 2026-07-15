import { useState, useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Rating,
  Slider,
  Checkbox,
  FormControlLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Drawer,
  IconButton,
  Divider,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import CloseIcon from "@mui/icons-material/Close";
import PropertyCard from "../../components/property/PropertyCard";
import { useBooking } from "../../context/BookingContext";

const AMENITIES_LIST = ["Pool", "WiFi", "Spa", "Gym", "Restaurant", "Parking"];
const CATEGORIES = ["Beach", "Mountain", "City", "Villa", "Resort", "Hotel", "House", "Penthouse", "Chalet", "Lodge"];
const SORT_OPTIONS = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Rating" },
];

function FilterContent({ filters, setFilters }) {
  const handleAmenityToggle = (amenity) => {
    setFilters((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        Filters
      </Typography>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Location
        </Typography>
        <TextField
          fullWidth
          size="small"
          placeholder="Search by location..."
          value={filters.location}
          onChange={(e) => setFilters((f) => ({ ...f, location: e.target.value }))}
        />
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Price Range
        </Typography>
        <Slider
          value={filters.priceRange}
          onChange={(_, val) => setFilters((f) => ({ ...f, priceRange: val }))}
          valueLabelDisplay="auto"
          valueLabelFormat={(v) => `$${v}`}
          min={0}
          max={2500}
          step={50}
        />
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="caption" color="text.secondary">
            ${filters.priceRange[0]}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            ${filters.priceRange[1]}
          </Typography>
        </Box>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Minimum Rating
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Rating
            value={filters.minRating}
            onChange={(_, val) => setFilters((f) => ({ ...f, minRating: val || 0 }))}
            size="small"
          />
          <Typography variant="body2" color="text.secondary">
            {filters.minRating > 0 ? `${filters.minRating}+` : "Any"}
          </Typography>
        </Box>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Category
        </Typography>
        <FormControl fullWidth size="small">
          <InputLabel>All Categories</InputLabel>
          <Select
            value={filters.category}
            label="All Categories"
            onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
          >
            <MenuItem value="">All Categories</MenuItem>
            {CATEGORIES.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
          Amenities
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
          {AMENITIES_LIST.map((amenity) => (
            <FormControlLabel
              key={amenity}
              control={
                <Checkbox
                  size="small"
                  checked={filters.amenities.includes(amenity)}
                  onChange={() => handleAmenityToggle(amenity)}
                  sx={{ "&.Mui-checked": { color: "primary.main" } }}
                />
              }
              label={<Typography variant="body2">{amenity}</Typography>}
            />
          ))}
        </Box>
      </Box>

      <Button
        variant="outlined"
        fullWidth
        onClick={() =>
          setFilters({
            location: "",
            priceRange: [0, 2500],
            minRating: 0,
            amenities: [],
            category: "",
          })
        }
      >
        Clear All Filters
      </Button>
    </Box>
  );
}

export default function Search() {
  const [searchParams] = useSearchParams();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState("rating");

  const [filters, setFilters] = useState({
    location: searchParams.get("location") || "",
    priceRange: [0, 2500],
    minRating: 0,
    amenities: [],
    category: searchParams.get("category") || "",
  });

  const { properties } = useBooking();

  const filteredProperties = useMemo(() => {
    let result = properties.filter((p) => p.available);

    if (filters.location) {
      const q = filters.location.toLowerCase();
      result = result.filter((p) => p.location.toLowerCase().includes(q));
    }

    result = result.filter(
      (p) =>
        p.pricePerNight >= filters.priceRange[0] &&
        p.pricePerNight <= filters.priceRange[1]
    );

    if (filters.minRating > 0) {
      result = result.filter((p) => p.rating >= filters.minRating);
    }

    if (filters.category) {
      result = result.filter((p) =>
        p.categories
          ? p.categories.includes(filters.category)
          : p.category === filters.category
      );
    }

    if (filters.amenities.length > 0) {
      result = result.filter((p) =>
        filters.amenities.every((a) =>
          p.amenities.some((pa) => pa.toLowerCase().includes(a.toLowerCase()))
        )
      );
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.pricePerNight - b.pricePerNight);
        break;
      case "price-desc":
        result.sort((a, b) => b.pricePerNight - a.pricePerNight);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [properties, filters, sortBy]);

  const sidebarWidth = 280;

  return (
    <Box sx={{ display: "flex", minHeight: "calc(100vh - 64px)" }}>
      {isMobile ? (
        <Drawer
          anchor="left"
          open={mobileFiltersOpen}
          onClose={() => setMobileFiltersOpen(false)}
        >
          <Box sx={{ width: sidebarWidth, p: 2, position: "relative" }}>
            <IconButton
              onClick={() => setMobileFiltersOpen(false)}
              sx={{ position: "absolute", top: 8, right: 8 }}
            >
              <CloseIcon />
            </IconButton>
            <FilterContent filters={filters} setFilters={setFilters} />
          </Box>
        </Drawer>
      ) : (
        <Box
          sx={{
            width: sidebarWidth,
            flexShrink: 0,
            borderRight: "1px solid",
            borderColor: "grey.200",
            p: 3,
            overflowY: "auto",
            maxHeight: "calc(100vh - 64px)",
            position: "sticky",
            top: 64,
          }}
        >
          <FilterContent filters={filters} setFilters={setFilters} />
        </Box>
      )}

      <Box sx={{ flex: 1, p: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {isMobile && (
              <Button
                variant="outlined"
                startIcon={<FilterListIcon />}
                onClick={() => setMobileFiltersOpen(true)}
                size="small"
              >
                Filters
              </Button>
            )}
            <Typography variant="h6">
              {filteredProperties.length} {filteredProperties.length === 1 ? "property" : "properties"} found
            </Typography>
          </Box>

          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel>Sort By</InputLabel>
            <Select
              value={sortBy}
              label="Sort By"
              onChange={(e) => setSortBy(e.target.value)}
            >
              {SORT_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {filteredProperties.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 10 }}>
            <Typography variant="h5" sx={{ mb: 1 }}>
              No properties found
            </Typography>
            <Typography variant="body1" sx={{ color: "text.secondary", mb: 3 }}>
              Try adjusting your filters to see more results
            </Typography>
            <Button
              variant="outlined"
              onClick={() =>
                setFilters({
                  location: "",
                  priceRange: [0, 2500],
                  minRating: 0,
                  amenities: [],
                  category: "",
                })
              }
            >
              Clear Filters
            </Button>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filteredProperties.map((property) => (
              <Grid item key={property.id} xs={12} sm={6} lg={4}>
                <PropertyCard property={property} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Box>
  );
}
