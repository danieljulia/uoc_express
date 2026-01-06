import express from 'express';
import cors from 'cors';
import movieRoutes from './routes/movies.js';
import artistRoutes from './routes/artists.js';
import genreRoutes from './routes/genres.js';
import userRoutes from './routes/users.js';
import reviewRoutes from './routes/reviews.js';
import authRoutes from './routes/auth.js';
import publicApiRoutes from './routes/publicApi.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/public', publicApiRoutes);
app.use('/api/movies', movieRoutes);
app.use('/api/artists', artistRoutes);
app.use('/api/genres', genreRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reviews', reviewRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'API del Catálogo de Películas y Series' });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Error interno del servidor', error: err.message });
});

export default app;


