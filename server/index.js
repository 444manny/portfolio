import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import ratelimit from "express-rate-limit";
import { pool } from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());


//Rate limiting middleware
const limiter = ratelimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
});
app.use("/api", limiter);

app.get("/api/health",(req,res)=>{
    res.json({status:"ok", timestamp: new Date().toISOString()});
});

app.get("/api/profile", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM profile");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/api/education/", async (req, res) => {
    try {
        const {rows} = await pool.query("SELECT * FROM education");
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal server error" });
    };
});

app.get("/api/experience/", async(req, res) => {
    try {
        const{rows} = await pool.query(
            "SELECT * FROM experience ORDER BY sort_order ASC"
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Internal server error" });
    }
});

app.get("/api/projects", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM projects ORDER BY sort_order ASC"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

app.get("/api/skills", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM skills ORDER BY sort_order ASC"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch skills" });
  }
});

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "name, email, and message are required" });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please provide a valid email address" });
  }

  try {
    const { rows } = await pool.query(
      "INSERT INTO contact_messages (name, email, message) VALUES ($1, $2, $3) RETURNING id, created_at",
      [name, email, message]
    );
    res.status(201).json({ status: "received", id: rows[0].id, created_at: rows[0].created_at });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to store message" });
  }
});

app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});