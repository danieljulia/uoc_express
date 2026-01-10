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
      year, // Alias para releaseYear
      genre,
      originalLanguage,
      language, // RF_7: soporte para language
      sortBy,
      sortOrder,
      sort, // RF_7: alias para sortBy
      order // RF_7: alias para sortOrder
    } = req.query;

    const query = { published: true }; // Solo obras publicadas

    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }
    if (type) {
      query.type = type;
    }
    // Aceptar tanto releaseYear como year
    const yearValue = releaseYear || year;
    if (yearValue) {
      query.releaseYear = parseInt(yearValue);
    }
    if (genre) {
      query.genres = genre;
    }
    // RF_7: Aceptar tanto originalLanguage como language
    const languageValue = originalLanguage || language;
    if (languageValue) {
      query.originalLanguage = { $regex: languageValue, $options: 'i' };
    }

    // RF_7: Aceptar tanto sortBy/sortOrder como sort/order
    const sortField = sortBy || sort || 'createdAt';
    const sortDirection = sortOrder || order || 'desc';

    const sortOptions = {};
    sortOptions[sortField] = sortDirection === 'asc' ? 1 : -1;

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

