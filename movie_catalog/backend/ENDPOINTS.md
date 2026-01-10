# Endpoints del API - Documentación

## Autenticación

### POST /api/auth/register
- **Body**: `{ username, email, password }`
- **Auth**: No
- **Rol**: Público
- **Status**: ✅ Implementado

### POST /api/auth/login
- **Body**: `{ email, password }`
- **Auth**: No
- **Rol**: Público
- **Status**: ✅ Implementado

### POST /api/auth/logout
- **Header**: `Authorization: Bearer <token>`
- **Auth**: Sí
- **Rol**: User, Admin
- **Status**: ✅ Implementado

## Usuarios

### GET /api/users/me
- **Header**: `Authorization: Bearer <token>`
- **Auth**: Sí
- **Rol**: User, Admin
- **Status**: ✅ Implementado

### GET /api/users/me/movies
- **Header**: `Authorization: Bearer <token>`
- **Query**: `page` (default: 1), `limit` (default: 10), `published` (true/false, opcional)
- **Auth**: Sí
- **Rol**: User, Admin
- **Respuesta**: `{ movies: [], totalPages: number, currentPage: number, total: number }`
- **Status**: ✅ Implementado

### GET /api/users/contributors
- **Query**: `page`, `limit`
- **Auth**: No
- **Rol**: Público
- **Status**: ✅ Implementado

## Películas

### POST /api/movies
- **Body**: `{ title, type, synopsis, year, duration?, seasons?, episodes?, genres[], language, tags[], directors[], writers[], cast[], poster, trailer }`
- **Header**: `Authorization: Bearer <token>`
- **Auth**: Sí
- **Rol**: User, Admin
- **Notas**: 
  - `year` se mapea a `releaseYear`
  - `language` se mapea a `originalLanguage`
  - `poster` se mapea a `posterImage`
  - `trailer` se mapea a `trailerUrl`
- **Status**: ✅ Implementado

### PUT /api/movies/:id
- **Params**: `id`
- **Body**: Campos editables
- **Header**: `Authorization: Bearer <token>`
- **Auth**: Sí
- **Rol**: User, Admin
- **Status**: ✅ Implementado

### PATCH /api/movies/:id/status
- **Params**: `id`
- **Body**: `{ published, featured }`
- **Header**: `Authorization: Bearer <token>`
- **Auth**: Sí
- **Rol**: Admin
- **Status**: ✅ Implementado

### DELETE /api/movies/:id
- **Params**: `id`
- **Header**: `Authorization: Bearer <token>`
- **Auth**: Sí
- **Rol**: Admin
- **Status**: ✅ Implementado

### GET /api/movies
- **Query**: `page`, `limit`, `title`, `type`, `year`, `genre`, `language`, `sort`, `order`
- **Auth**: Sí / No (público si no autenticado, más opciones si autenticado)
- **Rol**: Todos
- **Notas**:
  - `year` es alias de `releaseYear`
  - `language` es alias de `originalLanguage`
  - `sort` es alias de `sortBy`
  - `order` es alias de `sortOrder`
- **Status**: ✅ Implementado

### GET /api/movies/:id
- **Params**: `id`
- **Auth**: Sí / No
- **Rol**: Todos
- **Status**: ✅ Implementado

### GET /api/movies/:id/similar
- **Params**: `id`
- **Auth**: No
- **Rol**: Público
- **Status**: ✅ Implementado

### GET /api/movies/featured
- **Auth**: No
- **Rol**: Público
- **Status**: ✅ Implementado

## Reseñas

### POST /api/reviews
- **Body**: `{ movie, comment, rating }`
- **Header**: `Authorization: Bearer <token>`
- **Auth**: Sí
- **Rol**: User
- **Status**: ✅ Implementado

### PUT /api/reviews/:id
- **Params**: `id`
- **Body**: `{ comment, rating }`
- **Header**: `Authorization: Bearer <token>`
- **Auth**: Sí
- **Rol**: User
- **Status**: ✅ Implementado

### DELETE /api/reviews/:id
- **Params**: `id`
- **Header**: `Authorization: Bearer <token>`
- **Auth**: Sí
- **Rol**: User, Admin
- **Notas**: User puede eliminar su propia reseña, Admin puede eliminar cualquier reseña
- **Status**: ✅ Implementado

### GET /api/movies/:id/reviews
- **Params**: `id`
- **Query**: `page`, `limit`, `sort`
- **Auth**: No
- **Rol**: Público
- **Status**: ✅ Implementado

## Artistas

### POST /api/artists
- **Body**: `{ name, birth_date, biography, image, roles[] }`
- **Header**: `Authorization: Bearer <token>`
- **Auth**: Sí
- **Rol**: Admin
- **Notas**: `birth_date` se mapea a `birthDate`
- **Status**: ✅ Implementado

### GET /api/artists
- **Query**: `name`, `role`
- **Auth**: No
- **Rol**: Público
- **Status**: ✅ Implementado

## Géneros

### POST /api/genres
- **Body**: `{ name }`
- **Header**: `Authorization: Bearer <token>`
- **Auth**: Sí
- **Rol**: Admin
- **Status**: ✅ Implementado

### GET /api/genres
- **Auth**: No
- **Rol**: Público
- **Status**: ✅ Implementado

## API Pública (RF_7)

### GET /api/public/movies
- **Query**: `page`, `limit`, `title`, `type`, `year`/`releaseYear`, `genre`, `language`/`originalLanguage`, `sort`/`sortBy`, `order`/`sortOrder`
- **Auth**: No
- **Rol**: Público
- **Notas**:
  - Solo devuelve obras publicadas (`published: true`)
  - Soporta paginación, filtros básicos y ordenación
  - `sort` es alias de `sortBy` (RF_7)
  - `order` es alias de `sortOrder` (RF_7)
  - `language` es alias de `originalLanguage` (RF_7)
- **Status**: ✅ Implementado

### GET /api/public/movies/:id
- **Params**: `id`
- **Auth**: No
- **Rol**: Público
- **Notas**: Solo devuelve obras publicadas
- **Status**: ✅ Implementado

**Nota**: La ruta `/api/movies` también funciona como API pública cuando se accede sin autenticación (solo muestra obras publicadas y soporta los mismos parámetros).

## Notas de Implementación

1. **Mapeo de campos**: Los endpoints aceptan nombres de campos alternativos para compatibilidad:
   - `year` → `releaseYear`
   - `language` → `originalLanguage`
   - `poster` → `posterImage`
   - `trailer` → `trailerUrl`
   - `birth_date` → `birthDate`
   - `sort` → `sortBy`
   - `order` → `sortOrder`

2. **Autenticación**: Los endpoints que requieren autenticación usan JWT tokens en el header `Authorization: Bearer <token>`

3. **Permisos**: 
   - `isUser`: Permite tanto User como Admin
   - `isAdmin`: Solo Admin
   - Sin middleware: Público (puede requerir autenticación opcional)

4. **Paginación**: Los endpoints que soportan paginación usan `page` y `limit` en los query parameters


