import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Button,
  TextField,
  Divider,
  Switch,
  Select,
  MenuItem,
  Slider,
  InputAdornment,
  IconButton,
  Tab,
  Tabs,
  Chip,
} from "@mui/material";

import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import HeadphonesRoundedIcon from "@mui/icons-material/HeadphonesRounded";
import NotificationsActiveRoundedIcon from "@mui/icons-material/NotificationsActiveRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import MicRoundedIcon from "@mui/icons-material/MicRounded";
import VolumeUpRoundedIcon from "@mui/icons-material/VolumeUpRounded";
import PhotoCameraRoundedIcon from "@mui/icons-material/PhotoCameraRounded";
import KeyRoundedIcon from "@mui/icons-material/KeyRounded";
import LaptopMacRoundedIcon from "@mui/icons-material/LaptopMacRounded";
import SmartphoneRoundedIcon from "@mui/icons-material/SmartphoneRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";

import Layout from "../components/layout/Layout";

const TABS = [
  { id: "profile",       label: "Profile",       icon: <PersonRoundedIcon              fontSize="small" /> },
  { id: "audio",         label: "Audio",         icon: <HeadphonesRoundedIcon          fontSize="small" /> },
  { id: "notifications", label: "Notifications", icon: <NotificationsActiveRoundedIcon fontSize="small" /> },
  { id: "security",      label: "Security",      icon: <ShieldRoundedIcon              fontSize="small" /> },
];

function SectionCard({ title, subtitle, children, footer }) {
  return (
    <Paper sx={{ borderRadius: 2.5, overflow: "hidden", mb: 2.5 }}>
      <Box sx={{ p: 3 }}>
        <Typography sx={{ fontSize: 16, fontWeight: 700, color: "text.primary" }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ fontSize: 13, color: "text.secondary", mt: 0.5, mb: 2.5 }}>
            {subtitle}
          </Typography>
        )}
        {children}
      </Box>
      {footer && (
        <>
          <Divider />
          <Box sx={{ px: 3, py: 1.5, bgcolor: "surface.muted", display: "flex", justifyContent: "flex-end", gap: 1 }}>
            {footer}
          </Box>
        </>
      )}
    </Paper>
  );
}

function FieldRow({ label, hint, children }) {
  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "200px 1fr" }, gap: 2, py: 1.5, alignItems: "flex-start" }}>
      <Box>
        <Typography sx={{ fontSize: 13, fontWeight: 600, color: "text.primary" }}>{label}</Typography>
        {hint && <Typography sx={{ fontSize: 11.5, color: "text.disabled", mt: 0.25 }}>{hint}</Typography>}
      </Box>
      <Box>{children}</Box>
    </Box>
  );
}

function ToggleRow({ title, desc, defaultChecked = false }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 1.25 }}>
      <Box sx={{ minWidth: 0 }}>
        <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "text.primary" }}>{title}</Typography>
        <Typography sx={{ fontSize: 12, color: "text.secondary", mt: 0.25 }}>{desc}</Typography>
      </Box>
      <Switch
        checked={on}
        onChange={(e) => setOn(e.target.checked)}
        sx={{
          "& .MuiSwitch-track":     { bgcolor: "#CBD5E1", opacity: 1 },
          "& .Mui-checked + .MuiSwitch-track": { bgcolor: "#2563EB !important", opacity: "1 !important" },
        }}
      />
    </Box>
  );
}

