import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Movie from './models/Movie.js';
import Artist from './models/Artist.js';

dotenv.config();

const app = express();
app.use(express.json());

// Conectar a MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Error conectando MongoDB:', err));

// GET - Obtener todas las películas (con populate)
app.get('/api/movies', async (req, res) => {
  try {
    const movies = await Movie.find()
      .populate('director', 'nombre')
      .populate('reparto', 'nombre');
    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Obtener película por ID (con populate completo)
app.get('/api/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id)
      .populate('director', 'nombre fechaNacimiento biografia')
      .populate('reparto', 'nombre fechaNacimiento biografia roles');
    
    if (!movie) {
      return res.status(404).json({ error: 'Película no encontrada' });
    }
    res.json(movie);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Buscar películas por artista (nombre)
app.get('/api/movies/artist/:nombre', async (req, res) => {
  try {
    const nombreArtista = req.params.nombre;
    
    // Buscar artista por nombre (case insensitive)
    const artista = await Artist.findOne({ 
      nombre: new RegExp(nombreArtista, 'i') 
    });

    if (!artista) {
      return res.status(404).json({ 
        error: 'Artista no encontrado',
        buscado: nombreArtista 
      });
    }

    // Buscar películas donde el artista es director O está en el reparto
    const movies = await Movie.find({
      $or: [
        { director: artista._id },
        { reparto: artista._id }
      ]
    })
    .populate('director', 'nombre')
    .populate('reparto', 'nombre');

    res.json({
      artista: {
        nombre: artista.nombre,
        roles: artista.roles
      },
      peliculas: movies,
      total: movies.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Buscar películas por director
app.get('/api/movies/director/:nombre', async (req, res) => {
  try {
    const nombreDirector = req.params.nombre;
    
    const director = await Artist.findOne({ 
      nombre: new RegExp(nombreDirector, 'i'),
      roles: 'director'
    });

    if (!director) {
      return res.status(404).json({ 
        error: 'Director no encontrado',
        buscado: nombreDirector 
      });
    }

    const movies = await Movie.find({ director: director._id })
      .populate('director', 'nombre')
      .populate('reparto', 'nombre');

    res.json({
      director: director.nombre,
      peliculas: movies,
      total: movies.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Todos los artistas
app.get('/api/artists', async (req, res) => {
  try {
    const artists = await Artist.find().sort('nombre');
    res.json(artists);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Artista por ID con sus películas
app.get('/api/artists/:id', async (req, res) => {
  try {
    const artist = await Artist.findById(req.params.id);
    
    if (!artist) {
      return res.status(404).json({ error: 'Artista no encontrado' });
    }

    // Buscar películas donde participa
    const peliculasComoDirector = await Movie.find({ director: artist._id })
      .select('titulo anio tipo');
    
    const peliculasComoActor = await Movie.find({ reparto: artist._id })
      .select('titulo anio tipo');

    res.json({
      artista: artist,
      peliculasComoDirector,
      peliculasComoActor,
      totalPeliculas: peliculasComoDirector.length + peliculasComoActor.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Crear nueva película
app.post('/api/movies', async (req, res) => {
  try {
    const newMovie = await Movie.create(req.body);
    const populated = await Movie.findById(newMovie._id)
      .populate('director', 'nombre')
      .populate('reparto', 'nombre');
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Ruta raíz con documentación
app.get('/', (req, res) => {
  res.json({
    message: 'API de Catálogo de Películas',
    endpoints: {
      'GET /api/movies': 'Obtener todas las películas',
      'GET /api/movies/:id': 'Obtener película por ID',
      'GET /api/movies/artist/:nombre': 'Buscar películas por artista',
      'GET /api/movies/director/:nombre': 'Buscar películas por director',
      'GET /api/artists': 'Obtener todos los artistas',
      'GET /api/artists/:id': 'Obtener artista con sus películas',
      'POST /api/movies': 'Crear nueva película'
    },
    ejemplos: {
      buscarPorArtista: '/api/movies/artist/DiCaprio',
      buscarPorDirector: '/api/movies/director/Nolan'
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log(`Documentación: http://localhost:${PORT}`);
});
