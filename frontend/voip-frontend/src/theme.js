import { createTheme } from "@mui/material";

const LIGHT = {
  mode: "light",
  primary:   { main: "#2563EB", dark: "#1D4ED8", light: "#3B82F6", contrastText: "#fff" },
  secondary: { main: "#0D9488", dark: "#0F766E", light: "#14B8A6", contrastText: "#fff" },
  success:   { main: "#10B981", light: "#D1FAE5", dark: "#047857", contrastText: "#fff" },
  warning:   { main: "#F59E0B", light: "#FEF3C7", dark: "#B45309", contrastText: "#fff" },
  error:     { main: "#EF4444", light: "#FEE2E2", dark: "#B91C1C", contrastText: "#fff" },
  info:      { main: "#0EA5E9", light: "#E0F2FE", dark: "#0369A1", contrastText: "#fff" },
  background: { default: "#F8FAFC", paper: "#FFFFFF" },
  text: { primary: "#0F172A", secondary: "#64748B", disabled: "#94A3B8" },
  divider: "#E2E8F0",
  surface: {
    muted:  "#F8FAFC",
    subtle: "#F1F5F9",
    border: "#E2E8F0",
    hover:  "#F8FAFC",
  },
  tint: {
    success: "#ECFDF5",
    successBorder: "#A7F3D0",
    info:    "#EFF6FF",
    infoBorder: "#BFDBFE",
    danger:  "#FEE2E2",
    warning: "#FFFBEB",
    teal:    "#CCFBF1",
    violet:  "#F5F3FF",
  },
};

const DARK = {
  mode: "dark",
  primary:   { main: "#3B82F6", dark: "#2563EB", light: "#60A5FA", contrastText: "#fff" },
  secondary: { main: "#14B8A6", dark: "#0D9488", light: "#2DD4BF", contrastText: "#fff" },
  success:   { main: "#10B981", light: "#064E3B", dark: "#34D399", contrastText: "#fff" },
  warning:   { main: "#F59E0B", light: "#451A03", dark: "#FBBF24", contrastText: "#fff" },
  error:     { main: "#EF4444", light: "#7F1D1D", dark: "#F87171", contrastText: "#fff" },
  info:      { main: "#38BDF8", light: "#0C4A6E", dark: "#7DD3FC", contrastText: "#fff" },
  background: { default: "#0B1220", paper: "#121A2A" },
  text: { primary: "#F1F5F9", secondary: "#94A3B8", disabled: "#64748B" },
  divider: "#1E293B",
  surface: {
    muted:  "#0F172A",
    subtle: "#1E293B",
    border: "#1E293B",
    hover:  "#1E293B",
  },
  tint: {
    success: "rgba(16, 185, 129, 0.12)",
    successBorder: "rgba(16, 185, 129, 0.30)",
    info:    "rgba(59, 130, 246, 0.12)",
    infoBorder: "rgba(59, 130, 246, 0.30)",
    danger:  "rgba(239, 68, 68, 0.15)",
    warning: "rgba(245, 158, 11, 0.12)",
    teal:    "rgba(20, 184, 166, 0.15)",
    violet:  "rgba(139, 92, 246, 0.15)",
  },
};

export default function createAppTheme(mode = "light") {
  const palette = mode === "dark" ? DARK : LIGHT;

  return createTheme({
    palette,
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`,
      h1: { fontWeight: 700, letterSpacing: "-0.02em" },
      h2: { fontWeight: 700, letterSpacing: "-0.02em" },
      h3: { fontWeight: 700, letterSpacing: "-0.02em" },
      h4: { fontWeight: 700, letterSpacing: "-0.01em" },
      h5: { fontWeight: 600, letterSpacing: "-0.01em" },
      h6: { fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600 },
      body2: { color: palette.text.secondary },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: "none",
            border: `1px solid ${palette.surface.border}`,
            boxShadow: mode === "dark"
              ? "0 1px 2px 0 rgba(0, 0, 0, 0.30)"
              : "0 1px 2px 0 rgba(15, 23, 42, 0.04)",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            border: `1px solid ${palette.surface.border}`,
            boxShadow: mode === "dark"
              ? "0 1px 2px 0 rgba(0, 0, 0, 0.30)"
              : "0 1px 2px 0 rgba(15, 23, 42, 0.04)",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 8, boxShadow: "none" },
          containedPrimary: {
            "&:hover": { boxShadow: "0 4px 12px rgba(37, 99, 235, 0.25)" },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: palette.background.paper,
            "& fieldset": { borderColor: palette.surface.border },
            "&:hover fieldset": { borderColor: mode === "dark" ? "#334155" : "#CBD5E1" },
            "&.Mui-focused fieldset": { borderColor: palette.primary.main, borderWidth: 1 },
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: mode === "dark" ? "#1E293B" : "#0F172A",
            color: "#fff",
            fontSize: 12,
            fontWeight: 500,
            padding: "6px 10px",
          },
        },
      },
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: palette.background.default,
            color: palette.text.primary,
            transition: "background-color 0.2s ease, color 0.2s ease",
          },
          "::-webkit-scrollbar-thumb": {
            background: mode === "dark" ? "#334155" : "#CBD5E1",
          },
          "::-webkit-scrollbar-thumb:hover": {
            background: mode === "dark" ? "#475569" : "#94A3B8",
          },
        },
      },
    },
  });
}
