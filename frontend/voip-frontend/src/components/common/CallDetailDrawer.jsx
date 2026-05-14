import { useEffect, useState } from "react";
import {
  Drawer,
  Box,
  Typography,
  Avatar,
  IconButton,
  Tooltip,
  Divider,
  Button,
  Tabs,
  Tab,
  TextField,
  Chip,
} from "@mui/material";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import CallMadeRoundedIcon from "@mui/icons-material/CallMadeRounded";
import CallReceivedRoundedIcon from "@mui/icons-material/CallReceivedRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";
import StarBorderRoundedIcon from "@mui/icons-material/StarBorderRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";

const TRANSCRIPT = [
  { who: "agent",  speaker: "Shadab",       time: "00:00:02", text: "Thanks for calling MY_TEAMS support, this is Shadab. How can I help you today?" },
  { who: "caller", speaker: "Alice Carter", time: "00:00:08", text: "Hi Shadab — I'm trying to set up call forwarding to my mobile while I'm in transit. Can you walk me through it?" },
  { who: "agent",  speaker: "Shadab",       time: "00:00:18", text: "Absolutely. Open Settings, then go to Audio. There's a section for forwarding rules at the bottom." },
  { who: "caller", speaker: "Alice Carter", time: "00:00:31", text: "Got it — I see it now. Do I need to provide a country code?" },
  { who: "agent",  speaker: "Shadab",       time: "00:00:38", text: "Yes, always include the country code so the gateway routes it correctly." },
  { who: "caller", speaker: "Alice Carter", time: "00:00:47", text: "Perfect, that worked. Thanks so much!" },
];

