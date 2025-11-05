import express from 'express';
import database from './database.js';

const db = database;

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Routes

// GET - Get all users
app.get('/api/mahasiswa/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM mahasiswa ORDER BY id');
    res.json({
      success: true,
      data: result.rows,
      count: result.rowCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// GET - Get user by ID
app.get('/api/mahasiswa/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query('SELECT * FROM mahasiswa WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Mahasiswa not found'
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// POST - Create new user
app.post('/api/mahasiswa/', async (req, res) => {
  try {
    const { name, nim, jurusan } = req.body;
    
    const result = await db.query(
      'INSERT INTO mahasiswa (name, nim, jurusan) VALUES ($1, $2, $3) RETURNING *',
      [name, nim, jurusan]
    );

    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Mahasiswa created successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// PUT - Update user
app.put('/api/mahasiswa/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, nim, jurusan } = req.body;

    const result = await db.query(
      'UPDATE mahasiswa SET name = $1, nim = $2, jurusan = $3 WHERE id = $4 RETURNING *',
      [name, nim, jurusan, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Mahasiswa not found'
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
      message: 'Mahasiswa updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// DELETE - Delete user
app.delete('/api/mahasiswa/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query(
      'DELETE FROM mahasiswa WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Mahasiswa not found'
      });
    }

    res.json({
      success: true,
      message: 'Mahasiswa deleted successfully',
      data: result.rows[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Health check
app.get('/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ 
      success: true, 
      message: 'Database connection is healthy',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Database connection failed'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Make sure PostgreSQL container is running!');
});