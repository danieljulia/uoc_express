import * as movieService from '../services/movies.service.js';

/**
 * @swagger
 * /api/movies:
 *   get:
 *     summary: Obtener todas las películas
 *     tags: [Movies]
 *     description: Retorna la lista completa de películas
 *     responses:
 *       200:
 *         description: Lista de películas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Movie'
 */
export const getAllMovies = (req, res) => {
  const movies = movieService.getAllMovies();
  res.json(movies);
};

/**
 * @swagger
 * /api/movies/{id}:
 *   get:
 *     summary: Obtener película por ID
 *     tags: [Movies]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la película
 *     responses:
 *       200:
 *         description: Película encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Movie'
 *       404:
 *         description: Película no encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
export const getMovieById = (req, res) => {
  const movie = movieService.getMovieById(parseInt(req.params.id));
  if (!movie) {
    return res.status(404).json({ message: 'Película no encontrada' });
  }
  res.json(movie);
};

/**
 * @swagger
 * /api/movies/search:
 *   get:
 *     summary: Buscar películas por título
 *     tags: [Movies]
 *     parameters:
 *       - in: query
 *         name: title
 *         schema:
 *           type: string
 *         required: true
 *         description: Título o parte del título a buscar
 *         example: inception
 *     responses:
 *       200:
 *         description: Películas encontradas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Movie'
 *       400:
 *         description: Parámetro title requerido
 */
export const searchMovies = (req, res) => {
  const { title } = req.query;
  if (!title) {
    return res.status(400).json({ message: 'Parámetro title requerido' });
  }
  const movies = movieService.searchMovies(title);
  res.json(movies);
};

/**
 * @swagger
 * /api/movies:
 *   post:
 *     summary: Crear nueva película
 *     tags: [Movies]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - director
 *               - year
 *             properties:
 *               title:
 *                 type: string
 *                 example: Interstellar
 *               director:
 *                 type: string
 *                 example: Christopher Nolan
 *               year:
 *                 type: integer
 *                 example: 2014
 *               genre:
 *                 type: string
 *                 example: Sci-Fi
 *     responses:
 *       201:
 *         description: Película creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Movie'
 *       400:
 *         description: Datos inválidos
 */
export const createMovie = (req, res) => {
  const { title, director, year, genre } = req.body;
  
  if (!title || !director || !year) {
    return res.status(400).json({ message: 'title, director y year son obligatorios' });
  }

  const newMovie = movieService.createMovie({ title, director, year, genre });
  res.status(201).json(newMovie);
};

/**
 * @swagger
 * /api/movies/{id}:
 *   put:
 *     summary: Actualizar película existente
 *     tags: [Movies]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la película
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               director:
 *                 type: string
 *               year:
 *                 type: integer
 *               genre:
 *                 type: string
 *     responses:
 *       200:
 *         description: Película actualizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Movie'
 *       404:
 *         description: Película no encontrada
 */
export const updateMovie = (req, res) => {
  const updatedMovie = movieService.updateMovie(parseInt(req.params.id), req.body);
  if (!updatedMovie) {
    return res.status(404).json({ message: 'Película no encontrada' });
  }
  res.json(updatedMovie);
};

/**
 * @swagger
 * /api/movies/{id}:
 *   delete:
 *     summary: Eliminar película
 *     tags: [Movies]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID de la película a eliminar
 *     responses:
 *       200:
 *         description: Película eliminada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Película eliminada
 *       404:
 *         description: Película no encontrada
 */
export const deleteMovie = (req, res) => {
  const deleted = movieService.deleteMovie(parseInt(req.params.id));
  if (!deleted) {
    return res.status(404).json({ message: 'Película no encontrada' });
  }
  res.json({ message: 'Película eliminada' });
};
