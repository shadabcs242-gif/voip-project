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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  Menu,
  Tooltip,
  ToggleButton,
  ToggleButtonGroup,
  Chip,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import CallRoundedIcon from "@mui/icons-material/CallRounded";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import HeadsetMicRoundedIcon from "@mui/icons-material/HeadsetMicRounded";
import FileDownloadRoundedIcon from "@mui/icons-material/FileDownloadRounded";

import Layout from "../components/layout/Layout";

const SEED = [
  { id: 1, name: "Shadab Khan",   email: "shadab@my-teams.io",  ext: "1001", role: "admin",       status: "online",   calls: 142, lastActive: "Active now" },
  { id: 2, name: "Alice Carter",  email: "alice@my-teams.io",   ext: "1002", role: "agent",       status: "on-call",  calls: 88,  lastActive: "Active now" },
  { id: 3, name: "Bob Smith",     email: "bob@my-teams.io",     ext: "1003", role: "agent",       status: "online",   calls: 64,  lastActive: "2m ago" },
  { id: 4, name: "Charlie Owens", email: "charlie@my-teams.io", ext: "1004", role: "supervisor",  status: "away",     calls: 51,  lastActive: "15m ago" },
  { id: 5, name: "Diana Lee",     email: "diana@my-teams.io",   ext: "1005", role: "agent",       status: "online",   calls: 47,  lastActive: "Active now" },
  { id: 6, name: "Eric Johnson",  email: "eric@my-teams.io",    ext: "1006", role: "agent",       status: "offline",  calls: 23,  lastActive: "Yesterday" },
];

const STATUS_STYLE = {
  online:   { label: "Online",   color: "success.dark", bg: "tint.success",  dot: "success.main" },
  "on-call":{ label: "On call",  color: "primary.dark", bg: "tint.info",     dot: "primary.main" },
  away:     { label: "Away",     color: "warning.dark", bg: "tint.warning",  dot: "warning.main" },
  offline:  { label: "Offline",  color: "text.secondary", bg: "surface.subtle", dot: "text.disabled" },
};

const ROLE_STYLE = {
  admin:      { label: "Admin",      color: "#8B5CF6",        bg: "tint.violet",    icon: <AdminPanelSettingsRoundedIcon sx={{ fontSize: 13 }} /> },
  supervisor: { label: "Supervisor", color: "secondary.dark", bg: "tint.teal",      icon: <VerifiedUserRoundedIcon       sx={{ fontSize: 13 }} /> },
  agent:      { label: "Agent",      color: "text.secondary", bg: "surface.subtle", icon: <HeadsetMicRoundedIcon         sx={{ fontSize: 13 }} /> },
};

function StatusPill({ status }) {
  const s = STATUS_STYLE[status] || STATUS_STYLE.offline;
  return (
    <Box
      sx={{
        display: "inline-flex", alignItems: "center", gap: 0.75,
        px: 1, py: 0.25, borderRadius: 99,
        fontSize: 11.5, fontWeight: 600,
        color: s.color, bgcolor: s.bg,
      }}
    >
      <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: s.dot }} />
      {s.label}
    </Box>
  );
}

function RolePill({ role }) {
  const r = ROLE_STYLE[role] || ROLE_STYLE.agent;
  return (
    <Box
      sx={{
        display: "inline-flex", alignItems: "center", gap: 0.5,
        px: 1, py: 0.25, borderRadius: 99,
        fontSize: 11.5, fontWeight: 600,
        color: r.color, bgcolor: r.bg,
      }}
    >
      {r.icon}{r.label}
    </Box>
  );
}

