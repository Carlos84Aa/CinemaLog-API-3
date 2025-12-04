require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cinemalog';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
const movieRoutes = require('./routes/movies');
app.use('/api/movies', movieRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: '🎬 CinemaLog API v1.0',
    endpoints: {
      movies: '/api/movies',
      getAll: 'GET /api/movies',
      getById: 'GET /api/movies/:id',
      create: 'POST /api/movies',
      update: 'PUT /api/movies/:id',
      delete: 'DELETE /api/movies/:id'
    }
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});