import { Box, Container, Grid, Typography, Link as MuiLink, IconButton } from "@mui/material";
import { Link } from "react-router-dom";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import HotelIcon from "@mui/icons-material/Hotel";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Search", path: "/search" },
  { label: "Login", path: "/login" },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#0A1628",
        color: "#ccc",
        pt: 6,
        pb: 3,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #1565C0 0%, #42A5F5 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <HotelIcon sx={{ color: "#fff", fontSize: 20 }} />
              </Box>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  fontSize: "1.375rem",
                  letterSpacing: "-0.01em",
                  color: "#E3F2FD",
                }}
              >
                LuxeStay
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ lineHeight: 1.8 }}>
              Discover the world's most luxurious accommodations. Your dream
              getaway is just a click away with premium comfort and
              unforgettable experiences.
            </Typography>
            <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
              <IconButton
                size="small"
                sx={{ color: "#ccc", "&:hover": { color: "#42A5F5" } }}
                aria-label="Facebook"
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                size="small"
                sx={{ color: "#ccc", "&:hover": { color: "#42A5F5" } }}
                aria-label="Twitter"
              >
                <TwitterIcon />
              </IconButton>
              <IconButton
                size="small"
                sx={{ color: "#ccc", "&:hover": { color: "#42A5F5" } }}
                aria-label="Instagram"
              >
                <InstagramIcon />
              </IconButton>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              sx={{ color: "white", mb: 2, fontWeight: 600 }}
            >
              Quick Links
            </Typography>
            <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
              {quickLinks.map((link) => (
                <Box
                  component="li"
                  key={link.label}
                  sx={{ mb: 1 }}
                >
                  <MuiLink
                    component={Link}
                    to={link.path}
                    underline="hover"
                    sx={{
                      color: "#ccc",
                      fontSize: "0.9rem",
                      "&:hover": { color: "#42A5F5" },
                    }}
                  >
                    {link.label}
                  </MuiLink>
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              sx={{ color: "white", mb: 2, fontWeight: 600 }}
            >
              Contact Us
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Email: support@luxestay.com
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Phone: +254  1234-4567
            </Typography>
            <Typography variant="body2">
              Address: 123 Luxury Ave, Suite 100
              <br />
              Kenya, KE 10001
            </Typography>
          </Grid>
        </Grid>

        <Box
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.1)",
            mt: 4,
            pt: 3,
            textAlign: "center",
          }}
        >
          <Typography variant="body2" sx={{ color: "#888" }}>
            © 2026 LuxeStay. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
