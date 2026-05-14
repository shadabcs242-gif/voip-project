import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { API_URL } from "../api/config";
import {
  Box,
  Button,
  Paper,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Alert,
  CircularProgress,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

import PhoneInTalkRoundedIcon from "@mui/icons-material/PhoneInTalkRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e?.preventDefault?.();
    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/login`, {
        username: username.trim(),
        password: password.trim(),
      });

      if (res.data.success === true) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        navigate("/dashboard");
      } else {
        setError("Invalid username or password.");
      }
    } catch (err) {
      setError("Cannot reach server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: <BoltRoundedIcon fontSize="small" />,         text: "Crystal-clear HD calling" },
    { icon: <GroupsRoundedIcon fontSize="small" />,       text: "Unified agent management" },
    { icon: <VerifiedUserRoundedIcon fontSize="small" />, text: "Enterprise-grade security" },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        bgcolor: "background.default",
      }}
    >
      {/* LEFT - BRAND PANEL */}
      <Box
        sx={{
          flex: 1,
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          p: 6,
          color: "#fff",
          background:
            "radial-gradient(circle at 0% 0%, #1E3A8A 0%, transparent 50%), " +
            "radial-gradient(circle at 100% 100%, #0D9488 0%, transparent 50%), " +
            "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Subtle grid overlay */}
        <Box
          sx={{
            position: "absolute", inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), " +
              "linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            pointerEvents: "none",
          }}
        />

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, position: "relative" }}>
          <Box
            sx={{
              width: 40, height: 40, borderRadius: 1.5,
              background: "linear-gradient(135deg, #2563EB 0%, #0D9488 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 8px 24px rgba(37, 99, 235, 0.4)",
            }}
          >
            <PhoneInTalkRoundedIcon sx={{ fontSize: 22 }} />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: 18, lineHeight: 1.1 }}>
              VoIP Console
            </Typography>
            <Typography sx={{ fontSize: 12, color: "#94A3B8", letterSpacing: 0.4 }}>
              MY_TEAMS · v1.0
            </Typography>
          </Box>
        </Box>

        <Box sx={{ position: "relative", maxWidth: 460 }}>
          <Typography sx={{ fontSize: 38, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em", mb: 2 }}>
            The modern command center for your call operations.
          </Typography>
          <Typography sx={{ fontSize: 15, color: "#CBD5E1", lineHeight: 1.6, mb: 4 }}>
            Run your team, monitor live calls, and manage agents — all from a single, dependable workspace.
          </Typography>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            {features.map((f) => (
              <Box key={f.text} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Box
                  sx={{
                    width: 32, height: 32, borderRadius: 1.5,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    bgcolor: "rgba(37, 99, 235, 0.18)",
                    color: "#60A5FA",
                    border: "1px solid rgba(96, 165, 250, 0.25)",
                  }}
                >
                  {f.icon}
                </Box>
                <Typography sx={{ fontSize: 14, color: "#E2E8F0" }}>{f.text}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Typography sx={{ fontSize: 12, color: "#64748B", position: "relative" }}>
          © {new Date().getFullYear()} MY_TEAMS. All rights reserved.
        </Typography>
      </Box>

      {/* RIGHT - FORM PANEL */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 3, sm: 6 },
        }}
      >
        <Paper
          elevation={0}
          component="form"
          onSubmit={handleLogin}
          sx={{
            width: "100%",
            maxWidth: 420,
            p: { xs: 3, sm: 5 },
            borderRadius: 3,
            border: 1, borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Typography sx={{ fontSize: 24, fontWeight: 700, color: "text.primary", mb: 0.5 }}>
            Welcome back
          </Typography>
          <Typography sx={{ fontSize: 14, color: "text.secondary", mb: 3.5 }}>
            Sign in to access your VoIP console.
          </Typography>

          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 2.5,
                borderRadius: 2,
                fontSize: 13,
                border: "1px solid #FECACA",
                "& .MuiAlert-icon": { color: "#DC2626" },
              }}
            >
              {error}
            </Alert>
          )}

          <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: "text.primary", mb: 0.75 }}>
            Username
          </Typography>
          <TextField
            fullWidth
            size="small"
            placeholder="agent.name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonRoundedIcon sx={{ color: "text.disabled", fontSize: 18 }} />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />

          <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: "text.primary", mb: 0.75 }}>
            Password
          </Typography>
          <TextField
            fullWidth
            size="small"
            type={showPw ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockRoundedIcon sx={{ color: "text.disabled", fontSize: 18 }} />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setShowPw((v) => !v)} edge="end">
                    {showPw
                      ? <VisibilityOffRoundedIcon sx={{ fontSize: 18, color: "text.disabled" }} />
                      : <VisibilityRoundedIcon sx={{ fontSize: 18, color: "text.disabled" }} />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ mb: 1.5 }}
          />

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5 }}>
            <FormControlLabel
              control={<Checkbox size="small" defaultChecked sx={{ p: 0.5 }} />}
              label={<Typography sx={{ fontSize: 13, color: "text.secondary" }}>Remember me</Typography>}
              sx={{ ml: -0.5 }}
            />
            <Typography
              component="a"
              href="#"
              sx={{
                fontSize: 13, fontWeight: 600, color: "primary.main",
                textDecoration: "none",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Forgot password?
            </Typography>
          </Box>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            disabled={loading}
            sx={{
              py: 1.25,
              fontSize: 14,
              fontWeight: 600,
              borderRadius: 2,
              background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
              "&:hover": {
                background: "linear-gradient(135deg, #1D4ED8 0%, #1E40AF 100%)",
                boxShadow: "0 8px 20px rgba(37, 99, 235, 0.3)",
              },
            }}
          >
            {loading
              ? <CircularProgress size={20} sx={{ color: "#fff" }} />
              : "Sign in"}
          </Button>

          <Typography sx={{ fontSize: 12, color: "text.disabled", textAlign: "center", mt: 3 }}>
            Protected by enterprise SSO · v1.0
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
