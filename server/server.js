require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

const API_KEY = process.env.NEWS_API_KEY;
const BASE_URL = "https://newsapi.org/v2";

// General news
app.get("/api/general", async (req, res) => {
  try {
    const response = await fetch(
      `${BASE_URL}/top-headlines?country=us&category=general&apiKey=${API_KEY}`
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Category news
app.get("/api/category/:category", async (req, res) => {
  try {
    const { category } = req.params;

    const response = await fetch(
      `${BASE_URL}/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Search news
app.get("/api/search", async (req, res) => {
  try {
    const { q } = req.query;

    const response = await fetch(
      `${BASE_URL}/everything?q=${encodeURIComponent(
        q
      )}&pageSize=20&apiKey=${API_KEY}`
    );

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});