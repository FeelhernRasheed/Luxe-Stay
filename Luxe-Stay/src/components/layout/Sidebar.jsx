import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  IconButton,
  Divider,
  Tooltip,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ApartmentIcon from "@mui/icons-material/Apartment";
import EventNoteIcon from "@mui/icons-material/EventNote";
import GroupIcon from "@mui/icons-material/Group";
import HotelIcon from "@mui/icons-material/Hotel";

const DRAWER_WIDTH_EXPANDED = 260;
const DRAWER_WIDTH_COLLAPSED = 72;

const navItems = [
  { label: "Dashboard", path: "/admin", icon: <DashboardIcon fontSize="small" /> },
  { label: "Properties", path: "/admin/properties", icon: <ApartmentIcon fontSize="small" /> },
  { label: "Bookings", path: "/admin/bookings", icon: <EventNoteIcon fontSize="small" /> },
  { label: "Users", path: "/admin/users", icon: <GroupIcon fontSize="small" /> },
];

function SidebarLogo({ collapsed }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: collapsed ? "center" : "flex-start",
        gap: 1.5,
        px: collapsed ? 0 : 2.5,
        py: 2,
        minHeight: 64,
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
      {!collapsed && (
        <Box sx={{ overflow: "hidden" }}>
          <Typography
            variant="subtitle1"
            noWrap
            sx={{
              fontWeight: 700,
              fontSize: "1rem",
              color: "#fff",
              letterSpacing: "-0.01em",
              lineHeight: 1.2,
            }}
          >
            LuxeStay
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: "rgba(255,255,255,0.5)",
              fontSize: "0.6875rem",
              fontWeight: 500,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Admin Panel
          </Typography>
        </Box>
      )}
    </Box>
  );
}

function NavItem({ item, collapsed, isActive }) {
  const content = (
    <ListItemButton
      component={NavLink}
      to={item.path}
      end={item.path === "/admin"}
      sx={{
        minHeight: 44,
        justifyContent: collapsed ? "center" : "initial",
        px: collapsed ? 0 : 1.5,
        borderRadius: "8px",
        position: "relative",
        bgcolor: isActive ? "rgba(255,255,255,0.12)" : "transparent",
        "&:hover": {
          bgcolor: isActive ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.06)",
        },
        "&::before": isActive
          ? {
              content: '""',
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: 3,
              height: 24,
              borderRadius: "0 4px 4px 0",
              bgcolor: "#fff",
            }
          : {},
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: 0,
          mr: collapsed ? 0 : 1.5,
          justifyContent: "center",
          color: isActive ? "#fff" : "rgba(255,255,255,0.55)",
        }}
      >
        {item.icon}
      </ListItemIcon>
      {!collapsed && (
        <ListItemText
          primary={item.label}
          primaryTypographyProps={{
            fontSize: "0.875rem",
            fontWeight: isActive ? 600 : 400,
            color: isActive ? "#fff" : "rgba(255,255,255,0.7)",
            whiteSpace: "nowrap",
          }}
        />
      )}
    </ListItemButton>
  );

  if (collapsed) {
    return (
      <Tooltip title={item.label} placement="right" arrow>
        {content}
      </Tooltip>
    );
  }
  return content;
}

export default function Sidebar({ collapsed, onToggle }) {
  const theme = useTheme();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);

  const drawerWidth = collapsed ? DRAWER_WIDTH_COLLAPSED : DRAWER_WIDTH_EXPANDED;

  const isActiveRoute = (path) => {
    if (path === "/admin") return location.pathname === "/admin";
    return location.pathname.startsWith(path);
  };

  const sidebarContent = (
    <Box
      sx={{
        width: drawerWidth,
        height: "100%",
        background: "linear-gradient(180deg, #0D47A1 0%, #0A3A80 50%, #072B5E 100%)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        transition: "width 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        overflow: "hidden",
      }}
    >
      <SidebarLogo collapsed={collapsed} />

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mx: collapsed ? 1 : 2 }} />

      <Box sx={{ flex: 1, pt: 1.5, pb: 1 }}>
        {!collapsed && (
          <Typography
            sx={{
              px: 2.5,
              pb: 1,
              fontSize: "0.6875rem",
              fontWeight: 600,
              color: "rgba(255,255,255,0.35)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Navigation
          </Typography>
        )}
        <List disablePadding>
          {navItems.map((item) => (
            <NavItem
              key={item.label}
              item={item}
              collapsed={collapsed}
              isActive={isActiveRoute(item.path)}
            />
          ))}
        </List>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mx: collapsed ? 1 : 2 }} />

      {!collapsed && (
        <Box sx={{ px: 2.5, py: 2 }}>
          <Box
            sx={{
              p: 1.5,
              borderRadius: "10px",
              bgcolor: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <Typography
              sx={{
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "rgba(255,255,255,0.85)",
                mb: 0.25,
              }}
            >
              LuxeStay v1.0
            </Typography>
            <Typography
              sx={{
                fontSize: "0.6875rem",
                color: "rgba(255,255,255,0.4)",
              }}
            >
              Hotel Management System
            </Typography>
          </Box>
        </Box>
      )}

      <Box
        sx={{
          display: "flex",
          justifyContent: collapsed ? "center" : "flex-end",
          px: 1,
          pb: 1.5,
        }}
      >
        <IconButton
          onClick={onToggle}
          size="small"
          sx={{
            color: "rgba(255,255,255,0.5)",
            bgcolor: "rgba(255,255,255,0.06)",
            width: 28,
            height: 28,
            transition: "all 0.2s ease",
            "&:hover": {
              bgcolor: "rgba(255,255,255,0.12)",
              color: "#fff",
            },
          }}
        >
          {collapsed ? <ChevronRightIcon fontSize="small" /> : <ChevronLeftIcon fontSize="small" />}
        </IconButton>
      </Box>
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            background: "linear-gradient(180deg, #0D47A1 0%, #0A3A80 50%, #072B5E 100%)",
            color: "white",
            width: DRAWER_WIDTH_EXPANDED,
          },
        }}
        sx={{
          "& .MuiDrawer-paper": {
            border: "none",
          },
        }}
      >
        {sidebarContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          border: "none",
          transition: "width 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
          overflowX: "hidden",
        },
      }}
    >
      {sidebarContent}
    </Drawer>
  );
}
