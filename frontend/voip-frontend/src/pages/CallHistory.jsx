import { useMemo, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Avatar,
  IconButton,
  InputBase,
  Button,
  Divider,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Menu,
  MenuItem,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CallReceivedRoundedIcon from "@mui/icons-material/CallReceivedRounded";
import CallMadeRoundedIcon from "@mui/icons-material/CallMadeRounded";
import CallMissedRoundedIcon from "@mui/icons-material/CallMissedRounded";
import VoicemailRoundedIcon from "@mui/icons-material/VoicemailRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import FileDownloadRoundedIcon from "@mui/icons-material/FileDownloadRounded";
import FilterListRoundedIcon from "@mui/icons-material/FilterListRounded";

import Layout from "../components/layout/Layout";
import CallDetailDrawer from "../components/common/CallDetailDrawer";

const DATA = [
  { id: 1, name: "Alice Carter",  number: "+1 (415) 555-2841", ext: "1002", dir: "in",  status: "completed", duration: "04:21", date: "Today, 12:42 PM",   agent: "shadab" },
  { id: 2, name: "Bob Smith",     number: "+1 (628) 555-0917", ext: "1003", dir: "out", status: "completed", duration: "02:08", date: "Today, 11:08 AM",   agent: "shadab" },
  { id: 3, name: "Unknown",       number: "+44 20 7946 0991",  ext: "—",    dir: "in",  status: "missed",    duration: "00:00", date: "Today, 09:51 AM",   agent: "—" },
  { id: 4, name: "Charlie Owens", number: "+1 (212) 555-0144", ext: "1005", dir: "in",  status: "completed", duration: "08:47", date: "Yesterday, 4:12 PM", agent: "diana" },
  { id: 5, name: "Diana Lee",     number: "+1 (310) 555-9928", ext: "1008", dir: "out", status: "completed", duration: "01:33", date: "Yesterday, 2:01 PM", agent: "shadab" },
  { id: 6, name: "Eric Johnson",  number: "+1 (650) 555-0177", ext: "1004", dir: "in",  status: "voicemail", duration: "00:42", date: "Yesterday, 11:08 AM", agent: "—" },
  { id: 7, name: "Frank Wright",  number: "+1 (404) 555-0144", ext: "1011", dir: "out", status: "completed", duration: "12:18", date: "Mon, 5:42 PM",      agent: "shadab" },
  { id: 8, name: "Grace Hall",    number: "+1 (305) 555-0033", ext: "1009", dir: "in",  status: "missed",    duration: "00:00", date: "Mon, 1:15 PM",      agent: "—" },
];

const DIR_STYLE = {
  in:  { icon: <CallReceivedRoundedIcon fontSize="small" />, color: "success.main", bg: "tint.success", label: "Inbound" },
  out: { icon: <CallMadeRoundedIcon     fontSize="small" />, color: "primary.main", bg: "tint.info",    label: "Outbound" },
};

const STATUS_STYLE = {
  completed: { label: "Completed", color: "success.dark", bg: "tint.success", dot: "success.main" },
  missed:    { label: "Missed",    color: "error.dark",   bg: "tint.danger",  dot: "error.main",   icon: <CallMissedRoundedIcon sx={{ fontSize: 12 }} /> },
  voicemail: { label: "Voicemail", color: "secondary.dark", bg: "tint.teal",  dot: "secondary.main", icon: <VoicemailRoundedIcon sx={{ fontSize: 12 }} /> },
};

function StatusPill({ status }) {
  const s = STATUS_STYLE[status];
  return (
    <Box
      sx={{
        display: "inline-flex", alignItems: "center", gap: 0.5,
        px: 1, py: 0.25,
        borderRadius: 99,
        fontSize: 11.5, fontWeight: 600,
        color: s.color, bgcolor: s.bg,
      }}
    >
      {s.icon || <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: s.dot }} />}
      {s.label}
    </Box>
  );
}

