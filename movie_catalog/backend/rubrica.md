# Rúbrica de Autoevaluación - Plataforma Full-Stack de Catálogo de Películas y Series

Esta rúbrica te ayudará a verificar que has completado correctamente todos los aspectos de la práctica.

## Instrucciones

Para cada sección, marca con una X el nivel que consideras que has alcanzado. Al final, suma los puntos obtenidos.

**Escala de evaluación:**
- **Excelente (4 puntos)**: Completado correctamente y sin errores
- **Bueno (3 puntos)**: Completado con algunos detalles menores
- **Satisfactorio (2 puntos)**: Completado parcialmente o con errores
- **Necesita Mejora (1 punto)**: Incompleto o con errores significativos
- **No realizado (0 puntos)**: No implementado

---

## 1. Configuración del Proyecto (10 puntos)

### 1.1 Estructura del Backend
- [ ] **Excelente (4)**: Estructura completa con models, controllers, routes, middleware, scripts y tests
- [ ] **Bueno (3)**: Estructura correcta con algunos archivos faltantes
- [ ] **Satisfactorio (2)**: Estructura básica pero incompleta
- [ ] **Necesita Mejora (1)**: Estructura desorganizada
- [ ] **No realizado (0)**: Sin estructura definida

### 1.2 Estructura del Frontend
- [ ] **Excelente (4)**: Estructura completa con components, views, stores, services, router
- [ ] **Bueno (3)**: Estructura correcta con algunos archivos faltantes
- [ ] **Satisfactorio (2)**: Estructura básica pero incompleta
- [ ] **Necesita Mejora (1)**: Estructura desorganizada
- [ ] **No realizado (0)**: Sin estructura definida

### 1.3 Configuración de Dependencias
- [ ] **Excelente (2)**: Todas las dependencias instaladas y funcionando correctamente
- [ ] **Bueno (1.5)**: Dependencias instaladas con algunos problemas menores
- [ ] **Satisfactorio (1)**: Faltan algunas dependencias
- [ ] **Necesita Mejora (0.5)**: Muchas dependencias faltantes
- [ ] **No realizado (0)**: No se han instalado dependencias

---

## 2. Modelos de Datos (15 puntos)

### 2.1 Modelo Movie
- [ ] **Excelente (4)**: Todos los campos requeridos (title, type, synopsis, releaseYear, duration/seasons/episodes, genres, originalLanguage, tags, directors, writers, cast, posterImage, trailerUrl, published, featured, averageRating, createdBy)
- [ ] **Bueno (3)**: Faltan 1-2 campos opcionales
- [ ] **Satisfactorio (2)**: Faltan campos importantes
- [ ] **Necesita Mejora (1)**: Modelo muy incompleto
- [ ] **No realizado (0)**: Modelo no creado

### 2.2 Modelo Artist
- [ ] **Excelente (2)**: Todos los campos (name, birthDate, biography, image, roles)
- [ ] **Bueno (1.5)**: Faltan campos opcionales
- [ ] **Satisfactorio (1)**: Faltan campos importantes
- [ ] **Necesita Mejora (0.5)**: Modelo incompleto
- [ ] **No realizado (0)**: Modelo no creado

### 2.3 Modelo Genre
- [ ] **Excelente (2)**: Campo name con validaciones
- [ ] **Bueno (1.5)**: Campo name sin validaciones
- [ ] **Satisfactorio (1)**: Modelo básico
- [ ] **Necesita Mejora (0.5)**: Modelo incompleto
- [ ] **No realizado (0)**: Modelo no creado

### 2.4 Modelo User
- [ ] **Excelente (3)**: Todos los campos (username, email, password hasheada, role) con validaciones y métodos
- [ ] **Bueno (2)**: Campos básicos con hash de password
- [ ] **Satisfactorio (1.5)**: Campos básicos sin hash
- [ ] **Necesita Mejora (1)**: Modelo incompleto
- [ ] **No realizado (0)**: Modelo no creado

### 2.5 Modelo Review
- [ ] **Excelente (4)**: Todos los campos (user, movie, comment, rating) con validaciones y índice único
- [ ] **Bueno (3)**: Campos básicos con validaciones
- [ ] **Satisfactorio (2)**: Campos básicos sin validaciones
- [ ] **Necesita Mejora (1)**: Modelo incompleto
- [ ] **No realizado (0)**: Modelo no creado

