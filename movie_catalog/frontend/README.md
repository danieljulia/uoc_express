# Frontend2 - Movies Catalog Portal

Aplicación web real para usuarios finales desarrollada con Vue.js 3 y Vite. Portal completo de catálogo de películas y series donde los usuarios pueden consultar, explorar y contribuir con contenido.

## Descripción

Este frontend es una aplicación completa y funcional para usuarios finales. Permite a los usuarios:

- Explorar películas y series destacadas
- Buscar y filtrar en el catálogo completo
- Ver detalles completos de cada película/serie
- Registrarse e iniciar sesión
- Contribuir con nuevas películas y series
- Ver y gestionar sus propias contribuciones
- Escribir y leer reseñas

## Características

- **Página de inicio**: Muestra películas destacadas
- **Catálogo completo**: Búsqueda y filtrado avanzado
- **Detalles de película**: Información completa, reparto, géneros, reseñas
- **Sistema de autenticación**: Registro y login de usuarios
- **Contribuciones**: Los usuarios pueden añadir nuevas películas/series
- **Reseñas**: Sistema de valoraciones y comentarios
- **Diseño simple y limpio**: Sin iconos, enfocado en funcionalidad

## Requisitos Previos

- Node.js (v16 o superior)
- npm o yarn
- Backend corriendo en `http://localhost:3000`

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Asegúrate de que el backend esté corriendo en `http://localhost:3000`

3. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5174`

## Estructura del Proyecto

```
frontend2/
├── src/
│   ├── views/          # Vistas principales
│   │   ├── Home.vue              # Página de inicio con destacadas
│   │   ├── Catalog.vue           # Catálogo con búsqueda y filtros
│   │   ├── MovieDetail.vue        # Detalle completo de película
│   │   ├── Login.vue              # Página de login
│   │   ├── Register.vue          # Página de registro
│   │   ├── Contribute.vue         # Formulario para contribuir
│   │   └── MyContributions.vue   # Mis aportaciones
│   ├── services/       # Servicios API
│   │   └── api.js
│   ├── router/         # Configuración de rutas
│   │   └── index.js
│   ├── App.vue         # Componente raíz
│   ├── main.js         # Punto de entrada
│   └── style.css       # Estilos globales
├── index.html
├── vite.config.js
└── package.json
```

## Páginas Disponibles

### Home (/)
Página principal que muestra las películas destacadas. Los usuarios pueden hacer clic en cualquier película para ver sus detalles.

### Catalog (/catalog)
Catálogo completo con funcionalidades de búsqueda y filtrado:
- Búsqueda por título
- Filtro por tipo (película/serie)
- Filtro por año
- Filtro por idioma
- Paginación

### Movie Detail (/movie/:id)
Página de detalle de película/serie que muestra:
- Información completa (título, año, sinopsis, etc.)
- Géneros
- Directores y reparto
- Películas similares
- Reseñas y sistema para escribir nuevas reseñas

### Login (/login)
Página de inicio de sesión para usuarios registrados.

### Register (/register)
Página de registro para nuevos usuarios.

### Contribute (/contribute)
Formulario para que los usuarios contribuyan con nuevas películas o series. Requiere autenticación.

### My Contributions (/my-contributions)
Lista de todas las películas/series que el usuario ha contribuido. Muestra el estado (publicado/pendiente). Requiere autenticación.

## Funcionalidades Principales

### Autenticación
- Registro de nuevos usuarios
- Login con email y contraseña
- Logout
- Protección de rutas que requieren autenticación
- Token JWT almacenado en localStorage

### Búsqueda y Filtrado
- Búsqueda en tiempo real por título
- Filtros múltiples (tipo, año, idioma)
- Paginación de resultados
- Limpieza de filtros

### Contribuciones
- Formulario completo para añadir películas/series
- Campos adaptativos según tipo (duración para películas, temporadas/episodios para series)
- Validación de campos requeridos
- Estado de publicación (pendiente hasta aprobación)

### Reseñas
- Ver todas las reseñas de una película
- Escribir nuevas reseñas (requiere login)
- Sistema de valoración de 1 a 5 estrellas
- Comentarios de texto

## Tecnologías Utilizadas

- **Vue.js 3**: Framework JavaScript progresivo
- **Vite**: Build tool y servidor de desarrollo
- **Vue Router**: Router para navegación SPA
- **Axios**: Cliente HTTP para peticiones API

## Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Construye la aplicación para producción
- `npm run preview`: Previsualiza la build de producción

## Diseño

El diseño es simple y funcional:
- Colores neutros y profesionales
- Sin iconos, solo texto y elementos funcionales
- Diseño responsive que se adapta a diferentes tamaños de pantalla
- Navegación clara e intuitiva
- Feedback visual para acciones del usuario

## Notas

- Las contribuciones de usuarios quedan en estado "pendiente" hasta que un administrador las apruebe
- Solo los usuarios autenticados pueden contribuir y escribir reseñas
- El token de autenticación se mantiene en localStorage
- Las imágenes de póster tienen un placeholder si no están disponibles

## Licencia

ISC
