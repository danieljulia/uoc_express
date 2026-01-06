import express from 'express';
import {
  getArtists,
  getArtistById,
  createArtist,
  updateArtist,
  deleteArtist
} from '../controllers/artistController.js';
import { authenticate, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getArtists);
router.get('/:id', getArtistById);
router.post('/', authenticate, isAdmin, createArtist);
router.put('/:id', authenticate, isAdmin, updateArtist);
router.delete('/:id', authenticate, isAdmin, deleteArtist);

export default router;