function formatTime(s) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = Math.floor(s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

export default function CallDetailDrawer({ open, onClose, call }) {
  const [tab, setTab] = useState("transcript");
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const [note, setNote] = useState("");

  const totalSec = call ? parseInt(call.duration?.split(":")[0] || 0) * 60 + parseInt(call.duration?.split(":")[1] || 0) : 0;
  const pct = totalSec ? (pos / totalSec) * 100 : 0;

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setPos((p) => {
        if (p >= totalSec) { setPlaying(false); return totalSec; }
        return p + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing, totalSec]);

  useEffect(() => {
    if (open) {
      setPos(0);
      setPlaying(false);
      setTab("transcript");
      setNote("");
    }
  }, [open, call?.id]);

  if (!call) return null;

  const isInbound = call.dir === "in";

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: "100%", sm: 460 },
            border: "none",
            borderLeft: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
          },
        },
      }}
    >
      {/* HEADER */}
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2.5, py: 2, borderBottom: 1, borderColor: "divider" }}>
        <Box>
          <Typography sx={{ fontSize: 11, fontWeight: 700, color: "text.disabled", letterSpacing: 1, textTransform: "uppercase" }}>
            Call detail
          </Typography>
          <Typography sx={{ fontSize: 17, fontWeight: 700, color: "text.primary", mt: 0.25 }}>
            {call.name}
          </Typography>
        </Box>
        <IconButton size="small" onClick={onClose} sx={{ color: "text.secondary" }}>
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
        {/* SUMMARY CARD */}
        <Box sx={{ p: 2.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
            <Avatar sx={{ width: 56, height: 56, bgcolor: "primary.main", fontSize: 20, fontWeight: 700 }}>
              {call.name.charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                <Box
                  sx={{
                    display: "inline-flex", alignItems: "center", gap: 0.5,
                    px: 1, py: 0.25, borderRadius: 99,
                    fontSize: 11, fontWeight: 600,
                    color: isInbound ? "success.dark" : "primary.dark",
                    bgcolor: isInbound ? "tint.success" : "tint.info",
                  }}
                >
                  {isInbound
                    ? <CallReceivedRoundedIcon sx={{ fontSize: 12 }} />
                    : <CallMadeRoundedIcon     sx={{ fontSize: 12 }} />}
                  {isInbound ? "Inbound" : "Outbound"}
                </Box>
                <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                  · {call.date}
                </Typography>
              </Box>
              <Typography className="tabular" sx={{ fontSize: 13.5, color: "text.primary", fontWeight: 500 }}>
                {call.number}
              </Typography>
              <Typography sx={{ fontSize: 11.5, color: "text.secondary" }}>
                ext {call.ext} · {call.agent === "—" ? "Unassigned" : `Handled by ${call.agent}`}
              </Typography>
            </Box>
          </Box>

          {/* QUICK ACTIONS */}
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1 }}>
            {[
              { icon: <CallRoundedIcon          fontSize="small" />, label: "Call back", color: "success.main" },
              { icon: <PersonAddAlt1RoundedIcon fontSize="small" />, label: "Add",        color: "primary.main" },
              { icon: <StarBorderRoundedIcon    fontSize="small" />, label: "Star",       color: "warning.main" },
              { icon: <ContentCopyRoundedIcon   fontSize="small" />, label: "Copy",       color: "text.secondary" },
            ].map((a) => (
              <Box
                key={a.label}
                role="button"
                sx={{
                  py: 1.25,
                  borderRadius: 1.5,
                  border: 1,
                  borderColor: "divider",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5,
                  cursor: "pointer",
                  transition: "all 0.12s",
                  "& svg": { color: a.color },
                  "&:hover": { bgcolor: "surface.muted", borderColor: a.color },
                }}
              >
                {a.icon}
                <Typography sx={{ fontSize: 11, fontWeight: 600, color: "text.primary" }}>
                  {a.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Divider />

        {/* AUDIO PLAYER */}
        <Box sx={{ p: 2.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <VolumeUpRoundedIcon sx={{ fontSize: 18, color: "text.secondary" }} />
              <Typography sx={{ fontSize: 13, fontWeight: 700, color: "text.secondary", letterSpacing: 0.5, textTransform: "uppercase" }}>
                Recording
              </Typography>
            </Box>
            <Tooltip title="Download audio" arrow>
              <IconButton size="small" sx={{ color: "text.secondary" }}>
                <DownloadRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Waveform placeholder */}
          <Box
            sx={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: "2px",
              height: 56,
              px: 1.5, py: 1,
              borderRadius: 2,
              bgcolor: "surface.muted",
              border: 1, borderColor: "divider",
              mb: 1.5,
            }}
          >
            {Array.from({ length: 56 }).map((_, i) => {
              const seed = (Math.sin(i * 1.3) + 1) / 2;
              const h = 8 + seed * 32;
              const reached = (i / 55) * 100 < pct;
              return (
                <Box
                  key={i}
                  sx={{
                    width: 3,
                    height: h,
                    borderRadius: 99,
                    bgcolor: reached ? "primary.main" : "divider",
                    transition: "background 0.12s",
                  }}
                />
              );
            })}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <IconButton
              onClick={() => setPlaying((v) => !v)}
              sx={{
                width: 40, height: 40,
                bgcolor: "primary.main",
                color: "#fff",
                "&:hover": { bgcolor: "primary.dark" },
              }}
            >
              {playing ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
            </IconButton>
            <Typography className="tabular" sx={{ fontSize: 12.5, fontWeight: 600, color: "text.primary", minWidth: 44 }}>
              {formatTime(pos)}
            </Typography>
            <Box
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const ratio = x / rect.width;
                setPos(Math.max(0, Math.min(totalSec, Math.round(totalSec * ratio))));
              }}
              sx={{
                flexGrow: 1, height: 4, borderRadius: 99,
                bgcolor: "surface.subtle",
                position: "relative",
                cursor: "pointer",
              }}
            >
              <Box
                sx={{
                  position: "absolute", top: 0, bottom: 0, left: 0,
                  width: `${pct}%`,
                  borderRadius: 99,
                  bgcolor: "primary.main",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  left: `${pct}%`,
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                  width: 12, height: 12,
                  borderRadius: "50%",
                  bgcolor: "background.paper",
                  border: 2,
                  borderColor: "primary.main",
                  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.15)",
                }}
              />
            </Box>
            <Typography className="tabular" sx={{ fontSize: 12.5, color: "text.secondary", minWidth: 44, textAlign: "right" }}>
              {call.duration}
            </Typography>
          </Box>
        </Box>

        <Divider />

        {/* TABS */}
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{
            px: 2.5,
            minHeight: 40,
            borderBottom: 1, borderColor: "divider",
            "& .MuiTab-root": {
              fontSize: 12.5,
              fontWeight: 600,
              textTransform: "none",
              minHeight: 40,
              px: 1.5,
              color: "text.secondary",
              "&.Mui-selected": { color: "primary.main" },
            },
            "& .MuiTabs-indicator": { bgcolor: "primary.main", height: 2 },
          }}
        >
          <Tab value="transcript" label="Transcript" />
          <Tab value="notes"      label="Notes" />
          <Tab value="meta"       label="Metadata" />
        </Tabs>

        {tab === "transcript" && (
          <Box sx={{ p: 2.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <Chip
                label="AI generated"
                size="small"
                sx={{
                  fontSize: 10.5, fontWeight: 700, height: 20,
                  bgcolor: "tint.violet", color: "#8B5CF6",
                  borderRadius: 99,
                }}
              />
              <Typography sx={{ fontSize: 11.5, color: "text.disabled" }}>
                {TRANSCRIPT.length} turns · 95% confidence
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              {TRANSCRIPT.map((t, i) => (
                <Box key={i} sx={{ display: "flex", gap: 1.5 }}>
                  <Avatar
                    sx={{
                      width: 28, height: 28,
                      fontSize: 11, fontWeight: 700,
                      bgcolor: t.who === "agent" ? "primary.main" : "secondary.main",
                      flexShrink: 0,
                    }}
                  >
                    {t.speaker.charAt(0)}
                  </Avatar>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Box sx={{ display: "flex", alignItems: "baseline", gap: 1 }}>
                      <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: "text.primary" }}>
                        {t.speaker}
                      </Typography>
                      <Typography className="tabular" sx={{ fontSize: 10.5, color: "text.disabled" }}>
                        {t.time}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontSize: 13, color: "text.secondary", mt: 0.25, lineHeight: 1.55 }}>
                      {t.text}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {tab === "notes" && (
          <Box sx={{ p: 2.5 }}>
            <Typography sx={{ fontSize: 12.5, color: "text.secondary", mb: 1.5 }}>
              Add a note about this call. Notes are visible to your team.
            </Typography>
            <TextField
              fullWidth
              multiline
              minRows={5}
              size="small"
              placeholder="What did this call cover? Any follow-ups?"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
            <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1.5, gap: 1 }}>
              <Button size="small" sx={{ color: "text.secondary" }} onClick={() => setNote("")}>
                Clear
              </Button>
              <Button
                size="small"
                variant="contained"
                disabled={!note.trim()}
                sx={{
                  background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
                  "&:hover": { background: "linear-gradient(135deg, #1D4ED8 0%, #1E40AF 100%)" },
                }}
              >
                Save note
              </Button>
            </Box>
          </Box>
        )}

        {tab === "meta" && (
          <Box sx={{ p: 2.5 }}>
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
              {[
                { label: "Call ID",      value: `CL-${String(call.id).padStart(6, "0")}` },
                { label: "Direction",    value: isInbound ? "Inbound"   : "Outbound" },
                { label: "Status",       value: call.status },
                { label: "Duration",     value: call.duration },
                { label: "Codec",        value: "Opus 48kHz" },
                { label: "Bitrate",      value: "64 kbps" },
                { label: "Quality",      value: "HD"  },
                { label: "Recording",    value: "Enabled" },
              ].map((row) => (
                <Box key={row.label}>
                  <Typography sx={{ fontSize: 10.5, fontWeight: 700, color: "text.disabled", letterSpacing: 0.5, textTransform: "uppercase", mb: 0.25 }}>
                    {row.label}
                  </Typography>
                  <Typography className="tabular" sx={{ fontSize: 13, fontWeight: 600, color: "text.primary" }}>
                    {row.value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
