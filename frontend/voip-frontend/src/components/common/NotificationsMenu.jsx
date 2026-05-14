import { useState } from "react";
import {
  Menu,
  Box,
  Typography,
  Divider,
  Button,
  IconButton,
  Tooltip,
} from "@mui/material";

import CallReceivedRoundedIcon from "@mui/icons-material/CallReceivedRounded";
import CallMissedRoundedIcon from "@mui/icons-material/CallMissedRounded";
import VoicemailRoundedIcon from "@mui/icons-material/VoicemailRounded";
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import DoneAllRoundedIcon from "@mui/icons-material/DoneAllRounded";
import NotificationsOffRoundedIcon from "@mui/icons-material/NotificationsOffRounded";

const INITIAL = [
  {
    id: 1,
    type: "missed",
    title: "Missed call from Alice Carter",
    body: "+1 (415) 555-2841 · tried to reach you twice",
    time: "2m ago",
    unread: true,
    icon: <CallMissedRoundedIcon fontSize="small" />,
    accent: "#EF4444",
    bg: "#FEE2E2",
  },
  {
    id: 2,
    type: "voicemail",
    title: "New voicemail from Bob Smith",
    body: "Duration 0:42 · ext 1003",
    time: "14m ago",
    unread: true,
    icon: <VoicemailRoundedIcon fontSize="small" />,
    accent: "#0D9488",
    bg: "#CCFBF1",
  },
  {
    id: 3,
    type: "agent",
    title: "Diana Lee joined the team",
    body: "Added as agent · ext 1008",
    time: "1h ago",
    unread: false,
    icon: <PersonAddAlt1RoundedIcon fontSize="small" />,
    accent: "#2563EB",
    bg: "#DBEAFE",
  },
  {
    id: 4,
    type: "inbound",
    title: "Inbound call resolved",
    body: "Charlie Owens · duration 3:48",
    time: "3h ago",
    unread: false,
    icon: <CallReceivedRoundedIcon fontSize="small" />,
    accent: "#10B981",
    bg: "#D1FAE5",
  },
];

export default function NotificationsMenu({ anchorEl, open, onClose }) {
  const [items, setItems] = useState(INITIAL);
  const unreadCount = items.filter((i) => i.unread).length;

  const markAllRead = () => setItems((xs) => xs.map((x) => ({ ...x, unread: false })));
  const markOneRead = (id) => setItems((xs) => xs.map((x) => x.id === id ? { ...x, unread: false } : x));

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
            width: 380,
            borderRadius: 2.5,
            border: 1, borderColor: "divider",
            boxShadow: "0 12px 40px rgba(15, 23, 42, 0.12)",
            overflow: "hidden",
          },
        },
      }}
      MenuListProps={{ sx: { p: 0 } }}
    >
      {/* HEADER */}
      <Box
        sx={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          px: 2, py: 1.5,
          borderBottom: 1, borderColor: "divider",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography sx={{ fontSize: 14, fontWeight: 700, color: "text.primary" }}>
            Notifications
          </Typography>
          {unreadCount > 0 && (
            <Box
              sx={{
                px: 0.75, py: 0.1,
                fontSize: 10.5, fontWeight: 700,
                bgcolor: "tint.info", color: "primary.dark",
                borderRadius: 99,
                border: 1, borderColor: "tint.infoBorder",
              }}
            >
              {unreadCount} new
            </Box>
          )}
        </Box>

        <Box sx={{ display: "flex", gap: 0.25 }}>
          <Tooltip title="Mark all as read" arrow>
            <span>
              <IconButton
                size="small"
                disabled={unreadCount === 0}
                onClick={markAllRead}
                sx={{ color: "text.secondary" }}
              >
                <DoneAllRoundedIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
          <Tooltip title="Notification settings" arrow>
            <IconButton size="small" sx={{ color: "text.secondary" }}>
              <SettingsRoundedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* LIST */}
      <Box sx={{ maxHeight: 380, overflowY: "auto" }}>
        {items.length === 0 ? (
          <Box sx={{ p: 5, textAlign: "center", color: "text.disabled" }}>
            <NotificationsOffRoundedIcon sx={{ fontSize: 32, color: "text.disabled", mb: 1 }} />
            <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "text.secondary" }}>
              You're all caught up
            </Typography>
            <Typography sx={{ fontSize: 12, mt: 0.25 }}>
              No new notifications
            </Typography>
          </Box>
        ) : (
          items.map((n, i) => (
            <Box
              key={n.id}
              onClick={() => markOneRead(n.id)}
              sx={{
                display: "flex", alignItems: "flex-start", gap: 1.5,
                px: 2, py: 1.5,
                cursor: "pointer",
                position: "relative",
                borderBottom: i === items.length - 1 ? 0 : 1, borderColor: "divider",
                bgcolor: n.unread ? "rgba(37, 99, 235, 0.03)" : "transparent",
                "&:hover": { bgcolor: "surface.subtle" },
              }}
            >
              {n.unread && (
                <Box
                  sx={{
                    position: "absolute", left: 6, top: "50%", transform: "translateY(-50%)",
                    width: 6, height: 6, borderRadius: "50%",
                    bgcolor: "primary.main",
                  }}
                />
              )}
              <Box
                sx={{
                  width: 36, height: 36, borderRadius: 1.5,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  bgcolor: n.bg, color: n.accent,
                  flexShrink: 0,
                }}
              >
                {n.icon}
              </Box>
              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography sx={{ fontSize: 13, fontWeight: n.unread ? 600 : 500, color: "text.primary", lineHeight: 1.3 }}>
                  {n.title}
                </Typography>
                <Typography sx={{ fontSize: 11.5, color: "text.secondary", mt: 0.25, lineHeight: 1.4 }} noWrap>
                  {n.body}
                </Typography>
                <Typography sx={{ fontSize: 10.5, color: "text.disabled", mt: 0.5, fontWeight: 500 }}>
                  {n.time}
                </Typography>
              </Box>
            </Box>
          ))
        )}
      </Box>

      <Divider />

      {/* FOOTER */}
      <Box sx={{ p: 1.25, bgcolor: "surface.muted" }}>
        <Button
          fullWidth
          size="small"
          sx={{
            fontSize: 12.5, fontWeight: 600,
            color: "primary.dark",
            "&:hover": { bgcolor: "tint.info" },
          }}
          onClick={onClose}
        >
          View all activity
        </Button>
      </Box>
    </Menu>
  );
}
