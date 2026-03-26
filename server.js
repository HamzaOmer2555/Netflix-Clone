// server.js
const express = require("express");
const path = require("path");

const app = express();
const TMDB_KEY = process.env.TMDB_V3_API_KEY;
const publicPath = path.join(__dirname, "public");

app.use(express.static(publicPath));

// Endpoint to get genres
app.get("/api/genres", async (req, res) => {
  try {
    const url = new URL("https://api.themoviedb.org/3/genre/movie/list");
    url.searchParams.append("api_key", TMDB_KEY);

    const response = await fetch(url); // built-in fetch
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Endpoint to get movies by genre
app.get("/api/movies", async (req, res) => {
  try {
    const { with_genres, page } = req.query;
    const url = new URL("https://api.themoviedb.org/3/discover/movie");
    url.searchParams.append("api_key", TMDB_KEY);
    if (with_genres) url.searchParams.append("with_genres", with_genres);
    if (page) url.searchParams.append("page", page);

    const response = await fetch(url); // built-in fetch
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/", (req, res) => res.sendFile(path.join(publicPath, "home.html")));
app.get("/:id", (req, res) => res.sendFile(path.join(publicPath, "movie.html")));

app.listen(3000, () => console.log("Server running on port 3000"));
