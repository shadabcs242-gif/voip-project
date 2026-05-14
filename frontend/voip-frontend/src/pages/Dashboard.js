import { useEffect, useState } from "react";

import {
  Grid,
  Typography,
  Box,
  Paper,
  Avatar,
  Button,
  Chip,
  IconButton,
  Divider,
} from "@mui/material";

import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import PhoneRoundedIcon from "@mui/icons-material/PhoneRounded";
import TimerRoundedIcon from "@mui/icons-material/TimerRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import ChatRoundedIcon from "@mui/icons-material/ChatRounded";

import Layout from "../components/layout/Layout";
import StatCard from "../components/common/StatCard";
import { AreaChart, BarLeaderboard } from "../components/common/charts";
import { API_URL } from "../api/config";

const TREND = {
  agents:   [12, 14, 13, 16, 15, 18, 17],
  calls:    [180, 210, 195, 240, 220, 270, 245],
  duration: [128, 135, 140, 132, 138, 130, 134],
  online:   [4, 6, 5, 7, 6, 8, 7],
};

const CALL_VOLUME = {
  data:   [180, 210, 195, 240, 220, 270, 245],
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
};

const LEADERBOARD = [
  { name: "Alice Carter",  value: 142 },
  { name: "Shadab Khan",   value: 128 },
  { name: "Diana Lee",     value: 97  },
  { name: "Bob Smith",     value: 88  },
  { name: "Charlie Owens", value: 51  },
];

const STATUS_STYLE = {
  online:   { label: "Online",   color: "success.dark", bg: "tint.success", dot: "success.main" },
  "on-call":{ label: "On call",  color: "primary.dark", bg: "tint.info",    dot: "primary.main" },
  busy:     { label: "Busy",     color: "warning.dark", bg: "tint.warning", dot: "warning.main" },
  away:     { label: "Away",     color: "warning.dark", bg: "tint.warning", dot: "warning.main" },
  offline:  { label: "Offline",  color: "text.secondary", bg: "surface.subtle", dot: "text.disabled" },
};