export default function CallHistory() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [menuAnchor, setMenuAnchor] = useState({ el: null, row: null });
  const [detailCall, setDetailCall] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DATA.filter((r) => {
      if (filter === "inbound"   && r.dir !== "in")  return false;
      if (filter === "outbound"  && r.dir !== "out") return false;
      if (filter === "missed"    && r.status !== "missed")    return false;
      if (filter === "voicemail" && r.status !== "voicemail") return false;
      if (q) {
        return (
          r.name.toLowerCase().includes(q) ||
          r.number.toLowerCase().includes(q) ||
          r.agent.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [filter, query]);

  const counts = {
    all:       DATA.length,
    inbound:   DATA.filter((r) => r.dir === "in").length,
    outbound:  DATA.filter((r) => r.dir === "out").length,
    missed:    DATA.filter((r) => r.status === "missed").length,
    voicemail: DATA.filter((r) => r.status === "voicemail").length,
  };

  return (
    <Layout>
      {/* HEADER */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Box>
          <Typography sx={{ fontSize: 24, fontWeight: 700, color: "text.primary", letterSpacing: "-0.01em" }}>
            Call History
          </Typography>
          <Typography sx={{ fontSize: 14, color: "text.secondary", mt: 0.5 }}>
            Browse, filter, and audit every call placed or received.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<FilterListRoundedIcon />}
            sx={{
              borderColor: "divider", color: "text.primary",
              "&:hover": { borderColor: "#CBD5E1", bgcolor: "surface.muted" },
            }}
          >
            More filters
          </Button>
          <Button
            variant="outlined"
            size="small"
            startIcon={<FileDownloadRoundedIcon />}
            sx={{
              borderColor: "divider", color: "text.primary",
              "&:hover": { borderColor: "#CBD5E1", bgcolor: "surface.muted" },
            }}
          >
            Export CSV
          </Button>
        </Box>
      </Box>

      {/* TOOLBAR */}
      <Paper sx={{ borderRadius: 2.5, p: 2, mb: 2.5, display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center" }}>
        <Box
          sx={{
            display: "flex", alignItems: "center", gap: 1,
            px: 1.5, height: 38,
            flexGrow: 1, minWidth: 240,
            borderRadius: 2,
            border: 1, borderColor: "divider",
            bgcolor: "surface.muted",
            "&:focus-within": {
              background: "#fff",
              borderColor: "#2563EB",
              boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.12)",
            },
          }}
        >
          <SearchRoundedIcon sx={{ color: "text.disabled", fontSize: 18 }} />
          <InputBase
            placeholder="Search name, number, or agent…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{ flex: 1, fontSize: 14 }}
          />
        </Box>

        <ToggleButtonGroup
          exclusive
          size="small"
          value={filter}
          onChange={(_, v) => v && setFilter(v)}
          sx={{
            "& .MuiToggleButton-root": {
              border: 1, borderColor: "divider",
              color: "text.secondary",
              fontSize: 12.5,
              fontWeight: 600,
              textTransform: "none",
              px: 1.5,
              "&.Mui-selected": {
                bgcolor: "#EFF6FF",
                color: "#1D4ED8",
                borderColor: "#BFDBFE",
                "&:hover": { bgcolor: "#DBEAFE" },
              },
            },
          }}
        >
          {[
            ["all",       "All"],
            ["inbound",   "Inbound"],
            ["outbound",  "Outbound"],
            ["missed",    "Missed"],
            ["voicemail", "Voicemail"],
          ].map(([key, label]) => (
            <ToggleButton key={key} value={key}>
              {label}
              <Box
                component="span"
                sx={{
                  ml: 0.75,
                  px: 0.75, py: 0.05,
                  borderRadius: 99,
                  fontSize: 10.5,
                  fontWeight: 700,
                  bgcolor: filter === key ? "#fff" : "#F1F5F9",
                  color: filter === key ? "#1D4ED8" : "#64748B",
                }}
              >
                {counts[key]}
              </Box>
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Paper>

      {/* TABLE */}
      <Paper sx={{ borderRadius: 2.5, overflow: "hidden" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2fr) 110px minmax(0, 1.4fr) 110px 110px 160px 56px",
            gap: 2,
            px: 2.5, py: 1.25,
            bgcolor: "surface.muted",
            borderBottom: 1, borderColor: "divider",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 0.5,
            textTransform: "uppercase",
            color: "text.secondary",
          }}
        >
          <Box>Contact</Box>
          <Box>Direction</Box>
          <Box>Status</Box>
          <Box>Duration</Box>
          <Box>Agent</Box>
          <Box>Date</Box>
          <Box />
        </Box>

        {filtered.length === 0 ? (
          <Box sx={{ p: 6, textAlign: "center" }}>
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: "text.secondary" }}>
              No calls match your filter
            </Typography>
            <Typography sx={{ fontSize: 12.5, color: "text.disabled", mt: 0.5 }}>
              Try widening the search or selecting a different category.
            </Typography>
          </Box>
        ) : (
          filtered.map((r, i) => {
            const d = DIR_STYLE[r.dir];
            return (
              <Box
                key={r.id}
                onClick={() => setDetailCall(r)}
                sx={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 2fr) 110px minmax(0, 1.4fr) 110px 110px 160px 56px",
                  gap: 2,
                  px: 2.5, py: 1.5,
                  borderBottom: i === filtered.length - 1 ? 0 : 1, borderColor: "divider",
                  alignItems: "center",
                  cursor: "pointer",
                  "&:hover": { bgcolor: "surface.muted" },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
                  <Avatar sx={{ width: 36, height: 36, bgcolor: "surface.subtle", color: "text.secondary", fontSize: 13, fontWeight: 700 }}>
                    {r.name.charAt(0).toUpperCase()}
                  </Avatar>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "text.primary" }} noWrap>
                      {r.name}
                    </Typography>
                    <Typography className="tabular" sx={{ fontSize: 11.5, color: "text.secondary" }} noWrap>
                      {r.number} · ext {r.ext}
                    </Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "inline-flex", alignItems: "center", gap: 0.5,
                    fontSize: 11.5, fontWeight: 600,
                    color: d.color,
                    px: 1, py: 0.25,
                    borderRadius: 99,
                    bgcolor: d.bg,
                    width: "fit-content",
                  }}
                >
                  {d.icon} {d.label}
                </Box>

                <Box><StatusPill status={r.status} /></Box>

                <Typography className="tabular" sx={{ fontSize: 13, fontWeight: 500, color: "text.primary" }}>
                  {r.duration}
                </Typography>

                <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
                  {r.agent}
                </Typography>

                <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
                  {r.date}
                </Typography>

                <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 0.25 }} onClick={(e) => e.stopPropagation()}>
                  <Tooltip title="Call back" arrow>
                    <IconButton
                      size="small"
                      sx={{ color: "text.disabled", "&:hover": { color: "success.main", bgcolor: "tint.success" } }}
                    >
                      <CallRoundedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <IconButton
                    size="small"
                    sx={{ color: "text.disabled", "&:hover": { color: "primary.main" } }}
                    onClick={(e) => setMenuAnchor({ el: e.currentTarget, row: r.id })}
                  >
                    <MoreVertRoundedIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            );
          })
        )}

        <Divider />

        {/* PAGER */}
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2.5, py: 1.5, fontSize: 12.5, color: "text.secondary" }}>
          <Typography sx={{ fontSize: 12.5 }}>
            Showing <strong style={{ color: "text.primary" }}>{filtered.length}</strong> of <strong style={{ color: "text.primary" }}>{DATA.length}</strong> calls
          </Typography>
          <Box sx={{ display: "flex", gap: 0.5 }}>
            <Button
              size="small"
              disabled
              sx={{
                fontSize: 12, color: "text.secondary",
                border: 1, borderColor: "divider",
                minWidth: 0, px: 1.5,
                "&.Mui-disabled": { color: "#CBD5E1" },
              }}
            >
              Previous
            </Button>
            <Button
              size="small"
              disabled
              sx={{
                fontSize: 12, color: "text.secondary",
                border: 1, borderColor: "divider",
                minWidth: 0, px: 1.5,
                "&.Mui-disabled": { color: "#CBD5E1" },
              }}
            >
              Next
            </Button>
          </Box>
        </Box>
      </Paper>

      <Menu
        anchorEl={menuAnchor.el}
        open={Boolean(menuAnchor.el)}
        onClose={() => setMenuAnchor({ el: null, row: null })}
        slotProps={{ paper: { sx: { borderRadius: 2, mt: 0.5, minWidth: 180 } } }}
      >
        <MenuItem
          sx={{ fontSize: 13 }}
          onClick={() => {
            const found = DATA.find((d) => d.id === menuAnchor.row);
            if (found) setDetailCall(found);
            setMenuAnchor({ el: null, row: null });
          }}
        >
          View details
        </MenuItem>
        <MenuItem sx={{ fontSize: 13 }} onClick={() => setMenuAnchor({ el: null, row: null })}>
          Add to contacts
        </MenuItem>
        <MenuItem sx={{ fontSize: 13 }} onClick={() => setMenuAnchor({ el: null, row: null })}>
          Copy number
        </MenuItem>
        <Divider />
        <MenuItem sx={{ fontSize: 13, color: "error.main" }} onClick={() => setMenuAnchor({ el: null, row: null })}>
          Delete record
        </MenuItem>
      </Menu>

      <CallDetailDrawer
        open={Boolean(detailCall)}
        onClose={() => setDetailCall(null)}
        call={detailCall}
      />
    </Layout>
  );
}