---

## 3. Backend - Endpoints y Funcionalidades (25 puntos)

### 3.1 Autenticación
- [ ] **Excelente (4)**: POST /api/auth/register, POST /api/auth/login, POST /api/auth/logout funcionando correctamente
- [ ] **Bueno (3)**: 2 de 3 endpoints funcionando
- [ ] **Satisfactorio (2)**: 1 de 3 endpoints funcionando
- [ ] **Necesita Mejora (1)**: Endpoints con errores
- [ ] **No realizado (0)**: No implementado

### 3.2 Endpoints de Películas (CRUD)
- [ ] **Excelente (6)**: GET, POST, PUT, PATCH /status, DELETE todos funcionando con permisos correctos
- [ ] **Bueno (4.5)**: 4 de 5 endpoints funcionando
- [ ] **Satisfactorio (3)**: 3 de 5 endpoints funcionando
- [ ] **Necesita Mejora (1.5)**: Menos de 3 endpoints funcionando
- [ ] **No realizado (0)**: No implementado

### 3.3 Búsqueda y Filtrado
- [ ] **Excelente (4)**: Filtros por title, type, year, genre, language funcionando correctamente con paginación
- [ ] **Bueno (3)**: Filtros básicos funcionando
- [ ] **Satisfactorio (2)**: Algunos filtros funcionando
- [ ] **Necesita Mejora (1)**: Filtros con errores
- [ ] **No realizado (0)**: No implementado

### 3.4 Endpoints Especiales de Películas
- [ ] **Excelente (4)**: GET /featured, GET /:id/similar, GET /:id/reviews todos funcionando
- [ ] **Bueno (3)**: 2 de 3 endpoints funcionando
- [ ] **Satisfactorio (2)**: 1 de 3 endpoints funcionando
- [ ] **Necesita Mejora (1)**: Endpoints con errores
- [ ] **No realizado (0)**: No implementado

### 3.5 Endpoints de Reseñas
- [ ] **Excelente (3)**: GET, POST, PUT, DELETE funcionando correctamente
- [ ] **Bueno (2)**: 3 de 4 endpoints funcionando
- [ ] **Satisfactorio (1.5)**: 2 de 4 endpoints funcionando
- [ ] **Necesita Mejora (1)**: Menos de 2 endpoints funcionando
- [ ] **No realizado (0)**: No implementado

### 3.6 Endpoints de Artistas y Géneros
- [ ] **Excelente (2)**: CRUD completo para ambos recursos con permisos correctos
- [ ] **Bueno (1.5)**: CRUD básico funcionando
- [ ] **Satisfactorio (1)**: Algunos endpoints funcionando
- [ ] **Necesita Mejora (0.5)**: Endpoints con errores
- [ ] **No realizado (0)**: No implementado

### 3.7 Endpoints de Usuarios
- [ ] **Excelente (2)**: GET /me, GET /me/movies, GET /contributors funcionando
- [ ] **Bueno (1.5)**: 2 de 3 endpoints funcionando
- [ ] **Satisfactorio (1)**: 1 de 3 endpoints funcionando
- [ ] **Necesita Mejora (0.5)**: Endpoints con errores
- [ ] **No realizado (0)**: No implementado

---

## 4. Autenticación y Seguridad (10 puntos)

### 4.1 Implementación JWT
- [ ] **Excelente (3)**: JWT implementado correctamente con expiración y verificación
- [ ] **Bueno (2)**: JWT básico funcionando
- [ ] **Satisfactorio (1.5)**: JWT con problemas
- [ ] **Necesita Mejora (1)**: JWT mal implementado
- [ ] **No realizado (0)**: No implementado

### 4.2 Hash de Contraseñas
- [ ] **Excelente (2)**: Contraseñas hasheadas con bcrypt antes de guardar
- [ ] **Bueno (1.5)**: Hash implementado con problemas menores
- [ ] **Satisfactorio (1)**: Hash básico
- [ ] **Necesita Mejora (0.5)**: Hash mal implementado
- [ ] **No realizado (0)**: Contraseñas en texto plano

