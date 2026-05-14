import { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  IconButton,
  Tooltip,
  Divider,
  Chip,
} from "@mui/material";

import BackspaceRoundedIcon from "@mui/icons-material/BackspaceRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import CallEndRoundedIcon from "@mui/icons-material/CallEndRounded";
import MicRoundedIcon from "@mui/icons-material/MicRounded";
import MicOffRoundedIcon from "@mui/icons-material/MicOffRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import VolumeOffRoundedIcon from "@mui/icons-material/VolumeOffRounded";
import DialpadRoundedIcon from "@mui/icons-material/DialpadRounded";
import RouterRoundedIcon from "@mui/icons-material/RouterRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import SignalCellularAltRoundedIcon from "@mui/icons-material/SignalCellularAltRounded";

import Layout from "../components/layout/Layout";

const DIAL_KEYS = [
  { num: "1", letters: ""    },
  { num: "2", letters: "ABC" },
  { num: "3", letters: "DEF" },
  { num: "4", letters: "GHI" },
  { num: "5", letters: "JKL" },
  { num: "6", letters: "MNO" },
  { num: "7", letters: "PQRS" },
  { num: "8", letters: "TUV" },
  { num: "9", letters: "WXYZ" },
  { num: "*", letters: ""    },
  { num: "0", letters: "+"   },
  { num: "#", letters: ""    },
];

const RECENT = [
  { name: "Alice Carter",  number: "+1 (415) 555-2841", time: "12:42 PM", dir: "in"  },
  { name: "Bob Smith",     number: "+1 (628) 555-0917", time: "11:08 AM", dir: "out" },
  { name: "Unknown",       number: "+44 20 7946 0991",  time: "Yesterday", dir: "in"  },
];

function formatTime(s) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

