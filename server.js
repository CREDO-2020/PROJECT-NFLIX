// // server.js
import express from 'express';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const TMDB_API_KEY = process.env.TMDB_API_KEY;

// Serve static files
app.use(express.static('public'));

// Get popular movies from TMDB
app.get('/api/popular', async (req, res) => {
  const page = req.query.page || 1;
  try {
    const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=${page}`);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error('Error fetching popular movies:', err);
    res.status(500).json({ error: 'Failed to fetch data from TMDB' });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
