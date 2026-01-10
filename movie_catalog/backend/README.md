# Backend - API del Catálogo de Películas y Series

Backend desarrollado con Node.js, Express y MongoDB para gestionar un catálogo completo de películas y series.

## Características

- Modelos de datos completos: Movie, Artist, Genre, User, Review
- Autenticación JWT: Sistema de registro y login seguro
- Control de permisos: Roles de admin y usuario
- Búsqueda avanzada: Filtros por título, tipo, año, género, idioma
- API REST pública: Endpoint público de solo lectura
- Reseñas y valoraciones: Sistema de reseñas con cálculo automático de valoración media
- Obras similares: Algoritmo para encontrar contenido relacionado
- Aportaciones de usuarios: Los usuarios pueden añadir obras (pendientes de aprobación)

## Requisitos Previos

- Node.js (v16 o superior)
- MongoDB (local o remoto)
- npm o yarn

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
Crea un archivo `.env` en la raíz del backend con el siguiente contenido:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/movies_catalog
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

3. Iniciar MongoDB (si es local):
```bash
mongod
```

4. Iniciar el servidor:
```bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
```

El servidor estará disponible en `http://localhost:3000`

5. (Opcional) Poblar la base de datos con datos de prueba:
```bash
npm run seed
```

Esto creará:
- 10 géneros
- 10 artistas
- 10 películas/series
- 3 usuarios (admin, usuario1, usuario2)
- 8 reseñas

Credenciales de prueba:
- Admin: `admin@movies.com` / `admin123`
- Usuario 1: `usuario1@movies.com` / `user123`
- Usuario 2: `usuario2@movies.com` / `user123`

6. Ejecutar tests:
```bash
# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch
npm run test:watch

# Ejecutar tests con cobertura
npm run test:coverage
```

7. Crear datos de prueba para testing:
```bash
npm run test:data
```

## Estructura del Proyecto

```
backend/
├── models/          # Modelos de Mongoose
│   ├── Movie.js
│   ├── Artist.js
│   ├── Genre.js
│   ├── User.js
│   └── Review.js
├── controllers/     # Lógica de negocio
│   ├── movieController.js
│   ├── artistController.js
│   ├── genreController.js
│   ├── reviewController.js
│   └── authController.js
├── routes/          # Definición de rutas
│   ├── movies.js
│   ├── artists.js
│   ├── genres.js
│   ├── users.js
│   ├── reviews.js
│   ├── auth.js
│   └── publicApi.js
├── middleware/      # Middleware personalizado
│   └── auth.js
├── scripts/         # Scripts de utilidad
│   ├── seed.js
│   ├── testData.js
│   └── testEndpoints.js
├── __tests__/       # Tests unitarios
│   └── controllers/
├── server.js        # Punto de entrada
└── package.json
```

## Endpoints de la API

### Autenticación

- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión
- `POST /api/auth/logout` - Cerrar sesión (requiere autenticación)

### Películas (Movies)

- `GET /api/movies` - Listar películas (con filtros y paginación)
- `GET /api/movies/featured` - Obtener películas destacadas
- `GET /api/movies/:id` - Obtener película por ID
- `GET /api/movies/:id/similar` - Obtener películas similares
- `GET /api/movies/:id/reviews` - Obtener reseñas de una película
- `POST /api/movies` - Crear película (requiere autenticación)
- `PUT /api/movies/:id` - Actualizar película (requiere autenticación)
- `PATCH /api/movies/:id/status` - Actualizar estado (published/featured) (requiere admin)
- `DELETE /api/movies/:id` - Eliminar película (requiere admin)

Query Parameters para GET /api/movies:
- `page`: Número de página (default: 1)
- `limit`: Resultados por página (default: 10)
- `title`: Buscar por título
- `type`: Filtrar por tipo (movie/series)
- `year` o `releaseYear`: Filtrar por año
- `genre`: Filtrar por género (ID)
- `language` o `originalLanguage`: Filtrar por idioma
- `sort` o `sortBy`: Campo para ordenar (default: createdAt)
- `order` o `sortOrder`: asc o desc (default: desc)
- `published`: true/false (solo admin)

### Artistas (Artists)

- `GET /api/artists` - Listar artistas (público)
- `GET /api/artists/:id` - Obtener artista por ID (público)
- `POST /api/artists` - Crear artista (requiere admin)
- `PUT /api/artists/:id` - Actualizar artista (requiere admin)
- `DELETE /api/artists/:id` - Eliminar artista (requiere admin)

