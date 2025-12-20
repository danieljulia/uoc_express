# Mongoose Referencias - API de Películas y Artistas

Ejemplo de API con modelos relacionados usando referencias en Mongoose.

## Características

- Modelos relacionados: Movie y Artist
- Referencias con `populate()` para traer datos relacionados
- Búsqueda de películas por artista (director o actor)
- Seed para datos de prueba

## Modelos

### Artist (Artista)
- nombre
- fechaNacimiento
- biografia
- roles (array: actor, director, guionista)

### Movie (Película)
- titulo
- tipo (pelicula/serie)
- anio
- sinopsis
- duracion
- **director** (referencia a Artist)
- **reparto** (array de referencias a Artist)
- valoracion
- publicado

## Instalación

```bash
npm install
```

## Inicializar Base de Datos

Ejecuta el seed para crear datos de prueba:

```bash
npm run seed
```

Esto creará:
- 9 artistas (actores y directores)
- 6 películas con sus relaciones

## Ejecutar Servidor

```bash
npm start
```

## Endpoints

### Películas

#### GET /api/movies
Obtiene todas las películas con director y reparto poblados

```bash
curl http://localhost:3000/api/movies
```

#### GET /api/movies/:id
Obtiene una película específica con información completa

```bash
curl http://localhost:3000/api/movies/MOVIE_ID
```

#### GET /api/movies/artist/:nombre
**Busca películas donde participa un artista** (como director o actor)

```bash
curl http://localhost:3000/api/movies/artist/DiCaprio
curl http://localhost:3000/api/movies/artist/Nolan
curl http://localhost:3000/api/movies/artist/Tarantino
```

Respuesta:
```json
{
  "artista": {
    "nombre": "Leonardo DiCaprio",
    "roles": ["actor"]
  },
  "peliculas": [
    {
      "_id": "...",
      "titulo": "Inception",
      "director": { "nombre": "Christopher Nolan" },
      "reparto": [...]
    }
  ],
  "total": 3
}
```

#### GET /api/movies/director/:nombre
Busca películas de un director específico

```bash
curl http://localhost:3000/api/movies/director/Nolan
curl http://localhost:3000/api/movies/director/Tarantino
```

#### POST /api/movies
Crea una nueva película

```bash
curl -X POST http://localhost:3000/api/movies \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Nueva Película",
    "tipo": "pelicula",
    "anio": 2024,
    "director": "ARTIST_ID",
    "reparto": ["ARTIST_ID_1", "ARTIST_ID_2"]
  }'
```

### Artistas

#### GET /api/artists
Obtiene todos los artistas

```bash
curl http://localhost:3000/api/artists
```

#### GET /api/artists/:id
Obtiene un artista con todas sus películas

```bash
curl http://localhost:3000/api/artists/ARTIST_ID
```

Respuesta:
```json
{
  "artista": {
    "_id": "...",
    "nombre": "Christopher Nolan",
    "roles": ["director", "guionista"]
  },
  "peliculasComoDirector": [...],
  "peliculasComoActor": [],
  "totalPeliculas": 3
}
```

## Conceptos Clave de Mongoose

### Referencias (`ref`)

```javascript
director: {
  type: mongoose.Schema.Types.ObjectId,
  ref: 'Artist'  // Referencia al modelo Artist
}
```

### Populate

Trae los documentos relacionados en lugar de solo el ID:

```javascript
// Sin populate - solo trae el ID
const movie = await Movie.findById(id);
// movie.director = "507f1f77bcf86cd799439011"

// Con populate - trae el documento completo
const movie = await Movie.findById(id).populate('director');
// movie.director = { _id: "...", nombre: "Nolan", ... }
```

### Populate selectivo

Solo trae campos específicos:

```javascript
.populate('director', 'nombre fechaNacimiento')
// Solo trae nombre y fecha de nacimiento
```

### Búsqueda con referencias

```javascript
// Buscar películas donde el artista está en el reparto
Movie.find({ reparto: artistaId })

// Buscar con OR (director O reparto)
Movie.find({
  $or: [
    { director: artistaId },
    { reparto: artistaId }
  ]
})
```

### Búsqueda de texto (case insensitive)

```javascript
Artist.findOne({ 
  nombre: new RegExp(nombreBuscado, 'i') 
})
```

## Datos de Prueba

El seed crea:

**Directores:**
- Christopher Nolan (3 películas)
- Quentin Tarantino (3 películas)

**Actores:**
- Leonardo DiCaprio (en Inception, Django Unchained)
- Tom Hardy (en Inception, The Dark Knight)
- Uma Thurman (en Pulp Fiction, Kill Bill)
- etc.

## Ejemplos de Uso

### Buscar todas las películas de Nolan
```bash
curl http://localhost:3000/api/movies/director/Nolan
```

### Buscar películas donde actúa DiCaprio
```bash
curl http://localhost:3000/api/movies/artist/DiCaprio
```

### Ver información completa de un artista
Primero obtén el ID del listado de artistas, luego:
```bash
curl http://localhost:3000/api/artists/ARTIST_ID
```

## Estructura del Proyecto

```
mongoose_referencias/
├── models/
│   ├── Artist.js       # Modelo de artista
│   └── Movie.js        # Modelo de película con referencias
├── seed.js             # Script para poblar la base de datos
├── server.js           # API con endpoints
├── .env                # Configuración
└── package.json
```

## Próximos Pasos

Para ampliar este ejemplo:

1. Agregar modelo Genre (Género)
2. Implementar búsqueda por múltiples filtros
3. Agregar paginación a los listados
4. Crear modelo Review (Reseñas)
5. Implementar agregaciones de MongoDB
6. Agregar imágenes y URLs
