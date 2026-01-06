import express from 'express';
import {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  updateMovieStatus,
  deleteMovie,
  getFeaturedMovies,
  getSimilarMovies
} from '../controllers/movieController.js';
import { getMovieReviews } from '../controllers/reviewController.js';
import { authenticate, isUser, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Rutas públicas (deben ir antes de las rutas con parámetros)
router.get('/featured', getFeaturedMovies);
router.get('/', getMovies); // Puede ser público o autenticado

// Rutas con parámetros
router.get('/:id', getMovieById); // Puede ser público o autenticado
router.get('/:id/similar', getSimilarMovies);
router.get('/:id/reviews', getMovieReviews);

// Rutas protegidas
router.post('/', authenticate, isUser, createMovie);
router.put('/:id', authenticate, isUser, updateMovie);
router.patch('/:id/status', authenticate, isAdmin, updateMovieStatus);
router.delete('/:id', authenticate, isAdmin, deleteMovie);

export default router;

