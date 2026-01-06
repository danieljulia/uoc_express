import express from 'express';
import User from '../models/User.js';
import Movie from '../models/Movie.js';
import { authenticate, isUser, isAdmin } from '../middleware/auth.js';
import { getMe } from '../controllers/authController.js';
import { getUserMovies } from '../controllers/movieController.js';

const router = express.Router();

// Obtener usuario actual
router.get('/me', authenticate, isUser, getMe);

// Obtener películas del usuario actual
router.get('/me/movies', authenticate, isUser, getUserMovies);

// Obtener usuarios contribuidores (público)
router.get('/contributors', async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    // Obtener usuarios que han creado al menos una película
    const usersWithMovies = await Movie.distinct('createdBy');
    
    const users = await User.find({ _id: { $in: usersWithMovies } })
      .select('username email createdAt')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    // Contar películas por usuario
    const usersWithCounts = await Promise.all(
      users.map(async (user) => {
        const count = await Movie.countDocuments({ createdBy: user._id });
        return {
          ...user.toObject(),
          moviesCount: count
        };
      })
    );

    const total = usersWithMovies.length;

    res.json({
      contributors: usersWithCounts,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener todos los usuarios (solo admin)
router.get('/', authenticate, isAdmin, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Obtener usuario por ID (solo admin)
router.get('/:id', authenticate, isAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

