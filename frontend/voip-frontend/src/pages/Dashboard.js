import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  Card,
  CardContent,
  Grid
} from "@mui/material";

export default function Dashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) navigate("/");

    axios.get("http://localhost:5000/users")
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.error(err);
        alert("Error fetching users");
      });
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <Box sx={{ display: "flex" }}>
      
      <Drawer variant="permanent" sx={{ width: 200 }}>
        <Toolbar />
        <List>
          <ListItem button>
            <ListItemText primary="Dashboard" />
          </ListItem>
          <ListItem button>
            <ListItemText primary="Rooms" />
          </ListItem>
          <ListItem button onClick={logout}>
            <ListItemText primary="Logout" />
          </ListItem>
        </List>
      </Drawer>

      <Box sx={{ flexGrow: 1 }}>

        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6">VoIP Dashboard</Typography>
          </Toolbar>
        </AppBar>

        <Box sx={{ padding: 3 }}>

          <Grid container spacing={2}>
            <Grid item xs={4}>
              <Card>
                <CardContent>
                  <Typography>Total Users</Typography>
                  <Typography variant="h5">{users.length}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Button
            variant="contained"
            color="success"
            sx={{ marginTop: 3 }}
            onClick={() => alert("Asterisk integration next")}
          >
            Join Call
          </Button>

          <Box sx={{ marginTop: 4 }}>
            <Typography variant="h6">Active Users</Typography>

            {users.map((u, i) => (
              <Card key={i} sx={{ marginTop: 1 }}>
                <CardContent>
                  {u.username} - {u.status}
                </CardContent>
              </Card>
            ))}
          </Box>

        </Box>
      </Box>
    </Box>
  );
}