import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1565C0",
      light: "#1E88E5",
      dark: "#0D47A1",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#0D47A1",
      light: "#1565C0",
      dark: "#002171",
      contrastText: "#ffffff",
    },
    background: {
      default: "#F4F6F9",
      paper: "#ffffff",
    },
    text: {
      primary: "#1A2027",
      secondary: "#556270",
    },
    success: {
      main: "#2E7D32",
    },
    warning: {
      main: "#ED6C02",
    },
    error: {
      main: "#D32F2F",
    },
    info: {
      main: "#0288D1",
    },
    grey: {
      50: "#F8F9FA",
      100: "#F1F3F5",
      200: "#E9ECEF",
      300: "#DEE2E6",
      400: "#ADB5BD",
      500: "#6C757D",
      600: "#495057",
      700: "#343A40",
      800: "#212529",
    },
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    h1: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h3: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: 600,
      letterSpacing: "-0.01em",
    },
    h4: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: 600,
      letterSpacing: "-0.01em",
    },
    h5: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: 600,
    },
    h6: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: 600,
    },
    subtitle1: {
      fontWeight: 500,
    },
    caption: {
      color: "#556270",
      fontSize: "0.75rem",
      letterSpacing: "0.02em",
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "0.01em",
    },
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    "none",
    "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
    "0 2px 6px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)",
    "0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)",
    "0 6px 16px rgba(0,0,0,0.08), 0 3px 6px rgba(0,0,0,0.04)",
    "0 8px 24px rgba(0,0,0,0.10), 0 4px 8px rgba(0,0,0,0.04)",
    "0 12px 32px rgba(0,0,0,0.10), 0 4px 8px rgba(0,0,0,0.04)",
    "0 12px 32px rgba(0,0,0,0.12), 0 6px 12px rgba(0,0,0,0.06)",
    "0 16px 40px rgba(0,0,0,0.12), 0 6px 12px rgba(0,0,0,0.06)",
    "0 16px 40px rgba(0,0,0,0.14), 0 8px 16px rgba(0,0,0,0.06)",
    "0 20px 48px rgba(0,0,0,0.14), 0 8px 16px rgba(0,0,0,0.06)",
    "0 20px 48px rgba(0,0,0,0.16), 0 8px 16px rgba(0,0,0,0.08)",
    "0 24px 56px rgba(0,0,0,0.16), 0 8px 16px rgba(0,0,0,0.08)",
    "0 24px 56px rgba(0,0,0,0.18), 0 10px 20px rgba(0,0,0,0.08)",
    "0 28px 64px rgba(0,0,0,0.18), 0 10px 20px rgba(0,0,0,0.08)",
    "0 28px 64px rgba(0,0,0,0.20), 0 12px 24px rgba(0,0,0,0.08)",
    "0 32px 72px rgba(0,0,0,0.20), 0 12px 24px rgba(0,0,0,0.08)",
    "0 32px 72px rgba(0,0,0,0.22), 0 12px 24px rgba(0,0,0,0.10)",
    "0 36px 80px rgba(0,0,0,0.22), 0 14px 28px rgba(0,0,0,0.10)",
    "0 36px 80px rgba(0,0,0,0.24), 0 14px 28px rgba(0,0,0,0.10)",
    "0 40px 88px rgba(0,0,0,0.24), 0 14px 28px rgba(0,0,0,0.12)",
    "0 40px 88px rgba(0,0,0,0.26), 0 16px 32px rgba(0,0,0,0.12)",
    "0 44px 96px rgba(0,0,0,0.26), 0 16px 32px rgba(0,0,0,0.12)",
    "0 44px 96px rgba(0,0,0,0.28), 0 16px 32px rgba(0,0,0,0.14)",
    "0 48px 100px rgba(0,0,0,0.28), 0 18px 36px rgba(0,0,0,0.14)",
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "8px 20px",
          fontSize: "0.875rem",
          fontWeight: 600,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "0 2px 8px rgba(21, 101, 192, 0.3)",
          },
        },
        containedPrimary: {
          background: "linear-gradient(135deg, #1565C0 0%, #1E88E5 100%)",
          boxShadow: "0 2px 8px rgba(21, 101, 192, 0.3)",
          "&:hover": {
            background: "linear-gradient(135deg, #0D47A1 0%, #1565C0 100%)",
            boxShadow: "0 4px 14px rgba(21, 101, 192, 0.45)",
          },
        },
        outlinedPrimary: {
          borderWidth: 1.5,
          "&:hover": {
            borderWidth: 1.5,
            bgcolor: "rgba(21, 101, 192, 0.04)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: "1px solid #E9ECEF",
          boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: "#ffffff",
          color: "#1A2027",
          boxShadow: "0 1px 0 #E9ECEF",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontWeight: 500,
          fontSize: "0.8125rem",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 8,
            "&:hover fieldset": {
              borderColor: "#1565C0",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#1565C0",
            },
          },
        },
      },
    },
    MuiRating: {
      styleOverrides: {
        iconFilled: {
          color: "#1565C0",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          border: "none",
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          margin: "2px 8px",
          padding: "10px 12px",
          transition: "all 0.2s ease",
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontSize: "0.75rem",
          fontWeight: 500,
          borderRadius: 6,
          bgcolor: "#212529",
        },
      },
    },
  },
});

export default theme;
