import express from 'express';
import Movie from '../models/Movie.js';

const router = express.Router();

// API pública de solo lectura
router.get('/movies', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      title,
      type,
      releaseYear,
      genre,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const query = { published: true }; // Solo obras publicadas

    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }
    if (type) {
      query.type = type;
    }
    if (releaseYear) {
      query.releaseYear = parseInt(releaseYear);
    }
    if (genre) {
      query.genres = genre;
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    const movies = await Movie.find(query)
      .populate('genres', 'name')
      .populate('directors', 'name')
      .populate('cast', 'name')
      .select('-createdBy -published') // Ocultar campos internos
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Movie.countDocuments(query);

    res.json({
      movies,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findOne({
      _id: req.params.id,
      published: true
    })
      .populate('genres', 'name')
      .populate('directors', 'name image biography')
      .populate('writers', 'name image biography')
      .populate('cast', 'name image biography')
      .select('-createdBy -published');

    if (!movie) {
      return res.status(404).json({ message: 'Película no encontrada' });
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

