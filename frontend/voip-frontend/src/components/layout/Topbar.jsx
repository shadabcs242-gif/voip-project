import { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Badge,
  IconButton,
  Tooltip,
  Divider,
} from "@mui/material";
import { useLocation } from "react-router-dom";

import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import KeyboardCommandKeyRoundedIcon from "@mui/icons-material/KeyboardCommandKeyRounded";
import PhoneCallbackRoundedIcon from "@mui/icons-material/PhoneCallbackRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";

import CommandPalette from "../common/CommandPalette";
import NotificationsMenu from "../common/NotificationsMenu";
import ProfileMenu from "../common/ProfileMenu";
import { useCall } from "../../context/CallContext";
import { useColorMode } from "../../context/ColorModeContext";

const TITLES = {
  "/dashboard": { title: "Dashboard",    crumb: "Overview" },
  "/call":      { title: "Call Panel",   crumb: "Live" },
  "/logs":      { title: "Call History", crumb: "Activity log" },
  "/settings":  { title: "Settings",     crumb: "Preferences" },
  "/agents":    { title: "Agents",       crumb: "Team" },
};

export default function Topbar() {
  const { pathname } = useLocation();
  const { title, crumb } = TITLES[pathname] || { title: "Console", crumb: "" };

  const stored = (() => {
    try { return JSON.parse(localStorage.getItem("user")) || {}; }
    catch { return {}; }
  })();
  const username = stored.username || "Agent";
  const initial = username.charAt(0).toUpperCase();

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [notifAnchor, setNotifAnchor] = useState(null);
  const [profileAnchor, setProfileAnchor] = useState(null);
  const { triggerIncomingCall } = useCall();
  const { mode, toggle: toggleMode } = useColorMode();

  useEffect(() => {
    const onKey = (e) => {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      const meta = isMac ? e.metaKey : e.ctrlKey;
      if (meta && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Toolbar sx={{ minHeight: 64, px: 3, gap: 2 }}>

          {/* LEFT - TITLE + BREADCRUMB */}
          <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 180 }}>
            <Typography sx={{ fontSize: 17, fontWeight: 700, color: "text.primary", lineHeight: 1.2 }}>
              {title}
            </Typography>
            {crumb && (
              <Typography sx={{ fontSize: 12, color: "text.secondary", lineHeight: 1.2 }}>
                {crumb}
              </Typography>
            )}
          </Box>

          {/* CENTER - SEARCH TRIGGER */}
          <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
            <Box
              role="button"
              onClick={() => setPaletteOpen(true)}
              sx={(t) => ({
                display: "flex",
                alignItems: "center",
                gap: 1,
                px: 1.5,
                height: 38,
                maxWidth: 480,
                width: "100%",
                borderRadius: 2,
                border: 1,
                borderColor: "divider",
                bgcolor: "surface.muted",
                cursor: "pointer",
                transition: "all 0.15s",
                "&:hover": {
                  bgcolor: "background.paper",
                  borderColor: t.palette.mode === "dark" ? "#334155" : "#CBD5E1",
                  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)",
                },
              })}
            >
              <SearchRoundedIcon sx={{ color: "text.disabled", fontSize: 18 }} />
              <Typography sx={{ flex: 1, fontSize: 14, color: "text.disabled" }}>
                Search agents, calls, extensions…
              </Typography>
              <Box
                sx={{
                  display: "flex", alignItems: "center", gap: 0.25,
                  px: 0.75, py: 0.25,
                  fontSize: 11, fontWeight: 600,
                  color: "text.secondary",
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 1,
                  bgcolor: "background.paper",
                }}
              >
                <KeyboardCommandKeyRoundedIcon sx={{ fontSize: 12 }} />K
              </Box>
            </Box>
          </Box>

          {/* RIGHT - ACTIONS */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>

            {/* STATUS PILL */}
            <Box
              sx={{
                display: "flex", alignItems: "center", gap: 0.75,
                fontSize: 12, fontWeight: 600,
                px: 1.25, py: 0.5,
                borderRadius: 99,
                bgcolor: "tint.success",
                color: "success.dark",
                border: 1,
                borderColor: "tint.successBorder",
              }}
            >
              <Box
                sx={{
                  width: 7, height: 7, borderRadius: "50%", bgcolor: "success.main",
                  boxShadow: "0 0 0 3px rgba(16, 185, 129, 0.20)",
                }}
              />
              Online
            </Box>

            <Tooltip title="Simulate incoming call (demo)" arrow>
              <IconButton
                size="small"
                onClick={() => triggerIncomingCall()}
                sx={{
                  color: "text.secondary",
                  "&:hover": { color: "success.main", bgcolor: "tint.success" },
                }}
              >
                <PhoneCallbackRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"} arrow>
              <IconButton
                size="small"
                onClick={toggleMode}
                sx={{ color: "text.secondary" }}
              >
                {mode === "dark"
                  ? <LightModeRoundedIcon fontSize="small" />
                  : <DarkModeRoundedIcon fontSize="small" />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Help" arrow>
              <IconButton size="small" sx={{ color: "text.secondary" }}>
                <HelpOutlineRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="Notifications" arrow>
              <IconButton
                size="small"
                sx={{ color: "text.secondary" }}
                onClick={(e) => setNotifAnchor(e.currentTarget)}
              >
                <Badge color="error" variant="dot" overlap="circular">
                  <NotificationsNoneRoundedIcon fontSize="small" />
                </Badge>
              </IconButton>
            </Tooltip>

            <Divider orientation="vertical" flexItem sx={{ mx: 0.5, my: 1.5 }} />

            {/* USER */}
            <Box
              role="button"
              onClick={(e) => setProfileAnchor(e.currentTarget)}
              sx={{
                display: "flex", alignItems: "center", gap: 1, pr: 0.5, pl: 0.5, py: 0.5,
                borderRadius: 1.5,
                cursor: "pointer",
                "&:hover": { bgcolor: "surface.muted" },
              }}
            >
              <Box sx={{ textAlign: "right", display: { xs: "none", sm: "block" } }}>
                <Typography sx={{ fontSize: 13, fontWeight: 600, lineHeight: 1.1, color: "text.primary" }}>
                  {username}
                </Typography>
                <Typography sx={{ fontSize: 11, color: "text.secondary", lineHeight: 1.1 }}>
                  Agent · ext 1001
                </Typography>
              </Box>
              <Avatar sx={{ width: 34, height: 34, bgcolor: "primary.main", fontSize: 13, fontWeight: 700 }}>
                {initial}
              </Avatar>
            </Box>

          </Box>
        </Toolbar>
      </AppBar>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <NotificationsMenu
        anchorEl={notifAnchor}
        open={Boolean(notifAnchor)}
        onClose={() => setNotifAnchor(null)}
      />
      <ProfileMenu
        anchorEl={profileAnchor}
        open={Boolean(profileAnchor)}
        onClose={() => setProfileAnchor(null)}
      />
    </>
  );
}
