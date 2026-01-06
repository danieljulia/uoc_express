import express from 'express';
import {
  getGenres,
  getGenreById,
  createGenre,
  updateGenre,
  deleteGenre
} from '../controllers/genreController.js';
import { authenticate, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getGenres);
router.get('/:id', getGenreById);
router.post('/', authenticate, isAdmin, createGenre);
router.put('/:id', authenticate, isAdmin, updateGenre);
router.delete('/:id', authenticate, isAdmin, deleteGenre);

export default router;

