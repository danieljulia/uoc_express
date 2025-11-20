import express from 'express';
const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Middleware para habilitar CORS (permitir peticiones desde el frontend)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Endpoints (Rutas) CRUD
// se almacenan en un array en la memoria del servidor
const movies = [];

// GET - obtener todas las películas
app.get('/api/movies', (req, res) => {
  res.json(movies);
});

// POST - crear una película
app.post('/api/movies', (req, res) => {
  const movie = req.body;
  movies.push(movie);
  res.status(201).json(movie);
});

// PUT - actualizar una película por índice
app.put('/api/movies/:id', (req, res) => {
  const id = req.params.id;
  movies[id] = req.body;
  res.json(movies[id]);
});

// DELETE - eliminar una película por índice
app.delete('/api/movies/:id', (req, res) => {
  const id = req.params.id;
  const eliminado = movies.splice(id, 1);
  res.json(eliminado[0]);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});
