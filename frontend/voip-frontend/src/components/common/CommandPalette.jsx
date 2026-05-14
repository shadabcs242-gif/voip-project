import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  Box,
  InputBase,
  Typography,
  Divider,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import HeadsetMicRoundedIcon from "@mui/icons-material/HeadsetMicRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PhoneCallbackRoundedIcon from "@mui/icons-material/PhoneCallbackRounded";

import { useCall } from "../../context/CallContext";
import KeyboardReturnRoundedIcon from "@mui/icons-material/KeyboardReturnRounded";
import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import KeyboardCommandKeyRoundedIcon from "@mui/icons-material/KeyboardCommandKeyRounded";

export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate();
  const { triggerIncomingCall } = useCall();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);

  const commands = useMemo(() => [
    { group: "Navigation", id: "go-dashboard", label: "Go to Dashboard",   hint: "Overview",     icon: <DashboardRoundedIcon  fontSize="small" />, run: () => navigate("/dashboard") },
    { group: "Navigation", id: "go-call",      label: "Open Call Panel",   hint: "Dial pad",     icon: <HeadsetMicRoundedIcon fontSize="small" />, run: () => navigate("/call") },
    { group: "Navigation", id: "go-agents",    label: "View Agents",       hint: "Team",         icon: <GroupsRoundedIcon     fontSize="small" />, run: () => navigate("/agents") },
    { group: "Navigation", id: "go-logs",      label: "View Call History", hint: "Past calls",   icon: <HistoryRoundedIcon    fontSize="small" />, run: () => navigate("/logs") },
    { group: "Navigation", id: "go-settings",  label: "Open Settings",     hint: "Preferences",  icon: <SettingsRoundedIcon   fontSize="small" />, run: () => navigate("/settings") },

    { group: "Actions",    id: "new-call",     label: "Place a new call",  hint: "Dial pad",                  icon: <CallRoundedIcon          fontSize="small" />, run: () => navigate("/call") },
    { group: "Actions",    id: "sim-incoming", label: "Simulate incoming call", hint: "Demo · ringer toast", icon: <PhoneCallbackRoundedIcon fontSize="small" />, run: () => triggerIncomingCall() },
    { group: "Actions",    id: "find-agent",   label: "Find an agent",     hint: "Directory",                 icon: <GroupsRoundedIcon        fontSize="small" />, run: () => navigate("/agents") },

    { group: "Account",    id: "sign-out",     label: "Sign out",          hint: "End session",  icon: <LogoutRoundedIcon     fontSize="small" />, run: () => {
      localStorage.removeItem("user");
      navigate("/");
    }},
  ], [navigate, triggerIncomingCall]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [query, commands]);

  const grouped = useMemo(() => {
    const map = new Map();
    filtered.forEach((c) => {
      if (!map.has(c.group)) map.set(c.group, []);
      map.get(c.group).push(c);
    });
    return Array.from(map.entries());
  }, [filtered]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => { setActive(0); }, [query]);

  const run = (cmd) => {
    cmd.run();
    onClose();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cmd = filtered[active];
      if (cmd) run(cmd);
    }
  };

  let idx = -1;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: "hidden",
          border: 1, borderColor: "divider",
          boxShadow: "0 20px 60px rgba(15, 23, 42, 0.20)",
          mt: -10,
        },
      }}
      BackdropProps={{ sx: { backdropFilter: "blur(4px)", backgroundColor: "rgba(15, 23, 42, 0.35)" } }}
    >
      {/* SEARCH INPUT */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 2.5, py: 1.75, borderBottom: 1, borderColor: "divider" }}>
        <SearchRoundedIcon sx={{ color: "text.disabled", fontSize: 20 }} />
        <InputBase
          inputRef={inputRef}
          fullWidth
          autoFocus
          placeholder="Search pages, actions, agents…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          sx={{ fontSize: 15, "& input::placeholder": { color: "text.disabled", opacity: 1 } }}
        />
        <Box
          sx={{
            fontSize: 11, fontWeight: 600,
            color: "text.secondary",
            border: 1, borderColor: "divider",
            borderRadius: 1,
            px: 0.75, py: 0.25,
            bgcolor: "surface.muted",
          }}
        >
          ESC
        </Box>
      </Box>

      {/* RESULTS */}
      <Box sx={{ maxHeight: 360, overflowY: "auto", py: 1 }}>
        {grouped.length === 0 ? (
          <Box sx={{ p: 5, textAlign: "center" }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: "text.secondary" }}>
              No results for “{query}”
            </Typography>
            <Typography sx={{ fontSize: 12.5, color: "text.disabled", mt: 0.5 }}>
              Try a different query.
            </Typography>
          </Box>
        ) : (
          grouped.map(([group, items]) => (
            <Box key={group} sx={{ mb: 1 }}>
              <Typography
                sx={{
                  px: 2.5, py: 0.75,
                  fontSize: 10.5, fontWeight: 700,
                  color: "text.disabled",
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}
              >
                {group}
              </Typography>
              {items.map((cmd) => {
                idx += 1;
                const isActive = idx === active;
                return (
                  <Box
                    key={cmd.id}
                    onMouseEnter={() => setActive(items.findIndex((x) => x.id === cmd.id) + (idx - items.findIndex((x) => x.id === cmd.id)))}
                    onClick={() => run(cmd)}
                    sx={{
                      display: "flex", alignItems: "center", gap: 1.5,
                      mx: 1, px: 1.5, py: 1,
                      borderRadius: 1.5,
                      cursor: "pointer",
                      bgcolor: isActive ? "tint.info" : "transparent",
                      color: isActive ? "primary.dark" : "text.primary",
                      "& .cmd-icon": { color: isActive ? "primary.main" : "text.secondary" },
                    }}
                  >
                    <Box className="cmd-icon" sx={{ display: "flex" }}>{cmd.icon}</Box>
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Typography sx={{ fontSize: 14, fontWeight: 600 }} noWrap>
                        {cmd.label}
                      </Typography>
                      <Typography sx={{ fontSize: 11.5, color: "text.secondary" }} noWrap>
                        {cmd.hint}
                      </Typography>
                    </Box>
                    {isActive && (
                      <KeyboardReturnRoundedIcon sx={{ fontSize: 16, color: "text.disabled" }} />
                    )}
                  </Box>
                );
              })}
            </Box>
          ))
        )}
      </Box>

      <Divider />

      {/* FOOTER */}
      <Box
        sx={{
          display: "flex", alignItems: "center", gap: 2,
          px: 2.5, py: 1.25,
          fontSize: 11,
          color: "text.secondary",
          bgcolor: "surface.muted",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <KeyboardArrowUpRoundedIcon sx={{ fontSize: 14 }} />
          <KeyboardArrowDownRoundedIcon sx={{ fontSize: 14 }} />
          navigate
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <KeyboardReturnRoundedIcon sx={{ fontSize: 14 }} />
          select
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, ml: "auto" }}>
          <KeyboardCommandKeyRoundedIcon sx={{ fontSize: 12 }} />K to open
        </Box>
      </Box>
    </Dialog>
  );
}
