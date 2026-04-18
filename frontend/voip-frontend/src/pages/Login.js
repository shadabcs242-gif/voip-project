import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Paper, Typography } from "@mui/material";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
  try {
    const res = await axios.post("http://localhost:5000/login", {
      username: username.trim(),
      password: password.trim(),
    });

    console.log("LOGIN RESPONSE:", res.data); // 🔥 DEBUG

    if (res.data.success === true) {
      localStorage.setItem("user", JSON.stringify(res.data.user));

      console.log("Navigating to dashboard..."); // 🔥 DEBUG

      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    alert("Server error");
  }
};

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f4f6f8"
    }}>
      <Paper elevation={6} style={{ padding: "40px", width: "350px" }}>
        <Typography variant="h5" gutterBottom>
          VoIP System Login
        </Typography>

        <TextField
          fullWidth
          label="Username"
          margin="normal"
          onChange={(e) => setUsername(e.target.value)}
        />

        <TextField
          fullWidth
          label="Password"
          type="password"
          margin="normal"
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          fullWidth
          variant="contained"
          style={{ marginTop: "20px" }}
          onClick={handleLogin}
        >
          Login
        </Button>
      </Paper>
    </div>
  );
}