import Movie from '../models/Movie.js';
import Review from '../models/Review.js';

// Obtener todas las películas con filtros, paginación y ordenación
export const getMovies = async (req, res) => {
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
      language, // Alias para originalLanguage
      sortBy,
      sortOrder,
      sort, // Alias para sortBy (RF_7)
      order, // Alias para sortOrder (RF_7)
      published = true
    } = req.query;

    const query = {};

    // Filtro de publicación (solo admin puede ver no publicadas)
    if (req.user?.role === 'admin') {
      if (published !== undefined) {
        query.published = published === 'true';
      }
    } else {
      query.published = true;
    }

    // Filtros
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
    // Aceptar tanto originalLanguage como language
    const languageValue = originalLanguage || language;
    if (languageValue) {
      query.originalLanguage = { $regex: languageValue, $options: 'i' };
    }

    // Aceptar tanto sortBy/sortOrder como sort/order (RF_7)
    const sortField = sortBy || sort || 'createdAt';
    const sortDirection = sortOrder || order || 'desc';

    const sortOptions = {};
    sortOptions[sortField] = sortDirection === 'asc' ? 1 : -1;

    const movies = await Movie.find(query)
      .populate('genres', 'name')
      .populate('directors', 'name image')
      .populate('writers', 'name image')
      .populate('cast', 'name image')
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Movie.countDocuments(query);

    res.json({
      movies,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener película por ID
export const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id)
      .populate('genres', 'name')
      .populate('directors', 'name image biography birthDate roles')
      .populate('writers', 'name image biography birthDate roles')
      .populate('cast', 'name image biography birthDate roles');

    if (!movie) {
      return res.status(404).json({ message: 'Película no encontrada' });
    }

    // Solo mostrar si está publicada o es admin
    if (!movie.published && req.user?.role !== 'admin') {
      return res.status(404).json({ message: 'Película no encontrada' });
    }

    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Crear nueva película
export const createMovie = async (req, res) => {
  try {
    // Mapear campos del frontend a los nombres del modelo
    const movieData = {
      title: req.body.title,
      type: req.body.type,
      synopsis: req.body.synopsis,
      releaseYear: req.body.releaseYear || req.body.year, // Aceptar ambos nombres
      originalLanguage: req.body.originalLanguage || req.body.language, // Aceptar ambos nombres
      duration: req.body.duration,
      seasons: req.body.seasons,
      episodes: req.body.episodes,
      genres: req.body.genres || [],
      tags: req.body.tags || [],
      directors: req.body.directors || [],
      writers: req.body.writers || [],
      cast: req.body.cast || [],
      posterImage: req.body.posterImage || req.body.poster, // Aceptar ambos nombres
      trailerUrl: req.body.trailerUrl || req.body.trailer, // Aceptar ambos nombres
      createdBy: req.user._id,
      published: req.user.role === 'admin' ? (req.body.published || false) : false
    };

    const movie = new Movie(movieData);
    await movie.save();
    await movie.populate('genres', 'name');
    await movie.populate('directors', 'name image');
    await movie.populate('writers', 'name image');
    await movie.populate('cast', 'name image');

    res.status(201).json(movie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar película
export const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Película no encontrada' });
    }

    // Solo el creador o admin puede actualizar
    if (movie.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'No tienes permisos para actualizar esta película' });
    }

    // Mapear campos del frontend a los nombres del modelo
    const updateData = { ...req.body };
    if (updateData.year !== undefined) {
      updateData.releaseYear = updateData.year;
      delete updateData.year;
    }
    if (updateData.language !== undefined) {
      updateData.originalLanguage = updateData.language;
      delete updateData.language;
    }
    if (updateData.poster !== undefined) {
      updateData.posterImage = updateData.poster;
      delete updateData.poster;
    }
    if (updateData.trailer !== undefined) {
      updateData.trailerUrl = updateData.trailer;
      delete updateData.trailer;
    }

    Object.assign(movie, updateData);
    await movie.save();
    await movie.populate('genres', 'name');
    await movie.populate('directors', 'name image');
    await movie.populate('writers', 'name image');
    await movie.populate('cast', 'name image');

    res.json(movie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar estado de película (published, featured) - Solo Admin
export const updateMovieStatus = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Película no encontrada' });
    }

    // Actualizar solo published y featured
    if (req.body.published !== undefined) {
      movie.published = req.body.published;
    }
    if (req.body.featured !== undefined) {
      movie.featured = req.body.featured;
    }

    await movie.save();
    await movie.populate('genres', 'name');
    await movie.populate('directors', 'name image');
    await movie.populate('writers', 'name image');
    await movie.populate('cast', 'name image');

    res.json(movie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Eliminar película
export const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: 'Película no encontrada' });
    }

    // Solo el creador o admin puede eliminar
    if (movie.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'No tienes permisos para eliminar esta película' });
    }

    await Movie.findByIdAndDelete(req.params.id);
    await Review.deleteMany({ movie: req.params.id });

    res.json({ message: 'Película eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener películas destacadas
export const getFeaturedMovies = async (req, res) => {
  try {
    const movies = await Movie.find({ featured: true, published: true })
      .populate('genres', 'name')
      .populate('directors', 'name image')
      .limit(5)
      .sort({ createdAt: -1 });

    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener películas similares
export const getSimilarMovies = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id).populate('genres directors cast');

    if (!movie) {
      return res.status(404).json({ message: 'Película no encontrada' });
    }

    const genreIds = movie.genres.map(g => g._id);
    const directorIds = movie.directors.map(d => d._id);
    const castIds = movie.cast.map(c => c._id);

    const similarMovies = await Movie.find({
      _id: { $ne: movie._id },
      published: true,
      $or: [
        { genres: { $in: genreIds } },
        { directors: { $in: directorIds } },
        { cast: { $in: castIds } }
      ]
    })
      .populate('genres', 'name')
      .populate('directors', 'name image')
      .limit(3)
      .sort({ averageRating: -1 });

    res.json(similarMovies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener películas del usuario
export const getUserMovies = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      published
    } = req.query;

    const userId = req.user._id;
    const query = { createdBy: userId };

    // Filtro por estado de publicación (RF_10)
    if (published !== undefined) {
      query.published = published === 'true';
    }

    const movies = await Movie.find(query)
      .populate('genres', 'name')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Movie.countDocuments(query);

    res.json({
      movies,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Actualizar valoración media de una película
export const updateMovieRating = async (movieId) => {
  try {
    const reviews = await Review.find({ movie: movieId });
    if (reviews.length === 0) {
      await Movie.findByIdAndUpdate(movieId, { averageRating: 0 });
      return;
    }

    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = (totalRating / reviews.length).toFixed(1);

    await Movie.findByIdAndUpdate(movieId, { averageRating: parseFloat(averageRating) });
  } catch (error) {
    console.error('Error actualizando valoración:', error);
  }
};

