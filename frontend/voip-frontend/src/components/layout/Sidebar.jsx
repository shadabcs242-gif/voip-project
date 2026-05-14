import { useEffect, useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Divider,
  Tooltip,
  IconButton,
} from "@mui/material";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import HeadsetMicRoundedIcon from "@mui/icons-material/HeadsetMicRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PhoneInTalkRoundedIcon from "@mui/icons-material/PhoneInTalkRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";

import { Link, useLocation, useNavigate } from "react-router-dom";

const DRAWER_EXPANDED = 248;
const DRAWER_COLLAPSED = 76;
const COLLAPSE_KEY = "voip:sidebar-collapsed";

const SIDEBAR_BG = "#0F172A";
const SIDEBAR_BORDER = "#1E293B";
const TEXT_MUTED = "#94A3B8";
const TEXT_DIM = "#64748B";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(COLLAPSE_KEY) === "1";
  });

  useEffect(() => {
    localStorage.setItem(COLLAPSE_KEY, collapsed ? "1" : "0");
  }, [collapsed]);

  const stored = (() => {
    try { return JSON.parse(localStorage.getItem("user")) || {}; }
    catch { return {}; }
  })();
  const username = stored.username || "Agent";
  const initial = username.charAt(0).toUpperCase();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const sections = [
    {
      label: "Workspace",
      items: [
        { text: "Dashboard",  icon: <DashboardRoundedIcon  fontSize="small" />, path: "/dashboard" },
        { text: "Call Panel", icon: <HeadsetMicRoundedIcon fontSize="small" />, path: "/call" },
      ],
    },
    {
      label: "Manage",
      items: [
        { text: "Agents",   icon: <GroupsRoundedIcon   fontSize="small" />, path: "/agents" },
        { text: "Call Log", icon: <HistoryRoundedIcon  fontSize="small" />, path: "/logs" },
        { text: "Settings", icon: <SettingsRoundedIcon fontSize="small" />, path: "/settings" },
      ],
    },
  ];

  const renderItem = (item) => {
    const active = location.pathname === item.path;

    const button = (
      <ListItemButton
        key={item.text}
        component={item.disabled ? "div" : Link}
        to={item.disabled ? undefined : item.path}
        disabled={item.disabled}
        sx={{
          position: "relative",
          borderRadius: 2,
          mb: 0.5,
          px: collapsed ? 0 : 1.5,
          py: 1,
          minHeight: 40,
          justifyContent: collapsed ? "center" : "flex-start",
          color: active ? "#fff" : TEXT_MUTED,
          backgroundColor: active ? "rgba(37, 99, 235, 0.12)" : "transparent",
          "& .MuiListItemIcon-root": {
            color: active ? "#60A5FA" : TEXT_MUTED,
            minWidth: collapsed ? 0 : 32,
            justifyContent: "center",
          },
          "&:hover": {
            backgroundColor: active ? "rgba(37, 99, 235, 0.18)" : "rgba(255,255,255,0.04)",
            color: "#fff",
            "& .MuiListItemIcon-root": { color: "#fff" },
          },
          "&.Mui-disabled": { opacity: 0.45 },
          "&::before": active ? {
            content: '""',
            position: "absolute",
            left: collapsed ? 4 : -8,
            top: 8,
            bottom: 8,
            width: 3,
            borderRadius: 2,
            backgroundColor: "#3B82F6",
          } : undefined,
        }}
      >
        <ListItemIcon>{item.icon}</ListItemIcon>
        {!collapsed && (
          <ListItemText
            primary={item.text}
            primaryTypographyProps={{ fontSize: 14, fontWeight: active ? 600 : 500 }}
          />
        )}
      </ListItemButton>
    );

    if (collapsed) {
      return (
        <Tooltip key={item.text} title={item.disabled ? `${item.text} · Coming soon` : item.text} placement="right" arrow>
          <span>{button}</span>
        </Tooltip>
      );
    }

    return item.disabled ? (
      <Tooltip key={item.text} title="Coming soon" placement="right" arrow>
        <span>{button}</span>
      </Tooltip>
    ) : button;
  };

  const drawerWidth = collapsed ? DRAWER_COLLAPSED : DRAWER_EXPANDED;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        transition: "width 0.2s ease",
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          background: SIDEBAR_BG,
          color: "#fff",
          border: "none",
          borderRight: `1px solid ${SIDEBAR_BORDER}`,
          display: "flex",
          flexDirection: "column",
          overflowX: "hidden",
          transition: "width 0.2s ease",
        },
      }}
    >
      {/* BRAND */}
      <Toolbar sx={{ px: collapsed ? 1.5 : 2.5, py: 2, minHeight: 64, position: "relative" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, width: "100%" }}>
          <Box
            sx={{
              width: 32, height: 32, borderRadius: 1.5,
              flexShrink: 0,
              background: "linear-gradient(135deg, #2563EB 0%, #0D9488 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 12px rgba(37, 99, 235, 0.35)",
            }}
          >
            <PhoneInTalkRoundedIcon sx={{ color: "#fff", fontSize: 18 }} />
          </Box>
          {!collapsed && (
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: 15, lineHeight: 1.1 }} noWrap>
                VoIP Console
              </Typography>
              <Typography sx={{ color: TEXT_DIM, fontSize: 11, letterSpacing: 0.4 }} noWrap>
                MY_TEAMS · v1.0
              </Typography>
            </Box>
          )}
        </Box>

        {/* COLLAPSE TOGGLE */}
        <Tooltip title={collapsed ? "Expand sidebar" : "Collapse sidebar"} placement="right" arrow>
          <IconButton
            size="small"
            onClick={() => setCollapsed((v) => !v)}
            sx={{
              position: "absolute",
              right: collapsed ? "50%" : 8,
              transform: collapsed ? "translate(50%, 100%)" : "none",
              bottom: collapsed ? 0 : "auto",
              top: collapsed ? "auto" : "50%",
              translate: collapsed ? "" : "0 -50%",
              width: 22, height: 22,
              bgcolor: "rgba(255,255,255,0.05)",
              color: TEXT_MUTED,
              border: `1px solid ${SIDEBAR_BORDER}`,
              "&:hover": { bgcolor: "rgba(255,255,255,0.10)", color: "#fff" },
            }}
          >
            {collapsed ? <ChevronRightRoundedIcon sx={{ fontSize: 14 }} /> : <ChevronLeftRoundedIcon sx={{ fontSize: 14 }} />}
          </IconButton>
        </Tooltip>
      </Toolbar>

      <Divider sx={{ borderColor: SIDEBAR_BORDER }} />

      {/* NAV */}
      <Box sx={{ px: collapsed ? 1.25 : 2, py: 2, flexGrow: 1, overflowY: "auto", overflowX: "hidden" }}>
        {sections.map((section) => (
          <Box key={section.label} sx={{ mb: 2.5 }}>
            {!collapsed ? (
              <Typography
                sx={{
                  px: 1.5, mb: 1,
                  color: TEXT_DIM,
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}
              >
                {section.label}
              </Typography>
            ) : (
              <Box sx={{ height: 12, mb: 0.5, display: "flex", justifyContent: "center" }}>
                <Box sx={{ width: 20, height: 2, borderRadius: 99, bgcolor: SIDEBAR_BORDER }} />
              </Box>
            )}
            <List sx={{ p: 0 }}>{section.items.map(renderItem)}</List>
          </Box>
        ))}
      </Box>

      {/* USER CARD + LOGOUT */}
      <Box sx={{ p: collapsed ? 1.25 : 2, borderTop: `1px solid ${SIDEBAR_BORDER}` }}>
        {!collapsed ? (
          <Box
            sx={{
              display: "flex", alignItems: "center", gap: 1.25,
              p: 1.25, mb: 1,
              borderRadius: 2,
              backgroundColor: "rgba(255,255,255,0.03)",
              border: `1px solid ${SIDEBAR_BORDER}`,
            }}
          >
            <Box sx={{ position: "relative" }}>
              <Avatar sx={{ width: 36, height: 36, bgcolor: "#2563EB", fontSize: 14, fontWeight: 700 }}>
                {initial}
              </Avatar>
              <Box
                sx={{
                  position: "absolute", bottom: -2, right: -2,
                  width: 11, height: 11, borderRadius: "50%",
                  bgcolor: "#10B981",
                  border: `2px solid ${SIDEBAR_BG}`,
                }}
              />
            </Box>
            <Box sx={{ minWidth: 0, flexGrow: 1 }}>
              <Typography sx={{ color: "#fff", fontSize: 13, fontWeight: 600, lineHeight: 1.2 }} noWrap>
                {username}
              </Typography>
              <Typography sx={{ color: TEXT_DIM, fontSize: 11 }} noWrap>
                Online · ext 1001
              </Typography>
            </Box>
          </Box>
        ) : (
          <Tooltip title={`${username} · Online`} placement="right" arrow>
            <Box sx={{ position: "relative", display: "flex", justifyContent: "center", mb: 1 }}>
              <Avatar sx={{ width: 36, height: 36, bgcolor: "#2563EB", fontSize: 14, fontWeight: 700 }}>
                {initial}
              </Avatar>
              <Box
                sx={{
                  position: "absolute", bottom: -2, right: "calc(50% - 18px)",
                  width: 11, height: 11, borderRadius: "50%",
                  bgcolor: "#10B981",
                  border: `2px solid ${SIDEBAR_BG}`,
                }}
              />
            </Box>
          </Tooltip>
        )}

        <Tooltip title={collapsed ? "Sign out" : ""} placement="right" arrow>
          <ListItemButton
            onClick={logout}
            sx={{
              borderRadius: 2,
              px: collapsed ? 0 : 1.5,
              py: 1,
              minHeight: 40,
              justifyContent: collapsed ? "center" : "flex-start",
              color: TEXT_MUTED,
              "& .MuiListItemIcon-root": {
                color: TEXT_MUTED,
                minWidth: collapsed ? 0 : 32,
                justifyContent: "center",
              },
              "&:hover": {
                backgroundColor: "rgba(239, 68, 68, 0.10)",
                color: "#FCA5A5",
                "& .MuiListItemIcon-root": { color: "#FCA5A5" },
              },
            }}
          >
            <ListItemIcon><LogoutRoundedIcon fontSize="small" /></ListItemIcon>
            {!collapsed && (
              <ListItemText
                primary="Sign out"
                primaryTypographyProps={{ fontSize: 13, fontWeight: 500 }}
              />
            )}
          </ListItemButton>
        </Tooltip>
      </Box>
    </Drawer>
  );
}
