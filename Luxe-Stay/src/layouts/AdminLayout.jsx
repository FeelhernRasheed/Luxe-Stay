import { useState } from "react";
import { Outlet } from "react-router-dom";
import {
  Box,
  Typography,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import Sidebar from "../components/layout/Sidebar";
import { useAuth } from "../context/AuthContext";

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const { user, logout } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F4F6F9" }}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          minHeight: "100vh",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: { xs: 2, sm: 3 },
            py: 0,
            height: 64,
            minHeight: 64,
            bgcolor: "#ffffff",
            borderBottom: "1px solid #E9ECEF",
            position: isMobile ? "fixed" : "sticky",
            top: 0,
            zIndex: theme.zIndex.appBar,
            width: "100%",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {isMobile && (
              <IconButton
                onClick={() => {}}
                size="small"
                sx={{
                  color: "#556270",
                  "&:hover": { bgcolor: "#F1F3F5" },
                }}
              >
                <MenuIcon />
              </IconButton>
            )}
            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1.125rem", sm: "1.375rem" },
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                  background: "linear-gradient(135deg, #0D47A1 0%, #1565C0 50%, #42A5F5 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Admin Dashboard
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: "#8696A7",
                  fontSize: "0.8125rem",
                  fontWeight: 400,
                  display: { xs: "none", sm: "block" },
                  letterSpacing: "0.01em",
                }}
              >
                Manage your hotel properties and bookings
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              onClick={(e) => setAnchorEl(e.currentTarget)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                px: 1.5,
                py: 0.75,
                borderRadius: "10px",
                cursor: "pointer",
                transition: "all 0.15s ease",
                "&:hover": {
                  bgcolor: "#F4F6F9",
                },
              }}
            >
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  bgcolor: "#1565C0",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                }}
              >
                {user?.name?.charAt(0)?.toUpperCase() || "A"}
              </Avatar>
              <Box
                sx={{
                  display: { xs: "none", sm: "flex" },
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    color: "#1A2027",
                  }}
                >
                  {user?.name || "Admin"}
                </Typography>
                <KeyboardArrowDownIcon
                  sx={{ fontSize: 18, color: "#ADB5BD" }}
                />
              </Box>
            </Box>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              PaperProps={{
                sx: {
                  mt: 1,
                  minWidth: 180,
                  borderRadius: "12px",
                  border: "1px solid #E9ECEF",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  p: 0.5,
                },
              }}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
              <MenuItem
                onClick={() => setAnchorEl(null)}
                sx={{
                  borderRadius: "8px",
                  fontSize: "0.875rem",
                  gap: 1.5,
                  py: 1,
                }}
              >
                <PersonIcon sx={{ fontSize: 18, color: "#556270" }} />
                Profile
              </MenuItem>
              <Divider sx={{ my: 0.5 }} />
              <MenuItem
                onClick={() => {
                  setAnchorEl(null);
                  logout();
                }}
                sx={{
                  borderRadius: "8px",
                  fontSize: "0.875rem",
                  gap: 1.5,
                  py: 1,
                  color: "#D32F2F",
                  "&:hover": {
                    bgcolor: "rgba(211, 47, 47, 0.04)",
                  },
                }}
              >
                <LogoutIcon sx={{ fontSize: 18 }} />
                Sign Out
              </MenuItem>
            </Menu>
          </Box>
        </Box>

        <Box
          sx={{
            p: { xs: 2, sm: 3 },
            flexGrow: 1,
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
