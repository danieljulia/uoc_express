import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  published: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    enum: ['movie', 'series'],
    required: true
  },
  synopsis: {
    type: String,
    required: true
  },
  releaseYear: {
    type: Number,
    required: true
  },
  duration: {
    type: Number, // en minutos, solo para películas
    default: null
  },
  seasons: {
    type: Number, // solo para series
    default: null
  },
  episodes: {
    type: Number, // solo para series
    default: null
  },
  genres: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Genre'
  }],
  originalLanguage: {
    type: String,
    required: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  directors: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artist'
  }],
  writers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artist'
  }],
  cast: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artist'
  }],
  posterImage: {
    type: String,
    default: ''
  },
  trailerUrl: {
    type: String,
    default: ''
  },
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  featured: {
    type: Boolean,
    default: false
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Índices para búsqueda
movieSchema.index({ title: 'text', synopsis: 'text', tags: 'text' });
movieSchema.index({ releaseYear: 1 });
movieSchema.index({ type: 1 });
movieSchema.index({ featured: 1 });
movieSchema.index({ published: 1 });

const Movie = mongoose.model('Movie', movieSchema);

export default Movie;