function StatusPill({ status }) {
  const s = STATUS_STYLE[status?.toLowerCase()] || STATUS_STYLE.offline;
  return (
    <Box
      sx={{
        display: "inline-flex", alignItems: "center", gap: 0.75,
        px: 1, py: 0.25,
        borderRadius: 99,
        fontSize: 11.5, fontWeight: 600,
        color: s.color, bgcolor: s.bg,
      }}
    >
      <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: s.dot }} />
      {s.label}
    </Box>
  );
}

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    setLoading(true);
    fetch(`${API_URL}/users`)
      .then((res) => res.json())
      .then((data) => {
        setUsers(Array.isArray(data) ? data : []);
      })
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchUsers(); }, []);

  const onlineCount = users.filter((u) => (u.status || "").toLowerCase() === "online").length;

  const stored = (() => {
    try { return JSON.parse(localStorage.getItem("user")) || {}; }
    catch { return {}; }
  })();
  const greetName = stored.username || "Agent";

  return (
    <Layout>
      {/* PAGE HEADER */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center", justifyContent: "space-between", mb: 3 }}>
        <Box>
          <Typography sx={{ fontSize: 24, fontWeight: 700, color: "text.primary", letterSpacing: "-0.01em" }}>
            Welcome back, {greetName} 👋
          </Typography>
          <Typography sx={{ fontSize: 14, color: "text.secondary", mt: 0.5 }}>
            Here's what's happening across your call operations today.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<RefreshRoundedIcon />}
            onClick={fetchUsers}
            sx={{
              borderColor: "divider",
              color: "text.primary",
              "&:hover": { borderColor: "#CBD5E1", bgcolor: "surface.muted" },
            }}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            size="small"
            startIcon={<CallRoundedIcon />}
            sx={{
              background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
              "&:hover": { background: "linear-gradient(135deg, #1D4ED8 0%, #1E40AF 100%)" },
            }}
            href="/call"
          >
            New call
          </Button>
        </Box>
      </Box>

      {/* STATS */}
      <Grid container spacing={2.5}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Agents"
            value={users.length}
            icon={<GroupsRoundedIcon />}
            color="#2563EB"
            delta={4.2}
            trend={TREND.agents}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Calls Today"
            value="245"
            icon={<PhoneRoundedIcon />}
            color="#0D9488"
            delta={12.5}
            trend={TREND.calls}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Avg. Duration"
            value="02:14"
            icon={<TimerRoundedIcon />}
            color="#F59E0B"
            delta={-1.8}
            trend={TREND.duration}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Agents Online"
            value={onlineCount || 0}
            icon={<TrendingUpRoundedIcon />}
            color="#10B981"
            delta={3.0}
            trend={TREND.online}
          />
        </Grid>
      </Grid>

      {/* CHARTS */}
      <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ borderRadius: 2.5, p: 2.5 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
              <Box>
                <Typography sx={{ fontSize: 16, fontWeight: 700, color: "text.primary" }}>
                  Call volume
                </Typography>
                <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
                  Last 7 days · all agents
                </Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, fontSize: 11.5 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: "primary.main" }} />
                  <Typography sx={{ fontSize: 11.5, color: "text.secondary", fontWeight: 500 }}>Inbound + outbound</Typography>
                </Box>
              </Box>
            </Box>
            <AreaChart data={CALL_VOLUME.data} labels={CALL_VOLUME.labels} color="#2563EB" />
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ borderRadius: 2.5, p: 2.5, height: "100%" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
              <Box>
                <Typography sx={{ fontSize: 16, fontWeight: 700, color: "text.primary" }}>
                  Top performers
                </Typography>
                <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
                  By calls handled this week
                </Typography>
              </Box>
            </Box>
            <BarLeaderboard items={LEADERBOARD} color="#0D9488" />
          </Paper>
        </Grid>
      </Grid>

      {/* MAIN CONTENT */}
      <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
        {/* AGENTS LIST */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ borderRadius: 2.5, overflow: "hidden" }}>
            <Box sx={{ p: 2.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Box>
                <Typography sx={{ fontSize: 16, fontWeight: 700, color: "text.primary" }}>
                  Agents
                </Typography>
                <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
                  Live status of your team
                </Typography>
              </Box>
              <Chip
                label={`${users.length} total`}
                size="small"
                sx={{
                  bgcolor: "surface.subtle", color: "text.secondary",
                  fontWeight: 600, fontSize: 11.5, borderRadius: 1.5,
                }}
              />
            </Box>

            <Divider />

            {/* TABLE HEADER */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 120px 120px 60px",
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
              <Box>Agent</Box>
              <Box>Status</Box>
              <Box>Extension</Box>
              <Box />
            </Box>

            {/* ROWS */}
            {loading ? (
              <Box sx={{ p: 4, textAlign: "center", color: "text.disabled", fontSize: 13 }}>
                Loading agents…
              </Box>
            ) : users.length === 0 ? (
              <Box sx={{ p: 5, textAlign: "center", color: "text.disabled" }}>
                <Typography sx={{ fontSize: 14, fontWeight: 600, color: "text.secondary" }}>
                  No agents found
                </Typography>
                <Typography sx={{ fontSize: 12.5, mt: 0.5 }}>
                  Connect your backend to see live agents here.
                </Typography>
              </Box>
            ) : (
              users.map((u, i) => (
                <Box
                  key={i}
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 120px 120px 60px",
                    gap: 2,
                    px: 2.5, py: 1.5,
                    borderBottom: i === users.length - 1 ? 0 : 1, borderColor: "divider",
                    alignItems: "center",
                    transition: "background 0.12s",
                    "&:hover": { bgcolor: "surface.muted" },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
                    <Avatar sx={{ width: 36, height: 36, bgcolor: "#2563EB", fontSize: 13, fontWeight: 700 }}>
                      {(u.username || "?").charAt(0).toUpperCase()}
                    </Avatar>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "text.primary" }} noWrap>
                        {u.username}
                      </Typography>
                      <Typography sx={{ fontSize: 11.5, color: "text.secondary" }} noWrap>
                        {u.username}@my_teams
                      </Typography>
                    </Box>
                  </Box>

                  <StatusPill status={u.status} />

                  <Typography className="tabular" sx={{ fontSize: 13, color: "text.primary", fontWeight: 500 }}>
                    ext {1000 + i + 1}
                  </Typography>

                  <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <IconButton size="small" sx={{ color: "text.disabled", "&:hover": { color: "#2563EB" } }}>
                      <MoreHorizRoundedIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              ))
            )}
          </Paper>
        </Grid>

        {/* SIDE PANEL */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ borderRadius: 2.5, p: 2.5, mb: 2.5 }}>
            <Typography sx={{ fontSize: 16, fontWeight: 700, color: "text.primary", mb: 0.5 }}>
              Quick actions
            </Typography>
            <Typography sx={{ fontSize: 12.5, color: "text.secondary", mb: 2 }}>
              Shortcuts to common tasks
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {[
                { icon: <CallRoundedIcon  fontSize="small" />, label: "Place a call",    sub: "Open the dial pad",     href: "/call",      color: "#2563EB" },
                { icon: <ChatRoundedIcon  fontSize="small" />, label: "Send a message",  sub: "Reach an agent",        href: "#",          color: "#0D9488" },
                { icon: <GroupsRoundedIcon fontSize="small" />, label: "Manage agents",  sub: "Add or remove members", href: "#",          color: "#F59E0B" },
              ].map((a) => (
                <Box
                  key={a.label}
                  component="a"
                  href={a.href}
                  sx={{
                    display: "flex", alignItems: "center", gap: 1.5,
                    p: 1.25,
                    borderRadius: 2,
                    border: 1, borderColor: "divider",
                    textDecoration: "none",
                    color: "inherit",
                    transition: "all 0.12s",
                    "&:hover": {
                      borderColor: a.color,
                      bgcolor: "surface.muted",
                      transform: "translateX(2px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 36, height: 36, borderRadius: 1.5,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      bgcolor: `${a.color}1A`, color: a.color,
                    }}
                  >
                    {a.icon}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "text.primary" }}>
                      {a.label}
                    </Typography>
                    <Typography sx={{ fontSize: 11.5, color: "text.secondary" }}>
                      {a.sub}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>

          {/* SYSTEM STATUS CARD */}
          <Paper
            sx={{
              borderRadius: 2.5, p: 2.5,
              background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
              color: "#fff",
              border: "1px solid #1E293B",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
              <Box>
                <Typography sx={{ fontSize: 13, color: "text.disabled", fontWeight: 500, mb: 0.5 }}>
                  System status
                </Typography>
                <Typography sx={{ fontSize: 16, fontWeight: 700 }}>
                  All systems operational
                </Typography>
              </Box>
              <Box
                sx={{
                  width: 10, height: 10, borderRadius: "50%",
                  bgcolor: "#10B981",
                  boxShadow: "0 0 0 4px rgba(16, 185, 129, 0.20)",
                  mt: 1,
                }}
              />
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25, mt: 2.5 }}>
              {[
                { label: "SIP Server",      value: "Connected", ok: true  },
                { label: "Media Gateway",   value: "Healthy",   ok: true  },
                { label: "Database",        value: "Connected", ok: true  },
              ].map((s) => (
                <Box key={s.label} sx={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <Typography sx={{ color: "#CBD5E1", fontSize: 13 }}>{s.label}</Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: s.ok ? "#10B981" : "#EF4444" }} />
                    <Typography sx={{ color: "#E2E8F0", fontSize: 12.5, fontWeight: 500 }}>
                      {s.value}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Layout>
  );
}