export default function Settings() {
  const [tab, setTab] = useState("profile");
  const [micLevel, setMicLevel] = useState(80);
  const [speakerLevel, setSpeakerLevel] = useState(65);

  const stored = (() => {
    try { return JSON.parse(localStorage.getItem("user")) || {}; }
    catch { return {}; }
  })();
  const username = stored.username || "Agent";
  const initial = username.charAt(0).toUpperCase();

  return (
    <Layout>
      <Box sx={{ mb: 3 }}>
        <Typography sx={{ fontSize: 24, fontWeight: 700, color: "text.primary", letterSpacing: "-0.01em" }}>
          Settings
        </Typography>
        <Typography sx={{ fontSize: 14, color: "text.secondary", mt: 0.5 }}>
          Manage your profile, audio devices, alerts, and account security.
        </Typography>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "220px 1fr" }, gap: 3, alignItems: "flex-start" }}>
        {/* SIDE TABS */}
        <Paper sx={{ borderRadius: 2.5, p: 1, position: { md: "sticky" }, top: { md: 80 } }}>
          <Tabs
            orientation="vertical"
            value={tab}
            onChange={(_, v) => setTab(v)}
            sx={{
              "& .MuiTabs-indicator": { display: "none" },
              "& .MuiTab-root": {
                minHeight: 40,
                px: 1.5, py: 1,
                borderRadius: 1.5,
                justifyContent: "flex-start",
                textTransform: "none",
                fontSize: 13.5,
                fontWeight: 600,
                color: "text.secondary",
                alignItems: "center",
                gap: 1.25,
                "&.Mui-selected": {
                  bgcolor: "#EFF6FF",
                  color: "#1D4ED8",
                  "& .MuiSvgIcon-root": { color: "#2563EB" },
                },
                "&:hover": { bgcolor: "surface.muted" },
              },
            }}
          >
            {TABS.map((t) => (
              <Tab
                key={t.id}
                value={t.id}
                disableRipple
                icon={t.icon}
                iconPosition="start"
                label={t.label}
              />
            ))}
          </Tabs>
        </Paper>

        {/* CONTENT */}
        <Box sx={{ minWidth: 0 }}>

          {tab === "profile" && (
            <>
              <SectionCard
                title="Profile"
                subtitle="This information appears to your team and on outgoing calls."
                footer={
                  <>
                    <Button size="small" sx={{ color: "text.secondary" }}>Cancel</Button>
                    <Button size="small" variant="contained">Save changes</Button>
                  </>
                }
              >
                <FieldRow label="Photo" hint="JPG or PNG, max 2MB">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box sx={{ position: "relative" }}>
                      <Avatar sx={{ width: 64, height: 64, bgcolor: "#2563EB", fontSize: 22, fontWeight: 700 }}>
                        {initial}
                      </Avatar>
                      <IconButton
                        size="small"
                        sx={{
                          position: "absolute", bottom: -4, right: -4,
                          bgcolor: "#fff",
                          border: 1, borderColor: "divider",
                          "&:hover": { bgcolor: "surface.muted" },
                        }}
                      >
                        <PhotoCameraRoundedIcon sx={{ fontSize: 14, color: "text.secondary" }} />
                      </IconButton>
                    </Box>
                    <Button
                      size="small"
                      variant="outlined"
                      sx={{ borderColor: "divider", color: "text.primary", "&:hover": { borderColor: "#CBD5E1", bgcolor: "surface.muted" } }}
                    >
                      Upload new
                    </Button>
                  </Box>
                </FieldRow>

                <Divider />

                <FieldRow label="Display name">
                  <TextField fullWidth size="small" defaultValue={username} />
                </FieldRow>

                <FieldRow label="Email">
                  <TextField fullWidth size="small" defaultValue={`${username}@my-teams.io`} />
                </FieldRow>

                <FieldRow label="Extension">
                  <TextField fullWidth size="small" defaultValue="1001" />
                </FieldRow>

                <FieldRow label="Role">
                  <Select fullWidth size="small" defaultValue="agent">
                    <MenuItem value="agent">Agent</MenuItem>
                    <MenuItem value="supervisor">Supervisor</MenuItem>
                    <MenuItem value="admin">Administrator</MenuItem>
                  </Select>
                </FieldRow>
              </SectionCard>
            </>
          )}

          {tab === "audio" && (
            <>
              <SectionCard
                title="Microphone"
                subtitle="Choose your input device and adjust input level."
              >
                <FieldRow label="Input device">
                  <Select fullWidth size="small" defaultValue="default">
                    <MenuItem value="default">Default — MacBook Pro Microphone</MenuItem>
                    <MenuItem value="usb">Jabra Evolve 75</MenuItem>
                    <MenuItem value="ext">External USB Mic</MenuItem>
                  </Select>
                </FieldRow>
                <FieldRow label="Input level" hint="Adjust mic sensitivity">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <MicRoundedIcon sx={{ color: "text.disabled", fontSize: 18 }} />
                    <Slider
                      value={micLevel}
                      onChange={(_, v) => setMicLevel(v)}
                      sx={{
                        flexGrow: 1,
                        color: "#2563EB",
                        "& .MuiSlider-rail": { color: "#E2E8F0", opacity: 1 },
                      }}
                    />
                    <Typography className="tabular" sx={{ fontSize: 13, fontWeight: 600, color: "text.primary", width: 36 }}>
                      {micLevel}%
                    </Typography>
                  </Box>
                </FieldRow>
                <FieldRow label="Noise suppression" hint="Filters background noise during calls">
                  <ToggleRow title="Enable noise suppression" desc="Recommended for noisy environments" defaultChecked />
                </FieldRow>
              </SectionCard>

              <SectionCard title="Speaker" subtitle="Choose your output device and test playback.">
                <FieldRow label="Output device">
                  <Select fullWidth size="small" defaultValue="default">
                    <MenuItem value="default">Default — MacBook Pro Speakers</MenuItem>
                    <MenuItem value="usb">Jabra Evolve 75</MenuItem>
                    <MenuItem value="bt">AirPods Pro</MenuItem>
                  </Select>
                </FieldRow>
                <FieldRow label="Output level">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <VolumeUpRoundedIcon sx={{ color: "text.disabled", fontSize: 18 }} />
                    <Slider
                      value={speakerLevel}
                      onChange={(_, v) => setSpeakerLevel(v)}
                      sx={{ flexGrow: 1, color: "#2563EB", "& .MuiSlider-rail": { color: "#E2E8F0", opacity: 1 } }}
                    />
                    <Typography className="tabular" sx={{ fontSize: 13, fontWeight: 600, color: "text.primary", width: 36 }}>
                      {speakerLevel}%
                    </Typography>
                  </Box>
                </FieldRow>
                <FieldRow label="Test sound">
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<PlayArrowRoundedIcon />}
                    sx={{ borderColor: "divider", color: "text.primary", "&:hover": { borderColor: "#CBD5E1", bgcolor: "surface.muted" } }}
                  >
                    Play test tone
                  </Button>
                </FieldRow>
              </SectionCard>
            </>
          )}

          {tab === "notifications" && (
            <SectionCard
              title="Notifications"
              subtitle="Choose what events should notify you and how."
            >
              <ToggleRow title="Incoming call alerts"   desc="Show a popup when a new call arrives"             defaultChecked />
              <Divider />
              <ToggleRow title="Missed call reminders"  desc="Notify me when I miss a call"                     defaultChecked />
              <Divider />
              <ToggleRow title="Voicemail notifications" desc="Notify me when a new voicemail is recorded"      defaultChecked />
              <Divider />
              <ToggleRow title="Team activity"          desc="Agents joining, leaving, or changing status" />
              <Divider />
              <ToggleRow title="Email digest"           desc="Daily summary of call activity" defaultChecked />
              <Divider />
              <ToggleRow title="Desktop sound"          desc="Play a sound for new notifications" defaultChecked />
            </SectionCard>
          )}

          {tab === "security" && (
            <>
              <SectionCard
                title="Password"
                subtitle="Use a strong password that you don't use elsewhere."
                footer={<Button size="small" variant="contained">Update password</Button>}
              >
                <FieldRow label="Current password">
                  <TextField
                    fullWidth
                    size="small"
                    type="password"
                    placeholder="••••••••"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <KeyRoundedIcon sx={{ color: "text.disabled", fontSize: 18 }} />
                        </InputAdornment>
                      ),
                    }}
                  />
                </FieldRow>
                <FieldRow label="New password">
                  <TextField fullWidth size="small" type="password" placeholder="At least 12 characters" />
                </FieldRow>
                <FieldRow label="Confirm new password">
                  <TextField fullWidth size="small" type="password" placeholder="Re-enter password" />
                </FieldRow>
              </SectionCard>

              <SectionCard title="Two-factor authentication" subtitle="Protect your account with an additional sign-in step.">
                <ToggleRow title="Authenticator app" desc="Use Google Authenticator, 1Password, or Authy" defaultChecked />
                <Divider />
                <ToggleRow title="SMS code"          desc="Receive a one-time code via text message" />
              </SectionCard>

              <SectionCard title="Active sessions" subtitle="These devices are currently signed in to your account.">
                {[
                  { device: "MacBook Pro · Chrome",     loc: "San Francisco, CA",     icon: <LaptopMacRoundedIcon  fontSize="small" />, current: true,  last: "Active now" },
                  { device: "iPhone 15 · VoIP iOS app", loc: "San Francisco, CA",     icon: <SmartphoneRoundedIcon fontSize="small" />, current: false, last: "2 hours ago" },
                ].map((s, i, arr) => (
                  <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 2, py: 1.5, borderBottom: i === arr.length - 1 ? 0 : 1, borderColor: "divider" }}>
                    <Box
                      sx={{
                        width: 38, height: 38, borderRadius: 1.5,
                        bgcolor: "surface.subtle", color: "text.secondary",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      {s.icon}
                    </Box>
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "text.primary" }}>
                          {s.device}
                        </Typography>
                        {s.current && (
                          <Chip
                            label="This device"
                            size="small"
                            sx={{
                              fontSize: 10.5, fontWeight: 600, height: 18,
                              bgcolor: "#ECFDF5", color: "#047857",
                              borderRadius: 99,
                            }}
                          />
                        )}
                      </Box>
                      <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                        {s.loc} · {s.last}
                      </Typography>
                    </Box>
                    {!s.current && (
                      <Button size="small" sx={{ fontSize: 12.5, color: "#DC2626", "&:hover": { bgcolor: "#FEE2E2" } }}>
                        Revoke
                      </Button>
                    )}
                  </Box>
                ))}
              </SectionCard>
            </>
          )}

        </Box>
      </Box>
    </Layout>
  );
}
