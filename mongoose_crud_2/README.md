# Mongoose CRUD 2 - Con Funciones Helper

API REST con Express, Mongoose y funciones helper para respuestas consistentes.

## Estructura del Proyecto

```
mongoose_crud_2/
├── server.js                       # Servidor principal
├── .env                            # Variables de entorno
├── controllers/
│   └── MovieController.js         # Lógica de negocio
├── models/
│   └── Movie.js                   # Modelo de Mongoose
├── routes/
│   └── movieRoutes.js             # Rutas de la API
├── utils/
│   └── responses.js               # Funciones helper para respuestas
└── package.json
```

## Funciones Helper de Respuestas

El archivo `utils/responses.js` contiene funciones reutilizables para enviar respuestas consistentes:

### `ok(res, data, message)`
Respuesta exitosa (200)
```javascript
ok(res, movies, "Películas obtenidas correctamente");
// { success: true, data: [...], message: "..." }
```

### `created(res, data, message)`
Recurso creado (201)
```javascript
created(res, movie, "Película creada exitosamente");
// { success: true, data: {...}, message: "..." }
```

### `error(res, status, errorMessage)`
Respuesta de error (400, 404, 500, etc.)
```javascript
error(res, 404, "Película no encontrada");
// { success: false, error: "..." }
```

## Ventajas de usar helpers

**Respuestas consistentes**: Mismo formato en toda la API  
**Menos código repetitivo**: No escribir `res.status().json()` cada vez  
**Fácil de mantener**: Cambiar el formato en un solo lugar  
**Mejor legibilidad**: `ok(res, data)` es más claro que `res.status(200).json(...)`

## Instalación

```bash
npm install
```

## Uso

```bash
# Iniciar el servidor
npm start

# O con nodemon (desarrollo)
npm run dev
```

## Endpoints

- `GET /api/v1/movies` - Obtener todas las películas
- `GET /api/v1/movies/:id` - Obtener una película por ID
- `POST /api/v1/movies` - Crear una película
- `PUT /api/v1/movies/:id` - Actualizar una película
- `DELETE /api/v1/movies/:id` - Eliminar una película

## Ejemplos de Respuestas

### Éxito (GET todas las películas)
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "title": "The Matrix",
      "year": 1999,
      "genre": "Sci-Fi"
    }
  ],
  "message": "Películas obtenidas correctamente"
}
```

### Éxito (POST crear película)
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "Inception",
    "year": 2010,
    "genre": "Sci-Fi"
  },
  "message": "Película creada exitosamente"
}
```

### Error (404)
```json
{
  "success": false,
  "error": "Película no encontrada"
}
```

## Comparación con mongoose_crud

### Antes (mongoose_crud):
```javascript
export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);  // Sin formato estándar
  } catch (err) {
    res.status(500).json({ error: "Error obteniendo películas" });
  }
};
```

### Ahora (mongoose_crud_2):
```javascript
export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    return ok(res, movies, "Películas obtenidas correctamente");
  } catch (err) {
    return error(res, 500, "Error obteniendo películas");
  }
};
```

## Llamadas a la API

### GET - Obtener todas las películas
```bash
curl http://localhost:3000/api/v1/movies
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "674b5e8f1234567890abcdef",
      "title": "The Matrix",
      "year": 1999,
      "genre": "Sci-Fi",
      "createdAt": "2025-11-30T10:00:00.000Z",
      "updatedAt": "2025-11-30T10:00:00.000Z"
    }
  ],
  "message": "Películas obtenidas correctamente"
}
```

### POST - Crear una película
```bash
curl -X POST http://localhost:3000/api/v1/movies \
  -H "Content-Type: application/json" \
  -d '{"title": "The Matrix", "year": 1999, "genre": "Sci-Fi"}'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "_id": "674b5e8f1234567890abcdef",
    "title": "The Matrix",
    "year": 1999,
    "genre": "Sci-Fi",
    "createdAt": "2025-11-30T10:00:00.000Z",
    "updatedAt": "2025-11-30T10:00:00.000Z"
  },
  "message": "Película creada exitosamente"
}
```

### GET - Obtener una película por ID
```bash
curl http://localhost:3000/api/v1/movies/674b5e8f1234567890abcdef
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "_id": "674b5e8f1234567890abcdef",
    "title": "The Matrix",
    "year": 1999,
    "genre": "Sci-Fi",
    "createdAt": "2025-11-30T10:00:00.000Z",
    "updatedAt": "2025-11-30T10:00:00.000Z"
  },
  "message": "Película encontrada"
}
```

### PUT - Actualizar una película
```bash
curl -X PUT http://localhost:3000/api/v1/movies/674b5e8f1234567890abcdef \
  -H "Content-Type: application/json" \
  -d '{"title": "The Matrix Reloaded", "year": 2003}'
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "_id": "674b5e8f1234567890abcdef",
    "title": "The Matrix Reloaded",
    "year": 2003,
    "genre": "Sci-Fi",
    "createdAt": "2025-11-30T10:00:00.000Z",
    "updatedAt": "2025-11-30T10:05:00.000Z"
  },
  "message": "Película actualizada exitosamente"
}
```

### DELETE - Eliminar una película
```bash
curl -X DELETE http://localhost:3000/api/v1/movies/674b5e8f1234567890abcdef
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "_id": "674b5e8f1234567890abcdef",
    "title": "The Matrix Reloaded",
    "year": 2003,
    "genre": "Sci-Fi",
    "createdAt": "2025-11-30T10:00:00.000Z",
    "updatedAt": "2025-11-30T10:05:00.000Z"
  },
  "message": "Película eliminada exitosamente"
}
```

### Ejemplo de Error - Película no encontrada
```bash
curl http://localhost:3000/api/v1/movies/000000000000000000000000
```

**Respuesta:**
```json
{
  "success": false,
  "error": "Película no encontrada"
}
```
