const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

// DB CONNECTION
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "voip_db",
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected");
});

// LOGIN API
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username=? AND password=?";
  db.query(sql, [username, password], (err, result) => {
    if (err) return res.send({ success: false });

    if (result.length > 0) {
      const token = jwt.sign({ user: result[0] }, "secretkey");

      res.send({
        success: true,
        token,
        user: result[0],
      });
    } else {
      res.send({ success: false });
    }
  });
});

// GET USERS API
app.get("/users", (req, res) => {
  db.query("SELECT username, status FROM users", (err, result) => {
    if (err) return res.send([]);

    res.send(result);
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));


// 🔹 Get all users
app.get("/users", (req, res) => {
  const sql = "SELECT username, status FROM users";

  db.query(sql, (err, result) => {
    if (err) {
      return res.json({ error: err });
    }
    res.json(result);
  });
});