### 4.3 Middleware de Autenticación
- [ ] **Excelente (3)**: Middleware authenticate, isUser, isAdmin funcionando correctamente
- [ ] **Bueno (2)**: Middleware básico funcionando
- [ ] **Satisfactorio (1.5)**: Middleware con problemas
- [ ] **Necesita Mejora (1)**: Middleware mal implementado
- [ ] **No realizado (0)**: No implementado

### 4.4 Control de Permisos
- [ ] **Excelente (2)**: Permisos correctos en todos los endpoints (admin vs user vs público)
- [ ] **Bueno (1.5)**: Permisos básicos funcionando
- [ ] **Satisfactorio (1)**: Algunos permisos incorrectos
- [ ] **Necesita Mejora (0.5)**: Permisos mal implementados
- [ ] **No realizado (0)**: Sin control de permisos

---

## 5. Funcionalidades Especiales (15 puntos)

### 5.1 Obras Similares
- [ ] **Excelente (4)**: Algoritmo funcionando correctamente basado en géneros, directores y reparto
- [ ] **Bueno (3)**: Algoritmo básico funcionando
- [ ] **Satisfactorio (2)**: Algoritmo con problemas
- [ ] **Necesita Mejora (1)**: Algoritmo mal implementado
- [ ] **No realizado (0)**: No implementado

### 5.2 Valoración Media
- [ ] **Excelente (3)**: Cálculo automático de valoración media al crear/actualizar/eliminar reseñas
- [ ] **Bueno (2)**: Cálculo básico funcionando
- [ ] **Satisfactorio (1.5)**: Cálculo con problemas
- [ ] **Necesita Mejora (1)**: Cálculo mal implementado
- [ ] **No realizado (0)**: No implementado

### 5.3 Aportaciones de Usuarios
- [ ] **Excelente (4)**: Usuarios pueden crear obras que quedan pendientes hasta aprobación de admin
- [ ] **Bueno (3)**: Funcionalidad básica funcionando
- [ ] **Satisfactorio (2)**: Funcionalidad con problemas
- [ ] **Necesita Mejora (1)**: Funcionalidad mal implementada
- [ ] **No realizado (0)**: No implementado

### 5.4 Obras Destacadas
- [ ] **Excelente (2)**: Endpoint para obtener obras destacadas funcionando
- [ ] **Bueno (1.5)**: Endpoint básico funcionando
- [ ] **Satisfactorio (1)**: Endpoint con problemas
- [ ] **Necesita Mejora (0.5)**: Endpoint mal implementado
- [ ] **No realizado (0)**: No implementado

### 5.5 API Pública
- [ ] **Excelente (2)**: Endpoints públicos /api/public/movies funcionando sin autenticación
- [ ] **Bueno (1.5)**: Endpoints básicos funcionando
- [ ] **Satisfactorio (1)**: Endpoints con problemas
- [ ] **Necesita Mejora (0.5)**: Endpoints mal implementados
- [ ] **No realizado (0)**: No implementado

---

## 6. Frontend - Componentes y Vistas (15 puntos)

### 6.1 Componentes Principales
- [ ] **Excelente (4)**: NavBar y MovieCard implementados correctamente y reutilizables
- [ ] **Bueno (3)**: Componentes básicos funcionando
- [ ] **Satisfactorio (2)**: Componentes con problemas
- [ ] **Necesita Mejora (1)**: Componentes mal implementados
- [ ] **No realizado (0)**: No implementado

### 6.2 Vistas/Páginas
- [ ] **Excelente (5)**: Todas las vistas implementadas (Home, Catalog, MovieDetail, Login, Register, Contributions, MyContributions)
- [ ] **Bueno (3.5)**: 5-6 vistas implementadas
- [ ] **Satisfactorio (2.5)**: 3-4 vistas implementadas
- [ ] **Necesita Mejora (1)**: Menos de 3 vistas
- [ ] **No realizado (0)**: Sin vistas

### 6.3 Routing
- [ ] **Excelente (3)**: Vue Router configurado correctamente con protección de rutas
- [ ] **Bueno (2)**: Router básico funcionando
- [ ] **Satisfactorio (1.5)**: Router con problemas
- [ ] **Necesita Mejora (1)**: Router mal configurado
- [ ] **No realizado (0)**: No implementado

