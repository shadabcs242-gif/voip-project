import {
  Menu,
  Box,
  Typography,
  Avatar,
  Divider,
  MenuItem,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import HelpOutlineRoundedIcon from "@mui/icons-material/HelpOutlineRounded";
import KeyboardCommandKeyRoundedIcon from "@mui/icons-material/KeyboardCommandKeyRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

import { useColorMode } from "../../context/ColorModeContext";

export default function ProfileMenu({ anchorEl, open, onClose }) {
  const navigate = useNavigate();
  const { mode, toggle } = useColorMode();

  const stored = (() => {
    try { return JSON.parse(localStorage.getItem("user")) || {}; }
    catch { return {}; }
  })();
  const username = stored.username || "Agent";
  const initial = username.charAt(0).toUpperCase();

  const go = (path) => () => { navigate(path); onClose(); };

  const signOut = () => {
    localStorage.removeItem("user");
    onClose();
    navigate("/");
  };

  const itemSx = {
    fontSize: 13,
    py: 1,
    px: 1.5,
    gap: 1.5,
    "& .MuiSvgIcon-root": { fontSize: 18, color: "text.secondary" },
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
      slotProps={{
        paper: {
          sx: {
            mt: 1,
            width: 260,
            borderRadius: 2.5,
            border: 1,
            borderColor: "divider",
            boxShadow: "0 12px 40px rgba(15, 23, 42, 0.14)",
            overflow: "hidden",
          },
        },
      }}
      MenuListProps={{ sx: { p: 0 } }}
    >
      {/* HEADER */}
      <Box sx={{ p: 2, display: "flex", alignItems: "center", gap: 1.5, borderBottom: 1, borderColor: "divider" }}>
        <Box sx={{ position: "relative" }}>
          <Avatar sx={{ width: 40, height: 40, bgcolor: "primary.main", fontSize: 15, fontWeight: 700 }}>
            {initial}
          </Avatar>
          <Box
            sx={{
              position: "absolute", bottom: -2, right: -2,
              width: 12, height: 12, borderRadius: "50%",
              bgcolor: "success.main",
              border: 2, borderColor: "background.paper",
            }}
          />
        </Box>
        <Box sx={{ minWidth: 0, flexGrow: 1 }}>
          <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: "text.primary" }} noWrap>
            {username}
          </Typography>
          <Typography sx={{ fontSize: 11.5, color: "text.secondary" }} noWrap>
            {username}@my-teams.io
          </Typography>
        </Box>
      </Box>

      {/* PRIMARY ITEMS */}
      <Box sx={{ py: 0.5 }}>
        <MenuItem onClick={go("/settings")} sx={itemSx}>
          <PersonRoundedIcon />
          My profile
        </MenuItem>
        <MenuItem onClick={go("/settings")} sx={itemSx}>
          <SettingsRoundedIcon />
          Settings
        </MenuItem>
      </Box>

      <Divider />

      {/* SECONDARY */}
      <Box sx={{ py: 0.5 }}>
        <MenuItem onClick={() => { toggle(); }} sx={itemSx}>
          {mode === "dark" ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
          <Box sx={{ flexGrow: 1 }}>
            {mode === "dark" ? "Light mode" : "Dark mode"}
          </Box>
          <Typography sx={{ fontSize: 11, color: "text.disabled" }}>
            {mode === "dark" ? "On" : "Off"}
          </Typography>
        </MenuItem>
        <MenuItem onClick={onClose} sx={itemSx}>
          <KeyboardCommandKeyRoundedIcon />
          <Box sx={{ flexGrow: 1 }}>Command palette</Box>
          <Box
            sx={{
              fontSize: 10.5, fontWeight: 600, color: "text.secondary",
              border: 1, borderColor: "divider",
              borderRadius: 0.75, px: 0.5, py: 0.1,
              bgcolor: "surface.muted",
            }}
          >
            ⌘K
          </Box>
        </MenuItem>
        <MenuItem onClick={onClose} sx={itemSx}>
          <HelpOutlineRoundedIcon />
          Help & support
        </MenuItem>
      </Box>

      <Divider />

      {/* SIGN OUT */}
      <Box sx={{ py: 0.5 }}>
        <MenuItem
          onClick={signOut}
          sx={{
            ...itemSx,
            color: "error.main",
            "& .MuiSvgIcon-root": { color: "error.main" },
            "&:hover": { bgcolor: "tint.danger" },
          }}
        >
          <LogoutRoundedIcon />
          Sign out
        </MenuItem>
      </Box>
    </Menu>
  );
}
