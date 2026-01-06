# Plataforma Full-Stack para Catálogo de Películas y Series

Aplicación web completa desarrollada con el stack MEVN (MongoDB, Express, Vue.js y Node.js) para la gestión de un directorio de películas y series.

## Descripción del Proyecto

Este proyecto es una plataforma completa que permite a usuarios y administradores interactuar con un catálogo audiovisual. La aplicación incluye funcionalidades de búsqueda avanzada, aportación de contenidos por usuarios, sistema de reseñas, obras destacadas y una API REST pública.

## Características Principales

### Funcionalidades para Usuarios
- Visualización de catálogo completo de películas y series
- Búsqueda y filtrado avanzado (título, tipo, año, género, idioma)
- Visualización de detalles completos de obras
- Sistema de reseñas y valoraciones (1-5 estrellas)
- Obras similares basadas en género, director y reparto
- Aportación de nuevas obras (pendientes de aprobación)
- Gestión de "Mis Aportaciones"
- Registro y autenticación de usuarios

### Funcionalidades para Administradores
- Gestión completa del catálogo (CRUD)
- Aprobación de obras aportadas por usuarios
- Gestión de géneros y artistas
- Marcado de obras como destacadas
- Gestión de usuarios

### API Pública
- API REST de solo lectura (`/api/public/movies`)
- Sin requerimiento de autenticación
- Soporte para paginación, filtros y ordenación

## Arquitectura del Proyecto

```
movies_mevn/
├── backend/          # API REST con Node.js y Express
│   ├── models/       # Modelos de Mongoose
│   ├── controllers/  # Lógica de negocio
│   ├── routes/       # Definición de rutas
│   ├── middleware/   # Middleware personalizado
│   └── server.js     # Punto de entrada
│
└── frontend/         # Aplicación Vue.js con Vite
    ├── src/
    │   ├── components/  # Componentes Vue
    │   ├── views/       # Vistas/páginas
    │   ├── stores/      # Stores de Pinia
    │   ├── services/    # Servicios API
    │   └── router/      # Configuración de rutas
    └── vite.config.js
```

## Inicio Rápido

### Prerrequisitos

- Node.js (v16 o superior)
- MongoDB (local o remoto)
- npm o yarn

### Instalación

1. Clonar el repositorio (si aplica)

2. Configurar el Backend:
```bash
cd backend
npm install
```

Crear archivo `.env`:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/movies_catalog
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

3. Configurar el Frontend:
```bash
cd frontend
npm install
```

4. Iniciar MongoDB (si es local):
```bash
mongod
```

5. Iniciar el Backend:
```bash
cd backend
npm run dev
```

6. Iniciar el Frontend:
```bash
cd frontend
npm run dev
```

7. Poblar la base de datos con datos de prueba (opcional):
```bash
cd backend
npm run seed
```

8. Acceder a la aplicación:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

9. Ejecutar tests:
```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## Documentación Detallada

- [Documentación del Backend](./backend/README.md)
- [Documentación del Frontend](./frontend/README.md)
- [Endpoints del API](./backend/ENDPOINTS.md)

## Modelos de Datos

### Movie
- Title, type (movie/series), synopsis
- Release year, duration/seasons/episodes
- Genres, original language, tags
- Directors, writers, cast
- Poster image, trailer URL
- Average rating, featured, published

### Artist
- Name, birth date, biography
- Image, roles (actor, director, etc.)

### Genre
- Name

### User
- Username, email, password (hashed)
- Role (admin/user)

### Review
- User, movie, comment
- Rating (1-5), dates

## Endpoints Principales

### Autenticación
- `POST /api/auth/register` - Registro
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Películas
- `GET /api/movies` - Listar (con filtros)
- `GET /api/movies/featured` - Destacadas
- `GET /api/movies/:id/similar` - Similares
- `GET /api/movies/:id` - Detalle
- `POST /api/movies` - Crear (requiere auth)
- `PUT /api/movies/:id` - Actualizar (requiere auth)
- `PATCH /api/movies/:id/status` - Actualizar estado (requiere admin)
- `DELETE /api/movies/:id` - Eliminar (requiere admin)

### API Pública
- `GET /api/public/movies` - Listar públicas
- `GET /api/public/movies/:id` - Detalle público

Ver documentación completa en [backend/README.md](./backend/README.md) y [backend/ENDPOINTS.md](./backend/ENDPOINTS.md)

## Autenticación y Permisos

- Usuarios no autenticados: Solo lectura de obras publicadas
- Usuarios autenticados: Pueden aportar obras y escribir reseñas
- Administradores: Acceso completo a todas las funcionalidades

El sistema utiliza JWT (JSON Web Tokens) para la autenticación.

## Características de la Interfaz

- Diseño moderno y responsive
- Navegación intuitiva
- Búsqueda y filtrado en tiempo real
- Visualización de películas destacadas
- Sistema de reseñas integrado
- Gestión de aportaciones del usuario

## Tecnologías Utilizadas

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- CORS

### Frontend
- Vue.js 3
- Vite
- Vue Router
- Pinia
- Axios

## Requisitos Funcionales Implementados

- RF_1: Modelos de datos en MongoDB/Mongoose
- RF_2: Búsqueda y filtrado avanzado
- RF_3: Aportación de obras por usuarios
- RF_4: Obras similares
- RF_5: Reseñas y valoraciones
- RF_6: Obras destacadas
- RF_7: API REST pública
- RF_8: Navegación y menú principal
- RF_9: Registro y autenticación de usuarios

## Scripts de Testing

El proyecto incluye scripts para testing:

- `npm run test:data` (backend): Crear datos de prueba para testing
- `npm run test:endpoints` (backend): Testear todos los endpoints del API
- `npm test`: Ejecutar tests unitarios

Ver [backend/scripts/README.md](./backend/scripts/README.md) para más detalles.

## Licencia

ISC

---

Nota: Asegúrate de cambiar el `JWT_SECRET` en producción y configurar adecuadamente las variables de entorno.
