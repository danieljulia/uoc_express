import Review from '../models/Review.js';
import { updateMovieRating } from './movieController.js';

export const getReviews = async (req, res) => {
  try {
    const { movieId } = req.query;
    const query = movieId ? { movie: movieId } : {};

    const reviews = await Review.find(query)
      .populate('user', 'username')
      .populate('movie', 'title')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener reseñas de una película específica con paginación
export const getMovieReviews = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sort = 'createdAt'
    } = req.query;

    const movieId = req.params.id;
    const query = { movie: movieId };

    const sortOptions = {};
    sortOptions[sort] = -1; // Por defecto descendente (más recientes primero)

    const reviews = await Review.find(query)
      .populate('user', 'username')
      .populate('movie', 'title')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Review.countDocuments(query);

    res.json({
      reviews,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getReviewById = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate('user', 'username')
      .populate('movie', 'title');

    if (!review) {
      return res.status(404).json({ message: 'Reseña no encontrada' });
    }
    res.json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createReview = async (req, res) => {
  try {
    // Verificar si ya existe una reseña del usuario para esta película
    const existingReview = await Review.findOne({
      user: req.user._id,
      movie: req.body.movie
    });

    if (existingReview) {
      return res.status(400).json({ message: 'Ya has realizado una reseña para esta película' });
    }

    const review = new Review({
      ...req.body,
      user: req.user._id
    });

    await review.save();
    await review.populate('user', 'username');
    await review.populate('movie', 'title');

    // Actualizar valoración media de la película
    await updateMovieRating(req.body.movie);

    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Reseña no encontrada' });
    }

    // Solo el autor o admin puede actualizar
    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'No tienes permisos para actualizar esta reseña' });
    }

    Object.assign(review, req.body);
    await review.save();
    await review.populate('user', 'username');
    await review.populate('movie', 'title');

    // Actualizar valoración media
    await updateMovieRating(review.movie);

    res.json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Reseña no encontrada' });
    }

    // Solo el autor o admin puede eliminar
    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'No tienes permisos para eliminar esta reseña' });
    }

    const movieId = review.movie;
    await Review.findByIdAndDelete(req.params.id);

    // Actualizar valoración media
    await updateMovieRating(movieId);

    res.json({ message: 'Reseña eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