export default function Call() {
  const [number, setNumber] = useState("");
  const [inCall, setInCall] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (inCall) {
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [inCall]);

  const press = (n) => setNumber((p) => p + n);
  const backspace = () => setNumber((p) => p.slice(0, -1));

  const startCall = () => {
    if (!number) return;
    setSeconds(0);
    setInCall(true);
  };

  const endCall = () => {
    clearInterval(timerRef.current);
    setInCall(false);
    setSeconds(0);
  };

  return (
    <Layout>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3, flexWrap: "wrap", gap: 2 }}>
        <Box>
          <Typography sx={{ fontSize: 24, fontWeight: 700, color: "text.primary", letterSpacing: "-0.01em" }}>
            Call Panel
          </Typography>
          <Typography sx={{ fontSize: 14, color: "text.secondary", mt: 0.5 }}>
            Place a call or pick up where you left off.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Chip
            icon={<SignalCellularAltRoundedIcon sx={{ fontSize: 14 }} />}
            label="SIP Connected"
            size="small"
            sx={{
              bgcolor: "tint.success", color: "success.dark",
              fontWeight: 600, fontSize: 11.5,
              border: 1, borderColor: "tint.successBorder",
              "& .MuiChip-icon": { color: "success.main" },
            }}
          />
        </Box>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 420px) minmax(0, 1fr)" },
          gap: 2.5,
          alignItems: "start",
        }}
      >
        {/* LEFT: DIAL PAD */}
        <Paper sx={{ borderRadius: 2.5, p: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <DialpadRoundedIcon sx={{ color: "#2563EB", fontSize: 18 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 700, color: "text.secondary", letterSpacing: 0.5, textTransform: "uppercase" }}>
              Dial pad
            </Typography>
          </Box>

          {/* NUMBER DISPLAY */}
          <Box
            sx={{
              position: "relative",
              borderRadius: 2,
              border: 1, borderColor: "divider",
              bgcolor: "surface.muted",
              px: 2, py: 2,
              minHeight: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2.5,
            }}
          >
            <Typography
              className="tabular"
              sx={{
                fontSize: number ? 28 : 16,
                fontWeight: 600,
                color: number ? "text.primary" : "text.disabled",
                letterSpacing: number ? 1 : 0,
                textAlign: "center",
                wordBreak: "break-all",
              }}
            >
              {number || "Enter a number"}
            </Typography>
            {number && (
              <IconButton
                onClick={backspace}
                size="small"
                sx={{
                  position: "absolute",
                  right: 8,
                  color: "text.secondary",
                  "&:hover": { bgcolor: "surface.subtle", color: "text.primary" },
                }}
              >
                <BackspaceRoundedIcon fontSize="small" />
              </IconButton>
            )}
          </Box>

          {/* KEYPAD GRID */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 1.5,
            }}
          >
            {DIAL_KEYS.map((k) => (
              <Box
                key={k.num}
                onClick={() => press(k.num)}
                role="button"
                sx={{
                  cursor: "pointer",
                  userSelect: "none",
                  borderRadius: 2,
                  border: 1, borderColor: "divider",
                  bgcolor: "background.paper",
                  py: 1.5,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.12s ease",
                  "&:hover": {
                    borderColor: "primary.main",
                    bgcolor: "tint.info",
                    transform: "translateY(-1px)",
                    boxShadow: "0 4px 12px rgba(37, 99, 235, 0.10)",
                  },
                  "&:active": {
                    transform: "translateY(0)",
                    bgcolor: "tint.info",
                  },
                }}
              >
                <Typography
                  className="tabular"
                  sx={{ fontSize: 22, fontWeight: 600, color: "text.primary", lineHeight: 1 }}
                >
                  {k.num}
                </Typography>
                <Typography sx={{ fontSize: 10, fontWeight: 600, color: "text.disabled", letterSpacing: 1, mt: 0.5, minHeight: 12 }}>
                  {k.letters}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* CALL CONTROLS */}
          <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 3 }}>
            {!inCall ? (
              <Button
                onClick={startCall}
                disabled={!number}
                sx={{
                  width: 72, height: 72,
                  borderRadius: "50%",
                  minWidth: 0,
                  background: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                  color: "#fff",
                  boxShadow: "0 8px 24px rgba(16, 185, 129, 0.4)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
                    boxShadow: "0 12px 32px rgba(16, 185, 129, 0.5)",
                  },
                  "&.Mui-disabled": {
                    background: "#E2E8F0",
                    color: "text.disabled",
                    boxShadow: "none",
                  },
                }}
              >
                <CallRoundedIcon sx={{ fontSize: 30 }} />
              </Button>
            ) : (
              <>
                <Tooltip title={muted ? "Unmute" : "Mute"} arrow>
                  <IconButton
                    onClick={() => setMuted((v) => !v)}
                    sx={{
                      width: 52, height: 52,
                      border: 1, borderColor: "divider",
                      bgcolor: muted ? "tint.danger" : "background.paper",
                      color: muted ? "#DC2626" : "#475569",
                      "&:hover": { bgcolor: muted ? "#FECACA" : "#F8FAFC" },
                    }}
                  >
                    {muted ? <MicOffRoundedIcon /> : <MicRoundedIcon />}
                  </IconButton>
                </Tooltip>

                <Button
                  onClick={endCall}
                  sx={{
                    width: 72, height: 72,
                    borderRadius: "50%",
                    minWidth: 0,
                    background: "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
                    color: "#fff",
                    boxShadow: "0 8px 24px rgba(239, 68, 68, 0.4)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)",
                      boxShadow: "0 12px 32px rgba(239, 68, 68, 0.5)",
                    },
                  }}
                >
                  <CallEndRoundedIcon sx={{ fontSize: 30 }} />
                </Button>

                <Tooltip title={speaker ? "Mute speaker" : "Speaker"} arrow>
                  <IconButton
                    onClick={() => setSpeaker((v) => !v)}
                    sx={{
                      width: 52, height: 52,
                      border: 1, borderColor: "divider",
                      bgcolor: !speaker ? "tint.danger" : "background.paper",
                      color: !speaker ? "#DC2626" : "#475569",
                      "&:hover": { bgcolor: !speaker ? "#FECACA" : "#F8FAFC" },
                    }}
                  >
                    {speaker ? <VolumeUpRoundedIcon /> : <VolumeOffRoundedIcon />}
                  </IconButton>
                </Tooltip>
              </>
            )}
          </Box>
        </Paper>

        {/* RIGHT: STATUS + RECENT */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
          {/* LIVE STATUS */}
          <Paper
            sx={{
              borderRadius: 2.5,
              p: 3,
              background: inCall
                ? "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)"
                : undefined,
              bgcolor: inCall ? undefined : "background.paper",
              color: inCall ? "#fff" : "inherit",
              border: inCall ? "1px solid #1E3A8A" : undefined,
              transition: "all 0.3s",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
              <Box>
                <Typography
                  sx={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    color: inCall ? "text.disabled" : "text.secondary",
                    mb: 0.5,
                  }}
                >
                  {inCall ? "Live call" : "Call status"}
                </Typography>
                <Typography sx={{ fontSize: 20, fontWeight: 700, color: inCall ? "#fff" : "text.primary" }}>
                  {inCall ? (number || "Connected") : "Idle"}
                </Typography>
                <Typography sx={{ fontSize: 13, color: inCall ? "#CBD5E1" : "text.secondary", mt: 0.5 }}>
                  {inCall ? "Outbound · HD audio" : "Ready to place a call"}
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex", alignItems: "center", gap: 0.75,
                  px: 1, py: 0.5,
                  borderRadius: 99,
                  bgcolor: inCall ? "rgba(16, 185, 129, 0.15)" : "#F1F5F9",
                  color: inCall ? "#34D399" : "text.secondary",
                  fontSize: 11.5, fontWeight: 600,
                  border: inCall ? "1px solid rgba(16, 185, 129, 0.30)" : "1px solid #E2E8F0",
                }}
              >
                <Box
                  sx={{
                    width: 7, height: 7, borderRadius: "50%",
                    bgcolor: inCall ? "#10B981" : "text.disabled",
                    boxShadow: inCall ? "0 0 0 3px rgba(16, 185, 129, 0.25)" : "none",
                    animation: inCall ? "pulse 1.5s ease-in-out infinite" : "none",
                    "@keyframes pulse": {
                      "0%, 100%": { opacity: 1 },
                      "50%":      { opacity: 0.5 },
                    },
                  }}
                />
                {inCall ? "Live" : "Idle"}
              </Box>
            </Box>

            <Divider sx={{ borderColor: inCall ? "rgba(255,255,255,0.10)" : "#E2E8F0", my: 2 }} />

            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
              <Box>
                <Typography sx={{ fontSize: 11, color: inCall ? "text.disabled" : "text.secondary", fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase", mb: 0.5 }}>
                  Duration
                </Typography>
                <Typography className="tabular" sx={{ fontSize: 18, fontWeight: 700, color: inCall ? "#fff" : "text.primary" }}>
                  {formatTime(seconds)}
                </Typography>
              </Box>
              <Box>
                <Typography sx={{ fontSize: 11, color: inCall ? "text.disabled" : "text.secondary", fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase", mb: 0.5 }}>
                  Quality
                </Typography>
                <Typography sx={{ fontSize: 14, fontWeight: 600, color: inCall ? "#34D399" : "#10B981" }}>
                  HD · 48kHz
                </Typography>
              </Box>
              <Box>
                <Typography sx={{ fontSize: 11, color: inCall ? "text.disabled" : "text.secondary", fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase", mb: 0.5 }}>
                  Codec
                </Typography>
                <Typography sx={{ fontSize: 14, fontWeight: 600, color: inCall ? "#fff" : "text.primary" }}>
                  Opus
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* CONNECTION INFO */}
          <Paper sx={{ borderRadius: 2.5, p: 2.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <RouterRoundedIcon sx={{ fontSize: 18, color: "#0D9488" }} />
              <Typography sx={{ fontSize: 13, fontWeight: 700, color: "text.secondary", letterSpacing: 0.5, textTransform: "uppercase" }}>
                Connection
              </Typography>
            </Box>

            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 2 }}>
              {[
                { label: "SIP Server",   value: "sip.my-teams.io" },
                { label: "Extension",    value: "1001"            },
                { label: "Latency",      value: "42 ms"           },
                { label: "Packet loss",  value: "0.0%"            },
              ].map((row) => (
                <Box key={row.label}>
                  <Typography sx={{ fontSize: 11.5, color: "text.secondary", mb: 0.25 }}>
                    {row.label}
                  </Typography>
                  <Typography className="tabular" sx={{ fontSize: 13.5, fontWeight: 600, color: "text.primary" }}>
                    {row.value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>

          {/* RECENT CALLS */}
          <Paper sx={{ borderRadius: 2.5, overflow: "hidden" }}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 2.5, pb: 1.5 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <HistoryRoundedIcon sx={{ fontSize: 18, color: "text.secondary" }} />
                <Typography sx={{ fontSize: 13, fontWeight: 700, color: "text.secondary", letterSpacing: 0.5, textTransform: "uppercase" }}>
                  Recent
                </Typography>
              </Box>
            </Box>
            <Divider />
            {RECENT.map((r, i) => (
              <Box
                key={i}
                onClick={() => setNumber(r.number.replace(/\D/g, ""))}
                sx={{
                  display: "flex", alignItems: "center", gap: 1.5,
                  p: 2, py: 1.5,
                  cursor: "pointer",
                  borderBottom: i === RECENT.length - 1 ? 0 : 1, borderColor: "divider",
                  "&:hover": { bgcolor: "surface.muted" },
                }}
              >
                <Box
                  sx={{
                    width: 32, height: 32, borderRadius: 1.5,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    bgcolor: r.dir === "in" ? "#ECFDF5" : "#EFF6FF",
                    color: r.dir === "in" ? "#10B981" : "#2563EB",
                    transform: r.dir === "out" ? "rotate(135deg)" : "rotate(-45deg)",
                  }}
                >
                  <CallRoundedIcon sx={{ fontSize: 16 }} />
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "text.primary" }} noWrap>
                    {r.name}
                  </Typography>
                  <Typography className="tabular" sx={{ fontSize: 11.5, color: "text.secondary" }} noWrap>
                    {r.number}
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: 11.5, color: "text.disabled" }}>{r.time}</Typography>
              </Box>
            ))}
          </Paper>
        </Box>
      </Box>
    </Layout>
  );
}
