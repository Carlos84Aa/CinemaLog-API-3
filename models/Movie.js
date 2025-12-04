const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  year: {
    type: Number,
    required: true,
    min: 1800,
    max: 2100
  },
  genre: {
    type: String,
    required: true,
    trim: true
  },
  director: {
    type: String,
    required: true,
    trim: true
  },
  rating: {
    type: Number,
    required: true,
    min: 0,
    max: 5,
    default: 0
  },
  synopsis: {
    type: String,
    required: true,
    trim: true
  },
  posterUrl: {
    type: String,
    default: 'https://via.placeholder.com/300x450'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Movie', movieSchema);