import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, IconButton, Avatar, Tooltip, Slide } from "@mui/material";

import CallRoundedIcon from "@mui/icons-material/CallRounded";
import CallEndRoundedIcon from "@mui/icons-material/CallEndRounded";
import VolumeOffRoundedIcon from "@mui/icons-material/VolumeOffRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import PhoneInTalkRoundedIcon from "@mui/icons-material/PhoneInTalkRounded";

import { useCall } from "../../context/CallContext";

export default function IncomingCallToast() {
  const { incoming, dismiss } = useCall();
  const navigate = useNavigate();
  const [muted, setMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!incoming) return;
    setMuted(false);
    setElapsed(0);
    const id = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [incoming]);

  const accept = () => {
    dismiss();
    navigate("/call");
  };

  const open = Boolean(incoming);

  return (
    <Slide direction="left" in={open} mountOnEnter unmountOnExit>
      <Box
        sx={{
          position: "fixed",
          right: 24,
          bottom: 24,
          zIndex: 2000,
          width: 360,
          borderRadius: 3,
          overflow: "hidden",
          color: "#fff",
          background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)",
          boxShadow: "0 24px 60px rgba(15, 23, 42, 0.45)",
          border: "1px solid rgba(96, 165, 250, 0.25)",
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            px: 2, py: 1.25,
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            bgcolor: "rgba(255,255,255,0.02)",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: 22, height: 22, borderRadius: "50%",
                bgcolor: "rgba(16, 185, 129, 0.18)",
                color: "#34D399",
                display: "flex", alignItems: "center", justifyContent: "center",
                animation: "ringPulse 1.2s ease-in-out infinite",
                "@keyframes ringPulse": {
                  "0%, 100%": { boxShadow: "0 0 0 0 rgba(16, 185, 129, 0.40)" },
                  "50%":      { boxShadow: "0 0 0 8px rgba(16, 185, 129, 0)" },
                },
              }}
            >
              <PhoneInTalkRoundedIcon sx={{ fontSize: 13 }} />
            </Box>
            <Typography sx={{ fontSize: 11.5, fontWeight: 700, letterSpacing: 0.6, textTransform: "uppercase", color: "#94A3B8" }}>
              Incoming call
            </Typography>
            <Typography className="tabular" sx={{ fontSize: 11.5, color: "#64748B", ml: 0.5 }}>
              · {String(Math.floor(elapsed / 60)).padStart(2, "0")}:{String(elapsed % 60).padStart(2, "0")}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 0.25 }}>
            <Tooltip title={muted ? "Ringtone muted" : "Mute ringtone"} arrow>
              <IconButton
                size="small"
                onClick={() => setMuted((v) => !v)}
                sx={{
                  color: muted ? "#FCA5A5" : "#94A3B8",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.06)", color: "#fff" },
                }}
              >
                <VolumeOffRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Dismiss" arrow>
              <IconButton
                size="small"
                onClick={dismiss}
                sx={{
                  color: "#94A3B8",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.06)", color: "#fff" },
                }}
              >
                <CloseRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* BODY */}
        <Box sx={{ p: 2.5, display: "flex", alignItems: "center", gap: 2 }}>
          <Box sx={{ position: "relative" }}>
            <Avatar
              sx={{
                width: 56, height: 56,
                bgcolor: "#2563EB", fontSize: 20, fontWeight: 700,
                border: "2px solid rgba(255, 255, 255, 0.10)",
              }}
            >
              {incoming?.name?.charAt(0).toUpperCase() || "?"}
            </Avatar>
            <Box
              sx={{
                position: "absolute", inset: -4,
                borderRadius: "50%",
                border: "2px solid rgba(96, 165, 250, 0.50)",
                animation: "ringExpand 1.6s ease-out infinite",
                "@keyframes ringExpand": {
                  "0%":   { transform: "scale(1)",    opacity: 0.8 },
                  "100%": { transform: "scale(1.4)",  opacity: 0   },
                },
                pointerEvents: "none",
              }}
            />
          </Box>

          <Box sx={{ minWidth: 0, flexGrow: 1 }}>
            <Typography sx={{ fontSize: 16, fontWeight: 700, color: "#fff" }} noWrap>
              {incoming?.name || "Unknown caller"}
            </Typography>
            <Typography className="tabular" sx={{ fontSize: 12.5, color: "#CBD5E1", mt: 0.25 }} noWrap>
              {incoming?.number}
            </Typography>
            <Typography sx={{ fontSize: 11.5, color: "#94A3B8", mt: 0.25 }} noWrap>
              ext {incoming?.ext} · Inbound · HD audio
            </Typography>
          </Box>
        </Box>

        {/* ACTIONS */}
        <Box sx={{ display: "flex", gap: 1.5, px: 2.5, pb: 2.5 }}>
          <Box
            onClick={dismiss}
            role="button"
            sx={{
              flex: 1,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 1,
              py: 1.25,
              borderRadius: 2,
              cursor: "pointer",
              fontSize: 13.5, fontWeight: 600,
              color: "#fff",
              background: "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
              boxShadow: "0 6px 18px rgba(239, 68, 68, 0.30)",
              transition: "all 0.12s",
              "&:hover": {
                background: "linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)",
                transform: "translateY(-1px)",
                boxShadow: "0 8px 22px rgba(239, 68, 68, 0.40)",
              },
            }}
          >
            <CallEndRoundedIcon sx={{ fontSize: 18 }} />
            Decline
          </Box>
          <Box
            onClick={accept}
            role="button"
            sx={{
              flex: 1,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 1,
              py: 1.25,
              borderRadius: 2,
              cursor: "pointer",
              fontSize: 13.5, fontWeight: 600,
              color: "#fff",
              background: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
              boxShadow: "0 6px 18px rgba(16, 185, 129, 0.30)",
              transition: "all 0.12s",
              "&:hover": {
                background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
                transform: "translateY(-1px)",
                boxShadow: "0 8px 22px rgba(16, 185, 129, 0.40)",
              },
            }}
          >
            <CallRoundedIcon sx={{ fontSize: 18 }} />
            Accept
          </Box>
        </Box>
      </Box>
    </Slide>
  );
}