### 6.4 Gestión de Estado
- [ ] **Excelente (3)**: Pinia implementado correctamente con stores para auth y movies
- [ ] **Bueno (2)**: Stores básicos funcionando
- [ ] **Satisfactorio (1.5)**: Stores con problemas
- [ ] **Necesita Mejora (1)**: Stores mal implementados
- [ ] **No realizado (0)**: No implementado

---

## 7. Frontend - Funcionalidades (10 puntos)

### 7.1 Autenticación en Frontend
- [ ] **Excelente (3)**: Login, registro y logout funcionando correctamente con manejo de tokens
- [ ] **Bueno (2)**: Funcionalidad básica funcionando
- [ ] **Satisfactorio (1.5)**: Funcionalidad con problemas
- [ ] **Necesita Mejora (1)**: Funcionalidad mal implementada
- [ ] **No realizado (0)**: No implementado

### 7.2 Búsqueda y Filtrado
- [ ] **Excelente (3)**: Filtros por título, tipo, año, género, idioma funcionando en tiempo real
- [ ] **Bueno (2)**: Filtros básicos funcionando
- [ ] **Satisfactorio (1.5)**: Algunos filtros funcionando
- [ ] **Necesita Mejora (1)**: Filtros con errores
- [ ] **No realizado (0)**: No implementado

### 7.3 Visualización de Contenido
- [ ] **Excelente (2)**: Películas destacadas, catálogo completo y detalles funcionando correctamente
- [ ] **Bueno (1.5)**: Visualización básica funcionando
- [ ] **Satisfactorio (1)**: Visualización con problemas
- [ ] **Necesita Mejora (0.5)**: Visualización mal implementada
- [ ] **No realizado (0)**: No implementado

### 7.4 Reseñas y Valoraciones
- [ ] **Excelente (2)**: Crear, ver y gestionar reseñas funcionando correctamente
- [ ] **Bueno (1.5)**: Funcionalidad básica funcionando
- [ ] **Satisfactorio (1)**: Funcionalidad con problemas
- [ ] **Necesita Mejora (0.5)**: Funcionalidad mal implementada
- [ ] **No realizado (0)**: No implementado

---

## 8. Testing (10 puntos)

### 8.1 Tests de Endpoints
- [ ] **Excelente (5)**: Tests completos para todos los endpoints principales usando Jest y supertest
- [ ] **Bueno (3.5)**: Tests para la mayoría de endpoints
- [ ] **Satisfactorio (2.5)**: Tests básicos para algunos endpoints
- [ ] **Necesita Mejora (1)**: Tests incompletos o con errores
- [ ] **No realizado (0)**: Sin tests

### 8.2 Script de Datos de Prueba
- [ ] **Excelente (3)**: Script testData.js funcionando correctamente creando todos los datos necesarios
- [ ] **Bueno (2)**: Script básico funcionando
- [ ] **Satisfactorio (1.5)**: Script con problemas
- [ ] **Necesita Mejora (1)**: Script mal implementado
- [ ] **No realizado (0)**: No implementado

### 8.3 Script de Seed
- [ ] **Excelente (2)**: Script seed.js funcionando correctamente con datos de ejemplo completos
- [ ] **Bueno (1.5)**: Script básico funcionando
- [ ] **Satisfactorio (1)**: Script con problemas
- [ ] **Necesita Mejora (0.5)**: Script mal implementado
- [ ] **No realizado (0)**: No implementado

---

## 9. Código y Buenas Prácticas (10 puntos)

### 9.1 Organización del Código
- [ ] **Excelente (3)**: Código bien organizado, separación de responsabilidades clara
- [ ] **Bueno (2)**: Código organizado con algunos problemas menores
- [ ] **Satisfactorio (1.5)**: Código básicamente organizado
- [ ] **Necesita Mejora (1)**: Código desorganizado
- [ ] **No realizado (0)**: Código muy desorganizado

### 9.2 Nombres y Convenciones
- [ ] **Excelente (2)**: Nombres descriptivos, código en inglés, comentarios en español
- [ ] **Bueno (1.5)**: Nombres generalmente buenos
- [ ] **Satisfactorio (1)**: Algunos nombres confusos
- [ ] **Necesita Mejora (0.5)**: Nombres poco descriptivos
- [ ] **No realizado (0)**: Nombres muy confusos

