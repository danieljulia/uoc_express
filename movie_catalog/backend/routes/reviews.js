import express from 'express';
import {
  getReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview
} from '../controllers/reviewController.js';
import { authenticate, isUser, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getReviews);
router.get('/:id', getReviewById);
router.post('/', authenticate, isUser, createReview);
router.put('/:id', authenticate, isUser, updateReview);
// DELETE permite User (su propia reseña) o Admin (cualquier reseña)
router.delete('/:id', authenticate, isUser, deleteReview);

export default router;

