import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Menu,
  MenuItem,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Divider,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import BookOnlineIcon from "@mui/icons-material/BookOnline";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import HotelIcon from "@mui/icons-material/Hotel";
import { useAuth } from "../../context/AuthContext";

const navLinks = [
  { label: "Home", path: "/", icon: <HomeIcon /> },
  { label: "Search", path: "/search", icon: <SearchIcon /> },
];

const userMenuItems = [
  { label: "My Bookings", icon: <BookOnlineIcon />, path: "/my-bookings" },
  { label: "Profile", icon: <PersonIcon />, path: "/profile" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate("/");
  };

  const drawerContent = (
    <Box sx={{ width: 260 }}>
      <Box sx={{ p: 2, textAlign: "center" }}>
        <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: "10px",
              background: "linear-gradient(135deg, #1565C0 0%, #42A5F5 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(21, 101, 192, 0.3)",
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
              background: "linear-gradient(135deg, #0D47A1 0%, #42A5F5 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            LuxeStay
          </Typography>
        </Box>
      </Box>
      <Divider />
      <List>
        {navLinks.map((link) => (
          <ListItem
            key={link.label}
            component={Link}
            to={link.path}
            onClick={() => setMobileOpen(false)}
            sx={{ cursor: "pointer" }}
          >
            <ListItemIcon>{link.icon}</ListItemIcon>
            <ListItemText primary={link.label} />
          </ListItem>
        ))}
      </List>
      <Divider />
      {isAuthenticated ? (
        <List>
          {user?.role === "admin" && (
            <ListItem
              component={Link}
              to="/admin"
              onClick={() => setMobileOpen(false)}
              sx={{ cursor: "pointer" }}
            >
              <ListItemIcon>
                <AdminPanelSettingsIcon sx={{ color: "#42A5F5" }} />
              </ListItemIcon>
              <ListItemText primary="Admin Panel" sx={{ color: "#42A5F5" }} />
            </ListItem>
          )}
          {userMenuItems.map((item) => (
            <ListItem
              key={item.label}
              component={Link}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              sx={{ cursor: "pointer" }}
            >
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
          <ListItem onClick={handleLogout} sx={{ cursor: "pointer" }}>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      ) : (
        <List>
          <ListItem
            component={Link}
            to="/login"
            onClick={() => setMobileOpen(false)}
            sx={{ cursor: "pointer" }}
          >
            <ListItemIcon>
              <LoginIcon />
            </ListItemIcon>
            <ListItemText primary="Login" />
          </ListItem>
          <ListItem
            component={Link}
            to="/register"
            onClick={() => setMobileOpen(false)}
            sx={{ cursor: "pointer" }}
          >
            <ListItemIcon>
              <HowToRegIcon />
            </ListItemIcon>
            <ListItemText primary="Register" />
          </ListItem>
        </List>
      )}
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          background: scrolled
            ? "rgba(26, 26, 46, 0.95)"
            : "transparent",
          backdropFilter: scrolled ? "none" : "blur(10px)",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.3)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setMobileOpen(true)}
              sx={{ mr: 1 }}
            >
              <MenuIcon />
            </IconButton>
          )}

          <Box
            component={Link}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              textDecoration: "none",
            }}
          >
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
                boxShadow: "0 2px 8px rgba(21, 101, 192, 0.3)",
              }}
            >
              <HotelIcon sx={{ color: "#fff", fontSize: 20 }} />
            </Box>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "1.375rem",
                letterSpacing: "-0.01em",
                background: "linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 50%, #90CAF9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              LuxeStay
            </Typography>
          </Box>

          {!isMobile && (
            <Box sx={{ display: "flex", gap: 2, flex: 1, justifyContent: "center" }}>
              {navLinks.map((link) => (
                <Button
                  key={link.label}
                  component={Link}
                  to={link.path}
                  sx={{
                    color: "white",
                    textTransform: "none",
                    fontSize: "1rem",
                    "&:hover": { color: "#42A5F5" },
                  }}
                >
                  {link.label}
                </Button>
              ))}
              {isAuthenticated && user?.role === "admin" && (
                <Button
                  component={Link}
                  to="/admin"
                  startIcon={<AdminPanelSettingsIcon />}
                  sx={{
                    color: "#42A5F5",
                    textTransform: "none",
                    fontSize: "1rem",
                    fontWeight: 600,
                    "&:hover": { color: "#90CAF9" },
                  }}
                >
                  Admin Panel
                </Button>
              )}
            </Box>
          )}

          <Box>
            {isAuthenticated ? (
              <>
                <Button
                  onClick={handleMenuOpen}
                  sx={{
                    color: "white",
                    textTransform: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    "&:hover": { color: "#42A5F5" },
                  }}
                >
                  <Avatar
                    sx={{ width: 32, height: 32, bgcolor: "#1565C0" }}
                  >
                    {user?.name?.[0]?.toUpperCase() || <AccountCircle />}
                  </Avatar>
                  {!isMobile && (
                    <Typography variant="body2" sx={{ ml: 0.5 }}>
                      {user?.name || "User"}
                    </Typography>
                  )}
                </Button>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                  sx={{ mt: 1 }}
                >
                  {user?.role === "admin" && (
                    <MenuItem
                      component={Link}
                      to="/admin"
                      onClick={handleMenuClose}
                    >
                      <ListItemIcon>
                        <AdminPanelSettingsIcon fontSize="small" />
                      </ListItemIcon>
                      Admin Panel
                    </MenuItem>
                  )}
                  {userMenuItems.map((item) => (
                    <MenuItem
                      key={item.label}
                      component={Link}
                      to={item.path}
                      onClick={handleMenuClose}
                    >
                      <ListItemIcon>{item.icon}</ListItemIcon>
                      {item.label}
                    </MenuItem>
                  ))}
                  <Divider />
                  <MenuItem onClick={handleLogout}>
                    <ListItemIcon>
                      <LogoutIcon fontSize="small" />
                    </ListItemIcon>
                    Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Box sx={{ display: "flex", gap: 1 }}>
                <Button
                  component={Link}
                  to="/login"
                  sx={{
                    color: "white",
                    textTransform: "none",
                    borderColor: "rgba(255,255,255,0.3)",
                    "&:hover": {
                      borderColor: "#42A5F5",
                      color: "#42A5F5",
                    },
                  }}
                  variant="outlined"
                  size="small"
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  size="small"
                  sx={{
                    bgcolor: "#1565C0",
                    textTransform: "none",
                    "&:hover": { bgcolor: "#0D47A1" },
                  }}
                >
                  Register
                </Button>
              </Box>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: { bgcolor: "#0D47A1", color: "white" },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