### 9.3 Manejo de Errores
- [ ] **Excelente (3)**: Manejo de errores adecuado en controladores y rutas
- [ ] **Bueno (2)**: Manejo básico de errores
- [ ] **Satisfactorio (1.5)**: Algunos errores manejados
- [ ] **Necesita Mejora (1)**: Poco manejo de errores
- [ ] **No realizado (0)**: Sin manejo de errores

### 9.4 Validaciones
- [ ] **Excelente (2)**: Validaciones en modelos y controladores
- [ ] **Bueno (1.5)**: Validaciones básicas
- [ ] **Satisfactorio (1)**: Algunas validaciones
- [ ] **Necesita Mejora (0.5)**: Pocas validaciones
- [ ] **No realizado (0)**: Sin validaciones

---

## 10. Documentación (5 puntos)

### 10.1 README del Backend
- [ ] **Excelente (2)**: README completo con instrucciones claras, endpoints documentados
- [ ] **Bueno (1.5)**: README con información básica
- [ ] **Satisfactorio (1)**: README incompleto
- [ ] **Necesita Mejora (0.5)**: README muy básico
- [ ] **No realizado (0)**: Sin README

### 10.2 README del Frontend
- [ ] **Excelente (2)**: README completo con instrucciones y estructura documentada
- [ ] **Bueno (1.5)**: README con información básica
- [ ] **Satisfactorio (1)**: README incompleto
- [ ] **Necesita Mejora (0.5)**: README muy básico
- [ ] **No realizado (0)**: Sin README

### 10.3 README Principal
- [ ] **Excelente (1)**: README principal completo con visión general del proyecto
- [ ] **Bueno (0.75)**: README con información básica
- [ ] **Satisfactorio (0.5)**: README incompleto
- [ ] **Necesita Mejora (0.25)**: README muy básico
- [ ] **No realizado (0)**: Sin README

---

## Cálculo de Puntuación

Suma los puntos obtenidos en cada sección:

- **Sección 1**: Configuración del Proyecto: _____ / 10
- **Sección 2**: Modelos de Datos: _____ / 15
- **Sección 3**: Backend - Endpoints: _____ / 25
- **Sección 4**: Autenticación y Seguridad: _____ / 10
- **Sección 5**: Funcionalidades Especiales: _____ / 15
- **Sección 6**: Frontend - Componentes: _____ / 15
- **Sección 7**: Frontend - Funcionalidades: _____ / 10
- **Sección 8**: Testing: _____ / 10
- **Sección 9**: Código y Buenas Prácticas: _____ / 10
- **Sección 10**: Documentación: _____ / 5

**TOTAL: _____ / 125 puntos**

---

## Criterios de Evaluación Final

- **90-125 puntos (72-100%)**: Excelente - Práctica completada correctamente
- **70-89 puntos (56-71%)**: Bueno - Práctica completada con algunos detalles menores
- **50-69 puntos (40-55%)**: Satisfactorio - Práctica completada parcialmente
- **30-49 puntos (24-39%)**: Necesita Mejora - Práctica incompleta
- **0-29 puntos (0-23%)**: Insuficiente - Práctica muy incompleta

---

## Checklist Final Rápido

Antes de entregar, verifica que:

- [ ] El servidor backend inicia sin errores
- [ ] El servidor frontend inicia sin errores
- [ ] Puedes registrarte y hacer login
- [ ] Puedes ver el catálogo de películas
- [ ] Puedes filtrar películas por diferentes criterios
- [ ] Puedes ver detalles de una película
- [ ] Puedes crear una reseña
- [ ] Puedes ver tus aportaciones (si eres usuario)
- [ ] Los tests se ejecutan correctamente (`npm test`)
- [ ] El script de seed funciona (`npm run seed`)
- [ ] La documentación está completa

---

## Notas Adicionales

- Esta rúbrica es una guía de autoevaluación. El profesor puede tener criterios adicionales.
- Si encuentras problemas, revisa la documentación en los README.md de cada carpeta.
- Asegúrate de que todos los endpoints requeridos estén implementados según la especificación.
- Verifica que el código esté en inglés (excepto comentarios) y que los tipos sean "movie" o "series".

