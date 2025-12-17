# Express API con Swagger

API REST para gestión de películas con documentación automática usando Swagger/OpenAPI.

## Características

- Express.js con arquitectura Routes → Controllers → Services
- Documentación interactiva con Swagger UI
- OpenAPI 3.0 specification
- Endpoints CRUD completos
- JSDoc para documentar endpoints

## Instalación

```bash
npm install
```

## Ejecutar

```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## Documentación Swagger

Una vez iniciado el servidor, accede a:

```
http://localhost:3000/api-docs
```

Desde la interfaz de Swagger UI podrás:
- Ver todos los endpoints disponibles
- Leer la documentación de cada endpoint
- Probar las peticiones directamente desde el navegador
- Ver ejemplos de request y response
- Conocer los códigos de respuesta HTTP

## Endpoints

### GET /api/movies
Obtiene todas las películas

```bash
curl http://localhost:3000/api/movies
```

### GET /api/movies/:id
Obtiene una película por ID

```bash
curl http://localhost:3000/api/movies/1
```

### GET /api/movies/search?title=
Busca películas por título

```bash
curl "http://localhost:3000/api/movies/search?title=inception"
```

### POST /api/movies
Crea una nueva película

```bash
curl -X POST http://localhost:3000/api/movies \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Interstellar",
    "director": "Christopher Nolan",
    "year": 2014,
    "genre": "Sci-Fi"
  }'
```

### PUT /api/movies/:id
Actualiza una película existente

```bash
curl -X PUT http://localhost:3000/api/movies/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Inception Updated",
    "year": 2010
  }'
```

### DELETE /api/movies/:id
Elimina una película

```bash
curl -X DELETE http://localhost:3000/api/movies/1
```

## Estructura del Proyecto

```
express_api_swagger/
├── server.js                    # Configuración del servidor y Swagger
├── swagger.js                   # Configuración de OpenAPI/Swagger
├── package.json
├── controllers/
│   └── movies.controller.js    # Lógica de los endpoints (con JSDoc)
├── routes/
│   └── movies.routes.js        # Definición de rutas
└── services/
    └── movies.service.js       # Lógica de negocio
```

## ¿Qué es Swagger?

Swagger (ahora OpenAPI) es un estándar para documentar APIs REST que permite:

1. **Documentación automática** - Se genera a partir del código
2. **Interfaz interactiva** - Probar endpoints sin Postman
3. **Validación** - Especificar tipos de datos y validaciones
4. **Generación de clientes** - Crear SDKs automáticamente
5. **Estándar industrial** - Usado por miles de empresas

## Cómo Funciona

### 1. Configuración en swagger.js

Define la estructura base de la API:
- Información general (título, versión, descripción)
- Servidores disponibles
- Schemas de datos (Movie, Error)

### 2. JSDoc en Controllers

Cada endpoint se documenta con comentarios especiales:

```javascript
/**
 * @swagger
 * /api/movies:
 *   get:
 *     summary: Obtener todas las películas
 *     tags: [Movies]
 *     responses:
 *       200:
 *         description: Lista de películas
 */
export const getAllMovies = (req, res) => {
  // código del endpoint
};
```

### 3. Swagger UI

La librería `swagger-ui-express` genera automáticamente una interfaz web con:
- Listado de endpoints organizados por tags
- Botón "Try it out" para probar cada endpoint
- Ejemplos de request y response
- Códigos de estado HTTP documentados

## Componentes de Swagger

### Schemas

Define la estructura de los datos:

```javascript
Movie: {
  type: 'object',
  properties: {
    id: { type: 'integer', example: 1 },
    title: { type: 'string', example: 'Inception' },
    director: { type: 'string', example: 'Nolan' }
  }
}
```

### Parámetros

Documenta parámetros de ruta, query, o body:

```javascript
parameters:
  - in: path
    name: id
    required: true
    schema:
      type: integer
```

### Responses

Especifica las posibles respuestas:

```javascript
responses:
  200:
    description: Éxito
  404:
    description: No encontrado
```

## Ventajas de usar Swagger

✅ **Documentación siempre actualizada** - Se genera del código
✅ **Facilita el testing** - No necesitas Postman
✅ **Mejora la comunicación** - Frontend y Backend usan la misma documentación
✅ **Validación automática** - Define contratos claros
✅ **Estándar OpenAPI** - Compatible con muchas herramientas

## Próximos Pasos

Para ampliar este ejemplo puedes:

1. Agregar autenticación con JWT (documentar con `securitySchemes`)
2. Añadir validación de datos con express-validator
3. Conectar a una base de datos real (MongoDB, PostgreSQL)
4. Exportar la especificación OpenAPI como JSON/YAML
5. Generar clientes automáticos para diferentes lenguajes
6. Añadir más schemas (Actor, Director, Genre)

## Recursos

- [Swagger Editor](https://editor.swagger.io/) - Editor online para OpenAPI
- [OpenAPI Specification](https://swagger.io/specification/) - Documentación oficial
- [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc) - JSDoc a Swagger
- [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express) - UI para Express
