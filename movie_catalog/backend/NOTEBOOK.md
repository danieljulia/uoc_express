# Guía de Desarrollo del Backend - Catálogo de Películas y Series

Esta guía te llevará paso a paso en la construcción del backend para una plataforma de catálogo de películas y series usando Node.js, Express y MongoDB.

## Tabla de Contenidos

1. [Configuración Inicial del Proyecto](#1-configuración-inicial-del-proyecto)
2. [Configuración de Base de Datos](#2-configuración-de-base-de-datos)
3. [Creación de Modelos](#3-creación-de-modelos)
4. [Implementación de Autenticación](#4-implementación-de-autenticación)
5. [Creación de Middleware](#5-creación-de-middleware)
6. [Implementación de Controladores](#6-implementación-de-controladores)
7. [Definición de Rutas](#7-definición-de-rutas)
8. [Configuración de la Aplicación Express](#8-configuración-de-la-aplicación-express)
9. [Scripts de Utilidad](#9-scripts-de-utilidad)
10. [Implementación de Tests](#10-implementación-de-tests)

---

## 1. Configuración Inicial del Proyecto

### Paso 1.1: Crear la estructura de carpetas

Crea la siguiente estructura de directorios:

```
backend/
├── controllers/
├── models/
├── routes/
├── middleware/
├── scripts/
└── __tests__/
    └── routes/
```

### Paso 1.2: Inicializar el proyecto Node.js

```bash
cd backend
npm init -y
```

### Paso 1.3: Configurar package.json

Edita `package.json` y agrega:

```json
{
  "name": "movies-backend",
  "version": "1.0.0",
  "description": "Backend API para catálogo de películas y series",
  "main": "server.js",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "seed": "node scripts/seed.js",
    "test": "NODE_ENV=test node --experimental-vm-modules node_modules/jest/bin/jest.js"
  }
}
```

**Nota importante**: `"type": "module"` permite usar import/export en lugar de require/module.exports.

### Paso 1.4: Instalar dependencias

```bash
# Dependencias principales
npm install express mongoose bcryptjs jsonwebtoken dotenv cors express-validator

# Dependencias de desarrollo
npm install --save-dev nodemon jest supertest @jest/globals
```

**Explicación de dependencias**:
- `express`: Framework web para Node.js
- `mongoose`: ODM para MongoDB
- `bcryptjs`: Encriptación de contraseñas
- `jsonwebtoken`: Generación y verificación de tokens JWT
- `dotenv`: Gestión de variables de entorno
- `cors`: Habilitar CORS para peticiones desde el frontend
- `express-validator`: Validación de datos de entrada
- `nodemon`: Reinicio automático del servidor en desarrollo
- `jest` y `supertest`: Framework de testing

### Paso 1.5: Crear archivo .env

Crea un archivo `.env` en la raíz del backend:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/movies_catalog
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

**Importante**: Nunca subas el archivo `.env` a Git. Asegúrate de tenerlo en `.gitignore`.

---

## 2. Configuración de Base de Datos

### Paso 2.1: Instalar MongoDB

Si no tienes MongoDB instalado:

- **Windows/Mac**: Descarga desde [mongodb.com](https://www.mongodb.com/try/download/community)
- **Linux**: `sudo apt-get install mongodb` (Ubuntu/Debian)

### Paso 2.2: Iniciar MongoDB

```bash
# En Windows/Mac (si instalaste como servicio, se inicia automáticamente)
# En Linux:
sudo systemctl start mongodb
```

### Paso 2.3: Crear server.js

Crea `server.js` en la raíz del backend:

```javascript
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from './app.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/movies_catalog')
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error conectando a MongoDB:', err));

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
```

**Explicación**:
- `dotenv.config()` carga las variables del archivo `.env`
- `mongoose.connect()` establece la conexión con MongoDB
- `app.listen()` inicia el servidor Express

---

## 3. Creación de Modelos

Los modelos definen la estructura de los documentos en MongoDB usando Mongoose.

### Paso 3.1: Modelo Genre (Género)

Crea `models/Genre.js`:

```javascript
import mongoose from 'mongoose';

const genreSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  }
}, {
  timestamps: true
});

const Genre = mongoose.model('Genre', genreSchema);

export default Genre;
```

**Conceptos clave**:
- `Schema`: Define la estructura del documento
- `required: true`: Campo obligatorio
- `unique: true`: Valor único en la colección
- `timestamps: true`: Agrega automáticamente `createdAt` y `updatedAt`

### Paso 3.2: Modelo Artist (Artista)

Crea `models/Artist.js`:

```javascript
import mongoose from 'mongoose';

const artistSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  birthDate: {
    type: Date
  },
  biography: {
    type: String
  },
  image: {
    type: String
  },
  roles: [{
    type: String,
    enum: ['actor', 'director', 'writer']
  }]
}, {
  timestamps: true
});

const Artist = mongoose.model('Artist', artistSchema);

export default Artist;
```

**Conceptos clave**:
- `[String]`: Array de strings
- `enum`: Valores permitidos para el campo

### Paso 3.3: Modelo User (Usuario)

Crea `models/User.js`:

```javascript
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: 'user'
  }
}, {
  timestamps: true
});

// Middleware pre-save: encriptar password antes de guardar
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Método de instancia: comparar password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;
```

**Conceptos clave**:
- `pre('save')`: Middleware que se ejecuta antes de guardar
- `this.isModified('password')`: Verifica si el password fue modificado
- `bcrypt.hash()`: Encripta el password con salt rounds de 10
- `methods.comparePassword`: Método personalizado del modelo

### Paso 3.4: Modelo Movie (Película/Serie)

Crea `models/Movie.js`:

```javascript
import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  published: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    enum: ['movie', 'series'],
    required: true
  },
  synopsis: {
    type: String,
    required: true
  },
  releaseYear: {
    type: Number,
    required: true
  },
  duration: {
    type: Number // Solo para películas
  },
  seasons: {
    type: Number // Solo para series
  },
  episodes: {
    type: Number // Solo para series
  },
  genres: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Genre'
  }],
  originalLanguage: {
    type: String,
    required: true
  },
  tags: [String],
  directors: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artist'
  }],
  writers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artist'
  }],
  cast: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artist'
  }],
  posterImage: {
    type: String
  },
  trailerUrl: {
    type: String
  },
  featured: {
    type: Boolean,
    default: false
  },
  averageRating: {
    type: Number,
    default: 0
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

const Movie = mongoose.model('Movie', movieSchema);

export default Movie;
```

**Conceptos clave**:
- `mongoose.Schema.Types.ObjectId`: Referencia a otro documento
- `ref: 'Genre'`: Especifica el modelo referenciado
- `[ObjectId]`: Array de referencias

### Paso 3.5: Modelo Review (Reseña)

Crea `models/Review.js`:

```javascript
import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  comment: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  }
}, {
  timestamps: true
});

// Índice compuesto para evitar reseñas duplicadas
reviewSchema.index({ user: 1, movie: 1 }, { unique: true });

const Review = mongoose.model('Review', reviewSchema);

export default Review;
```

**Conceptos clave**:
- `min` y `max`: Validación de rango numérico
- `index()`: Crea un índice para mejorar búsquedas y evitar duplicados

---

## 4. Implementación de Autenticación

### Paso 4.1: Crear authController.js

Crea `controllers/authController.js`:

```javascript
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Función auxiliar para generar tokens
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// Registro de usuario
export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ message: 'El usuario o email ya existe' });
    }

    const user = new User({ username, email, password });
    await user.save();

    const token = generateToken(user._id);

    res.status(201).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Login de usuario
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    const token = generateToken(user._id);

    res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Logout (simbólico en JWT)
export const logout = async (req, res) => {
  try {
    res.json({ message: 'Sesión cerrada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
```

**Explicación**:
- `jwt.sign()`: Genera un token JWT con el userId y expira en 7 días
- `user.comparePassword()`: Usa el método del modelo para comparar passwords
- `$or`: Operador MongoDB para buscar por email O username

---

## 5. Creación de Middleware

### Paso 5.1: Crear middleware de autenticación

Crea `middleware/auth.js`:

```javascript
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Middleware para verificar token JWT
export const authenticate = async (req, res, next) => {
  try {
    // Extraer token del header Authorization
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'Token no proporcionado' });
    }

    // Verificar y decodificar el token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Buscar usuario en la base de datos
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ message: 'Usuario no encontrado' });
    }

    // Agregar usuario al objeto request
    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token inválido' });
  }
};

// Middleware para verificar rol de administrador
export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Acceso denegado. Se requieren permisos de administrador' });
  }
};

// Middleware para verificar que el usuario esté autenticado
export const isUser = (req, res, next) => {
  if (req.user && (req.user.role === 'admin' || req.user.role === 'user')) {
    next();
  } else {
    res.status(403).json({ message: 'Acceso denegado. Se requiere autenticación' });
  }
};
```

**Explicación**:
- `authenticate`: Verifica el token JWT y agrega el usuario a `req.user`
- `isAdmin`: Verifica que el usuario sea administrador
- `isUser`: Verifica que el usuario esté autenticado (admin o user)
- `next()`: Pasa el control al siguiente middleware o ruta

---

## 6. Implementación de Controladores

### Paso 6.1: Crear movieController.js

Crea `controllers/movieController.js` con las funciones principales:

```javascript
import Movie from '../models/Movie.js';
import Review from '../models/Review.js';

// Obtener todas las películas con filtros
export const getMovies = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      title,
      type,
      releaseYear,
      year,
      genre,
      originalLanguage,
      language,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      published = true
    } = req.query;

    const query = {};

    // Filtro de publicación
    if (req.user?.role === 'admin') {
      if (published !== undefined) {
        query.published = published === 'true';
      }
    } else {
      query.published = true;
    }

    // Aplicar filtros
    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }
    if (type) {
      query.type = type;
    }
    const yearValue = releaseYear || year;
    if (yearValue) {
      query.releaseYear = parseInt(yearValue);
    }
    if (genre) {
      query.genres = genre;
    }
    const languageValue = originalLanguage || language;
    if (languageValue) {
      query.originalLanguage = { $regex: languageValue, $options: 'i' };
    }

    // Ordenación
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;

    // Ejecutar consulta con paginación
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
      .populate('cast', 'name image biography birthDate roles')
      .populate('createdBy', 'username');

    if (!movie) {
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
    const movieData = {
      ...req.body,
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
      return res.status(403).json({ message: 'No tienes permiso para actualizar esta película' });
    }

    Object.assign(movie, req.body);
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

// Obtener películas destacadas
export const getFeaturedMovies = async (req, res) => {
  try {
    const movies = await Movie.find({ published: true, featured: true })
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

    const similarMovies = await Movie.find({
      _id: { $ne: movie._id },
      published: true,
      $or: [
        { genres: { $in: movie.genres } },
        { directors: { $in: movie.directors } },
        { cast: { $in: movie.cast } }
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
```

**Conceptos clave**:
- `populate()`: Reemplaza ObjectIds con los documentos completos
- `$regex`: Búsqueda por texto con expresiones regulares
- `$in`: Operador MongoDB para buscar en arrays
- `$ne`: "Not equal" - excluir un documento

### Paso 6.2: Crear otros controladores

Sigue el mismo patrón para crear:
- `controllers/genreController.js`
- `controllers/artistController.js`
- `controllers/reviewController.js`
- `controllers/userController.js`

---

## 7. Definición de Rutas

### Paso 7.1: Crear rutas de autenticación

Crea `routes/auth.js`:

```javascript
import express from 'express';
import { register, login, logout } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', authenticate, logout);

export default router;
```

### Paso 7.2: Crear rutas de películas

Crea `routes/movies.js`:

```javascript
import express from 'express';
import {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  updateMovieStatus,
  deleteMovie,
  getFeaturedMovies,
  getSimilarMovies
} from '../controllers/movieController.js';
import { getMovieReviews } from '../controllers/reviewController.js';
import { authenticate, isUser, isAdmin } from '../middleware/auth.js';

const router = express.Router();

// Rutas públicas (deben ir antes de las rutas con parámetros)
router.get('/featured', getFeaturedMovies);
router.get('/', getMovies);

// Rutas con parámetros
router.get('/:id', getMovieById);
router.get('/:id/similar', getSimilarMovies);
router.get('/:id/reviews', getMovieReviews);

// Rutas protegidas
router.post('/', authenticate, isUser, createMovie);
router.put('/:id', authenticate, isUser, updateMovie);
router.patch('/:id/status', authenticate, isAdmin, updateMovieStatus);
router.delete('/:id', authenticate, isAdmin, deleteMovie);

export default router;
```

**Importante**: El orden de las rutas es crucial. Las rutas más específicas deben ir antes que las genéricas con parámetros.

### Paso 7.3: Crear otras rutas

Crea rutas similares para:
- `routes/genres.js`
- `routes/artists.js`
- `routes/reviews.js`
- `routes/users.js`
- `routes/publicApi.js`

---

## 8. Configuración de la Aplicación Express

### Paso 8.1: Crear app.js

Crea `app.js` en la raíz del backend:

```javascript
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

// Middleware global
app.use(cors()); // Permite peticiones desde otros dominios
app.use(express.json()); // Parsea JSON en el body
app.use(express.urlencoded({ extended: true })); // Parsea URL-encoded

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

// Manejo de errores (debe ir al final)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Error interno del servidor', error: err.message });
});

export default app;
```

**Explicación**:
- `cors()`: Habilita Cross-Origin Resource Sharing
- `express.json()`: Middleware para parsear JSON
- `app.use('/api/movies', movieRoutes)`: Monta las rutas en el path base
- El middleware de errores debe ir al final

---

## 9. Scripts de Utilidad

### Paso 9.1: Crear script de seed

Crea `scripts/seed.js` para poblar la base de datos con datos iniciales:

```javascript
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Genre from '../models/Genre.js';
import Artist from '../models/Artist.js';
import Movie from '../models/Movie.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Conectado a MongoDB');

    // Limpiar colecciones
    await User.deleteMany({});
    await Genre.deleteMany({});
    await Artist.deleteMany({});
    await Movie.deleteMany({});

    // Crear usuario admin
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });

    // Crear géneros
    const genres = await Genre.insertMany([
      { name: 'Action' },
      { name: 'Drama' },
      { name: 'Comedy' },
      { name: 'Science Fiction' }
    ]);

    // Crear artistas
    const artists = await Artist.insertMany([
      {
        name: 'Christopher Nolan',
        roles: ['director', 'writer']
      },
      {
        name: 'Leonardo DiCaprio',
        roles: ['actor']
      }
    ]);

    // Crear películas
    await Movie.create({
      title: 'Inception',
      type: 'movie',
      synopsis: 'A thief who steals secrets through dream-sharing technology',
      releaseYear: 2010,
      duration: 148,
      genres: [genres[0]._id, genres[3]._id],
      originalLanguage: 'English',
      directors: [artists[0]._id],
      cast: [artists[1]._id],
      published: true,
      featured: true,
      createdBy: adminUser._id
    });

    console.log('Base de datos poblada exitosamente');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

seedDatabase();
```

Ejecuta con: `npm run seed`

---

## 10. Implementación de Tests

### Paso 10.1: Configurar Jest

Crea `jest.config.js`:

```javascript
export default {
  testEnvironment: 'node',
  transform: {},
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  testMatch: ['**/__tests__/routes/**/*.test.js'],
  setupFilesAfterEnv: ['<rootDir>/__tests__/setup.js'],
  testTimeout: 10000,
  forceExit: true
};
```

### Paso 10.2: Crear setup de tests

Crea `__tests__/setup.js`:

```javascript
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI_TEST || 'mongodb://localhost:27017/movies_catalog_test';

beforeAll(async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(MONGODB_URI);
  }
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      await collections[key].deleteMany({});
    }
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  }
});

afterEach(async () => {
  if (mongoose.connection.readyState !== 0) {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
      await collections[key].deleteMany({});
    }
  }
});
```

### Paso 10.3: Crear test de ejemplo

Crea `__tests__/routes/auth.test.js`:

```javascript
import { describe, it, expect, beforeEach } from '@jest/globals';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../../app.js';
import User from '../../models/User.js';

describe('Auth Endpoints', () => {
  beforeEach(async () => {
    await User.deleteMany({});
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          username: 'testuser',
          email: 'test@test.com',
          password: 'password123'
        })
        .expect(201);

      expect(response.body.token).toBeDefined();
      expect(response.body.user.username).toBe('testuser');
    });
  });
});
```

Ejecuta tests con: `npm test`

---

## Resumen de Conceptos Clave

### Arquitectura MVC
- **Models**: Estructura de datos (Mongoose schemas)
- **Views**: No aplica en API REST (las respuestas son JSON)
- **Controllers**: Lógica de negocio
- **Routes**: Definición de endpoints

### Flujo de una petición
1. Cliente hace petición HTTP
2. Express recibe la petición
3. Middleware procesa (CORS, JSON parsing, autenticación)
4. Router dirige a la ruta correcta
5. Controller ejecuta la lógica
6. Model interactúa con MongoDB
7. Controller envía respuesta JSON

### Buenas prácticas implementadas
- Separación de responsabilidades
- Middleware para autenticación y autorización
- Validación de datos
- Manejo de errores centralizado
- Variables de entorno para configuración
- Tests automatizados

---

## Próximos Pasos

1. Implementar validación de datos con `express-validator`
2. Agregar rate limiting para prevenir abusos
3. Agregar documentación con Swagger
4. Agregar tests de integración más completos

---

## Recursos Adicionales

- [Documentación de Express](https://expressjs.com/)
- [Documentación de Mongoose](https://mongoosejs.com/)
- [Documentación de JWT](https://jwt.io/)
- [Documentación de Jest](https://jestjs.io/)

