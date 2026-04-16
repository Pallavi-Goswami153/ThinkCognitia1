import { createTheme } from "@mui/material/styles";

export const appTheme = createTheme({
  palette: {
    mode: "light",
    background: {
      default: "transparent",
      paper: "rgba(255, 255, 255, 0.94)",
    },
    primary: {
      main: "#4f46e5",
      light: "#6366f1",
      dark: "#4338ca",
    },
    secondary: {
      main: "#7c3aed",
      light: "#8b5cf6",
      dark: "#6d28d9",
    },
    error: {
      main: "#dc2626",
    },
  },
  typography: {
    fontFamily: '"DM Sans", system-ui, "Segoe UI", sans-serif',
    button: {
      fontWeight: 600,
      letterSpacing: "0.02em",
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 12,
          paddingInline: 24,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "0 8px 20px rgba(79, 70, 229, 0.35)",
          },
        },
        sizeLarge: {
          paddingTop: 12,
          paddingBottom: 12,
          fontSize: "1rem",
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
  },
});