export default function Agents() {
  const [agents, setAgents] = useState(SEED);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [menu, setMenu] = useState({ el: null, id: null });
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", ext: "", role: "agent" });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return agents.filter((a) => {
      if (roleFilter !== "all" && a.role !== roleFilter) return false;
      if (q) {
        return (
          a.name.toLowerCase().includes(q) ||
          a.email.toLowerCase().includes(q) ||
          a.ext.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [agents, query, roleFilter]);

  const counts = {
    total:      agents.length,
    online:     agents.filter((a) => a.status === "online" || a.status === "on-call").length,
    admins:     agents.filter((a) => a.role === "admin").length,
    supervisors:agents.filter((a) => a.role === "supervisor").length,
  };

  const resetForm = () => setForm({ name: "", email: "", ext: "", role: "agent" });

  const addAgent = () => {
    if (!form.name.trim() || !form.email.trim() || !form.ext.trim()) return;
    setAgents((xs) => [
      ...xs,
      {
        id: Date.now(),
        name: form.name.trim(),
        email: form.email.trim(),
        ext: form.ext.trim(),
        role: form.role,
        status: "offline",
        calls: 0,
        lastActive: "Never",
      },
    ]);
    resetForm();
    setAddOpen(false);
  };

  const deleteAgent = (id) => {
    setAgents((xs) => xs.filter((a) => a.id !== id));
    setMenu({ el: null, id: null });
  };

  return (
    <Layout>
      {/* HEADER */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Box>
          <Typography sx={{ fontSize: 24, fontWeight: 700, color: "text.primary", letterSpacing: "-0.01em" }}>
            Agents
          </Typography>
          <Typography sx={{ fontSize: 14, color: "text.secondary", mt: 0.5 }}>
            Invite, organize, and manage your team members.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<FileDownloadRoundedIcon />}
            sx={{ borderColor: "#E2E8F0", color: "text.primary", "&:hover": { borderColor: "#CBD5E1", bgcolor: "surface.muted" } }}
          >
            Export
          </Button>
          <Button
            variant="contained"
            size="small"
            startIcon={<PersonAddAlt1RoundedIcon />}
            onClick={() => setAddOpen(true)}
            sx={{
              background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
              "&:hover": { background: "linear-gradient(135deg, #1D4ED8 0%, #1E40AF 100%)" },
            }}
          >
            Invite agent
          </Button>
        </Box>
      </Box>

      {/* QUICK STATS */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 2, mb: 2.5 }}>
        {[
          { label: "Total agents",    value: counts.total,       icon: <GroupsRoundedIcon              fontSize="small" />, color: "#2563EB" },
          { label: "Online now",      value: counts.online,      icon: <HeadsetMicRoundedIcon          fontSize="small" />, color: "#10B981" },
          { label: "Administrators",  value: counts.admins,      icon: <AdminPanelSettingsRoundedIcon  fontSize="small" />, color: "#7C3AED" },
          { label: "Supervisors",     value: counts.supervisors, icon: <VerifiedUserRoundedIcon        fontSize="small" />, color: "#0D9488" },
        ].map((s) => (
          <Paper key={s.label} sx={{ borderRadius: 2.5, p: 2, display: "flex", alignItems: "center", gap: 1.75 }}>
            <Box
              sx={{
                width: 38, height: 38, borderRadius: 1.5,
                bgcolor: `${s.color}1A`, color: s.color,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >
              {s.icon}
            </Box>
            <Box>
              <Typography sx={{ fontSize: 11.5, fontWeight: 600, color: "text.secondary", letterSpacing: 0.5, textTransform: "uppercase" }}>
                {s.label}
              </Typography>
              <Typography className="tabular" sx={{ fontSize: 20, fontWeight: 700, color: "text.primary", lineHeight: 1.1 }}>
                {s.value}
              </Typography>
            </Box>
          </Paper>
        ))}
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
            placeholder="Search by name, email, or extension…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{ flex: 1, fontSize: 14 }}
          />
        </Box>

        <ToggleButtonGroup
          exclusive
          size="small"
          value={roleFilter}
          onChange={(_, v) => v && setRoleFilter(v)}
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
            ["all",        "All"],
            ["admin",      "Admins"],
            ["supervisor", "Supervisors"],
            ["agent",      "Agents"],
          ].map(([key, label]) => (
            <ToggleButton key={key} value={key}>{label}</ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Paper>

      {/* TABLE */}
      <Paper sx={{ borderRadius: 2.5, overflow: "hidden" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2fr) 120px 120px 90px 90px 140px 60px",
            gap: 2,
            px: 2.5, py: 1.25,
            bgcolor: "surface.muted",
            borderBottom: 1, borderColor: "divider",
            fontSize: 11, fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase",
            color: "text.secondary",
          }}
        >
          <Box>Agent</Box>
          <Box>Role</Box>
          <Box>Status</Box>
          <Box>Ext.</Box>
          <Box>Calls</Box>
          <Box>Last active</Box>
          <Box />
        </Box>

        {filtered.length === 0 ? (
          <Box sx={{ p: 6, textAlign: "center" }}>
            <GroupsRoundedIcon sx={{ fontSize: 36, color: "#CBD5E1", mb: 1 }} />
            <Typography sx={{ fontSize: 14, fontWeight: 600, color: "text.secondary" }}>
              No agents found
            </Typography>
            <Typography sx={{ fontSize: 12.5, color: "text.disabled", mt: 0.5 }}>
              Try a different search or invite your first teammate.
            </Typography>
          </Box>
        ) : (
          filtered.map((a, i) => (
            <Box
              key={a.id}
              sx={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 2fr) 120px 120px 90px 90px 140px 60px",
                gap: 2,
                px: 2.5, py: 1.5,
                borderBottom: i === filtered.length - 1 ? 0 : 1, borderColor: "divider",
                alignItems: "center",
                "&:hover": { bgcolor: "surface.muted" },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}>
                <Box sx={{ position: "relative" }}>
                  <Avatar sx={{ width: 38, height: 38, bgcolor: "#2563EB", fontSize: 13, fontWeight: 700 }}>
                    {a.name.charAt(0).toUpperCase()}
                  </Avatar>
                  <Box
                    sx={{
                      position: "absolute", bottom: -1, right: -1,
                      width: 11, height: 11, borderRadius: "50%",
                      bgcolor: STATUS_STYLE[a.status]?.dot || "text.disabled",
                      border: 2, borderColor: "background.paper",
                    }}
                  />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "text.primary" }} noWrap>
                    {a.name}
                  </Typography>
                  <Typography sx={{ fontSize: 11.5, color: "text.secondary" }} noWrap>
                    {a.email}
                  </Typography>
                </Box>
              </Box>

              <Box><RolePill role={a.role} /></Box>
              <Box><StatusPill status={a.status} /></Box>

              <Typography className="tabular" sx={{ fontSize: 13, color: "text.primary", fontWeight: 500 }}>
                {a.ext}
              </Typography>

              <Typography className="tabular" sx={{ fontSize: 13, color: "text.primary", fontWeight: 500 }}>
                {a.calls}
              </Typography>

              <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
                {a.lastActive}
              </Typography>

              <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 0.25 }}>
                <Tooltip title="Call" arrow>
                  <IconButton size="small" sx={{ color: "text.disabled", "&:hover": { color: "#10B981", bgcolor: "#ECFDF5" } }}>
                    <CallRoundedIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <IconButton
                  size="small"
                  sx={{ color: "text.disabled", "&:hover": { color: "#2563EB" } }}
                  onClick={(e) => setMenu({ el: e.currentTarget, id: a.id })}
                >
                  <MoreVertRoundedIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
          ))
        )}

        <Divider />

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2.5, py: 1.5 }}>
          <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
            Showing <strong style={{ color: "text.primary" }}>{filtered.length}</strong> of <strong style={{ color: "text.primary" }}>{agents.length}</strong> agents
          </Typography>
          <Chip
            label={`${counts.online} online`}
            size="small"
            sx={{
              fontSize: 11.5, fontWeight: 600,
              bgcolor: "#ECFDF5", color: "#047857",
              border: "1px solid #A7F3D0",
            }}
          />
        </Box>
      </Paper>

      {/* ROW MENU */}
      <Menu
        anchorEl={menu.el}
        open={Boolean(menu.el)}
        onClose={() => setMenu({ el: null, id: null })}
        slotProps={{ paper: { sx: { borderRadius: 2, mt: 0.5, minWidth: 180 } } }}
      >
        <MenuItem sx={{ fontSize: 13 }} onClick={() => setMenu({ el: null, id: null })}>
          View profile
        </MenuItem>
        <MenuItem sx={{ fontSize: 13 }} onClick={() => setMenu({ el: null, id: null })}>
          Edit details
        </MenuItem>
        <MenuItem sx={{ fontSize: 13 }} onClick={() => setMenu({ el: null, id: null })}>
          Change role
        </MenuItem>
        <Divider />
        <MenuItem
          sx={{ fontSize: 13, color: "#DC2626" }}
          onClick={() => deleteAgent(menu.id)}
        >
          Remove agent
        </MenuItem>
      </Menu>

      {/* ADD AGENT DIALOG */}
      <Dialog
        open={addOpen}
        onClose={() => { setAddOpen(false); resetForm(); }}
        fullWidth
        maxWidth="xs"
        PaperProps={{ sx: { borderRadius: 3, border: 1, borderColor: "divider" } }}
      >
        <DialogTitle sx={{ pb: 0.5 }}>
          <Typography sx={{ fontSize: 18, fontWeight: 700, color: "text.primary" }}>
            Invite a new agent
          </Typography>
          <Typography sx={{ fontSize: 13, color: "text.secondary", mt: 0.5 }}>
            They'll receive an email with sign-in instructions.
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <Box>
              <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: "text.primary", mb: 0.75 }}>
                Full name
              </Typography>
              <TextField
                fullWidth size="small"
                placeholder="e.g. Alice Carter"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: "text.primary", mb: 0.75 }}>
                Email
              </Typography>
              <TextField
                fullWidth size="small"
                placeholder="alice@my-teams.io"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                InputProps={{
                  startAdornment: <EmailRoundedIcon sx={{ color: "text.disabled", fontSize: 18, mr: 1 }} />,
                }}
              />
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: "text.primary", mb: 0.75 }}>
                  Extension
                </Typography>
                <TextField
                  fullWidth size="small"
                  placeholder="1010"
                  value={form.ext}
                  onChange={(e) => setForm({ ...form, ext: e.target.value })}
                />
              </Box>
              <Box>
                <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: "text.primary", mb: 0.75 }}>
                  Role
                </Typography>
                <Select
                  fullWidth size="small"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                  <MenuItem value="agent">Agent</MenuItem>
                  <MenuItem value="supervisor">Supervisor</MenuItem>
                  <MenuItem value="admin">Administrator</MenuItem>
                </Select>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, pt: 1 }}>
          <Button
            onClick={() => { setAddOpen(false); resetForm(); }}
            sx={{ color: "text.secondary" }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={addAgent}
            disabled={!form.name.trim() || !form.email.trim() || !form.ext.trim()}
            sx={{
              background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
              "&:hover": { background: "linear-gradient(135deg, #1D4ED8 0%, #1E40AF 100%)" },
            }}
          >
            Send invite
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
}
