const express = require('express');
const path = require('path');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Initialize database tables
const initDatabase = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(50) NOT NULL UNIQUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS games (
        id SERIAL PRIMARY KEY,
        player1_id INTEGER REFERENCES users(id),
        player2_id INTEGER REFERENCES users(id),
        winner_id INTEGER REFERENCES users(id),
        is_draw BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    console.log('Database tables initialized');
  } catch (err) {
    console.error('Database initialization error:', err);
  }
};

// API Routes
app.post('/api/users', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || name.trim().length === 0) {
      return res.status(400).json({ error: 'Name is required' });
    }
    
    const result = await pool.query(
      'INSERT INTO users (name) VALUES ($1) ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name RETURNING *',
      [name.trim()]
    );
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error creating user:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/games', async (req, res) => {
  try {
    const { player1_name, player2_name, winner_name, is_draw } = req.body;
    
    // Get or create users
    const player1 = await pool.query('SELECT id FROM users WHERE name = $1', [player1_name]);
    const player2 = await pool.query('SELECT id FROM users WHERE name = $1', [player2_name]);
    
    if (player1.rows.length === 0 || player2.rows.length === 0) {
      return res.status(400).json({ error: 'Players not found' });
    }
    
    let winner_id = null;
    if (!is_draw && winner_name) {
      const winner = await pool.query('SELECT id FROM users WHERE name = $1', [winner_name]);
      if (winner.rows.length > 0) {
        winner_id = winner.rows[0].id;
      }
    }
    
    const result = await pool.query(
      'INSERT INTO games (player1_id, player2_id, winner_id, is_draw) VALUES ($1, $2, $3, $4) RETURNING *',
      [player1.rows[0].id, player2.rows[0].id, winner_id, is_draw]
    );
    
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error saving game:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/leaderboard', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        u.name,
        COUNT(g.id) as games_played,
        COUNT(CASE WHEN g.winner_id = u.id THEN 1 END) as wins,
        COUNT(CASE WHEN g.is_draw = true THEN 1 END) as draws,
        COUNT(g.id) - COUNT(CASE WHEN g.winner_id = u.id THEN 1 END) - COUNT(CASE WHEN g.is_draw = true THEN 1 END) as losses
      FROM users u
      LEFT JOIN games g ON (u.id = g.player1_id OR u.id = g.player2_id)
      GROUP BY u.id, u.name
      ORDER BY wins DESC, games_played DESC
    `);
    
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching leaderboard:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Serve static files from the dist directory
app.use(express.static(path.join(__dirname, 'dist')));

// Handle all routes by serving the index.html file (for React Router)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Initialize database and start server
initDatabase().then(() => {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
});
