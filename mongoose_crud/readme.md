# Mongoose CRUD

API REST básica con Express y Mongoose para gestionar películas.

## Instalación

```bash
npm install
```

## Ejecutar

```bash
npm run start
```

El servidor estará disponible en `http://localhost:3000`

## Endpoints

- GET /api/v1/movies - Obtener todas las películas
- GET /api/v1/movies/:id - Obtener una película por ID
- POST /api/v1/movies - Crear una película
- PUT /api/v1/movies/:id - Actualizar una película
- DELETE /api/v1/movies/:id - Eliminar una película

## Llamadas a la API

### GET - Obtener todas las películas
```bash
curl http://localhost:3000/api/v1/movies
```

### POST - Crear una película
```bash
curl -X POST http://localhost:3000/api/v1/movies \
  -H "Content-Type: application/json" \
  -d '{"title": "The Matrix", "year": 1999, "genre": "Sci-Fi"}'
```

### GET - Obtener una película por ID
```bash
curl http://localhost:3000/api/v1/movies/674b5e8f1234567890abcdef
```

### PUT - Actualizar una película
```bash
curl -X PUT http://localhost:3000/api/v1/movies/674b5e8f1234567890abcdef \
  -H "Content-Type: application/json" \
  -d '{"title": "The Matrix Reloaded", "year": 2003}'
```

### DELETE - Eliminar una película
```bash
curl -X DELETE http://localhost:3000/api/v1/movies/674b5e8f1234567890abcdef
```