### Géneros (Genres)

- `GET /api/genres` - Listar géneros (público)
- `GET /api/genres/:id` - Obtener género por ID (público)
- `POST /api/genres` - Crear género (requiere admin)
- `PUT /api/genres/:id` - Actualizar género (requiere admin)
- `DELETE /api/genres/:id` - Eliminar género (requiere admin)

### Reseñas (Reviews)

- `GET /api/reviews` - Listar reseñas (opcional: ?movieId=xxx)
- `GET /api/reviews/:id` - Obtener reseña por ID
- `POST /api/reviews` - Crear reseña (requiere autenticación)
- `PUT /api/reviews/:id` - Actualizar reseña (requiere autenticación)
- `DELETE /api/reviews/:id` - Eliminar reseña (requiere autenticación, User o Admin)

### Usuarios (Users)

- `GET /api/users/me` - Obtener usuario actual (requiere autenticación)
- `GET /api/users/me/movies` - Obtener mis aportaciones (requiere autenticación)
  - Query Parameters: `page`, `limit`, `published` (true/false)
- `GET /api/users/contributors` - Listar usuarios contribuidores (público)
- `GET /api/users` - Listar usuarios (requiere admin)
- `GET /api/users/:id` - Obtener usuario por ID (requiere admin)

### API Pública

- `GET /api/public/movies` - Listar películas públicas (sin autenticación)
  - Query Parameters: `page`, `limit`, `title`, `type`, `year`/`releaseYear`, `genre`, `language`/`originalLanguage`, `sort`/`sortBy`, `order`/`sortOrder`
- `GET /api/public/movies/:id` - Obtener película pública por ID (sin autenticación)

**Nota**: La ruta `/api/movies` también funciona como API pública cuando se accede sin autenticación (solo muestra obras publicadas).

Para más detalles sobre los endpoints, consulta `ENDPOINTS.md`.

## Autenticación

Para acceder a rutas protegidas, incluye el token JWT en el header:

```
Authorization: Bearer <token>
```

El token se obtiene al hacer login o registro exitoso.

## Modelos de Datos

### Movie
- `title`: Título de la obra
- `type`: "movie" o "series"
- `synopsis`: Sinopsis
- `releaseYear`: Año de estreno
- `duration`: Duración en minutos (solo para películas)
- `seasons`: Número de temporadas (solo para series)
- `episodes`: Número de episodios (solo para series)
- `genres`: Array de referencias a Genre
- `directors`: Array de referencias a Artist
- `writers`: Array de referencias a Artist
- `cast`: Array de referencias a Artist
- `originalLanguage`: Idioma original
- `tags`: Array de palabras clave
- `posterImage`: URL de imagen de póster
- `trailerUrl`: URL del tráiler
- `published`: Boolean (pendiente de aprobación)
- `featured`: Boolean (obra destacada)
- `averageRating`: Valoración media (0-5)
- `createdBy`: Referencia a User

### Artist
- `name`: Nombre del artista
- `birthDate`: Fecha de nacimiento
- `biography`: Biografía
- `image`: URL de imagen
- `roles`: Array de roles (actor, actress, director, writer, producer, other)

### Genre
- `name`: Nombre del género

### User
- `username`: Nombre de usuario
- `email`: Email
- `password`: Contraseña (hasheada)
- `role`: "admin" o "user"

### Review
- `user`: Referencia a User
- `movie`: Referencia a Movie
- `comment`: Comentario
- `rating`: Puntuación (1-5)

## Tecnologías Utilizadas

- Express.js: Framework web
- MongoDB: Base de datos NoSQL
- Mongoose: ODM para MongoDB
- JWT: Autenticación basada en tokens
- bcryptjs: Hash de contraseñas
- CORS: Habilitar CORS
- dotenv: Variables de entorno
- Jest: Framework de testing
- Axios: Cliente HTTP para tests

## Scripts Disponibles

- `npm start`: Iniciar servidor en modo producción
- `npm run dev`: Iniciar servidor en modo desarrollo con nodemon
- `npm run seed`: Poblar base de datos con datos de ejemplo
- `npm run test:data`: Crear datos de prueba para testing
- `npm test`: Ejecutar tests unitarios (testea todos los endpoints)
- `npm run test:watch`: Ejecutar tests en modo watch
- `npm run test:coverage`: Ejecutar tests con cobertura

## Licencia

ISC
