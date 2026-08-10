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
let nextId = 1; // Contador para IDs únicos

// GET - obtener todas las películas
app.get('/api/movies', (req, res) => {
  res.json(movies);
});

/* comando curl para probarlo:
curl -X GET http://localhost:3000/api/movies \
  -H "Content-Type: application/json"

  */


// POST - crear una película
app.post('/api/movies', (req, res) => {
  const movie = {
    id: nextId++, // Asigna ID único y luego incrementa
    ...req.body
  };
  movies.push(movie);
  res.status(201).json(movie);
});

// PUT - actualizar una película por ID
app.put('/api/movies/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = movies.findIndex(m => m.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Película no encontrada' });
  }
  
  movies[index] = {
    id, // Mantener el mismo ID
    ...req.body
  };
  res.json(movies[index]);
});

// DELETE - eliminar una película por ID
app.delete('/api/movies/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = movies.findIndex(m => m.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Película no encontrada' });
  }
  
  const eliminado = movies.splice(index, 1);
  res.json(eliminado[0]);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});
