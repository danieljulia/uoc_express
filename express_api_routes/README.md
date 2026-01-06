# Express API with Routes

API REST usando Express Router para organizar las rutas de manera modular.

## Descripción

Es una implementación de la API REST de películas de la carpeta `express_api` usando Express Router para organizar las rutas de manera modular. Controladores y servicios separados.

Se ha definido un servicio para buscar películas por nombre.
Para ello se ha creado un nuevo endpoint: `GET /api/movies/search?q=matrix`
El parámetro `q` es obligatorio y se valida en el controlador.

## Estructura del Proyecto

```
express_api_routes/
├── index.js                       # Servidor principal
├── .env                          # Variables de entorno
├── routes/
│   └── movies.routes.js          # Definición de rutas
├── controllers/
│   └── movies.controller.js      # Lógica de negocio y validaciones
├── services/
│   └── movies.service.js         # Acceso a datos (CRUD)
├── eslint.config.js              # Configuración de ESLint
└── package.json
```

## Variables de Entorno

El proyecto utiliza **dotenv** para gestionar variables de entorno. Crea un archivo `.env` en la raíz del proyecto:

```bash
PORT=3000
```

### Variables disponibles

- `PORT`: Puerto en el que se ejecuta el servidor (por defecto: 3000)

## ESLint

Este proyecto utiliza **ESLint** para mantener la calidad del código y seguir buenas prácticas de programación.

### Configuración

El archivo `eslint.config.js` define las reglas de linting:

- **Formato**: Indentación de 2 espacios, comillas simples, punto y coma obligatorio
- **Estilo**: Espaciado consistente, llaves obligatorias en bloques
- **Calidad**: Comparaciones estrictas (`===`), sin variables sin usar
- **ES Modules**: Soporte para `import/export`

### Scripts disponibles

```bash
# Verificar errores de linting
npm run lint

# Corregir automáticamente errores de linting
npm run lint:fix
```

### Reglas principales

- `indent`: Indentación de 2 espacios
- `quotes`: Uso de comillas simples
- `semi`: Punto y coma obligatorio
- `eqeqeq`: Comparaciones estrictas (`===` y `!==`)
- `curly`: Llaves obligatorias en todos los bloques
- `comma-dangle`: Coma final en objetos y arrays multilínea
- `no-unused-vars`: Advertencia sobre variables no utilizadas
- `no-console`: Permitido (útil para logs del servidor)

## Endpoints

- `GET /api/movies` - Obtener todas las películas
- `GET /api/movies/search?q=matrix` - **Buscar películas por nombre (usa Service)**
- `GET /api/movies/:id` - Obtener una película por índice
- `POST /api/movies` - Crear una película
- `PUT /api/movies/:id` - Actualizar una película
- `DELETE /api/movies/:id` - Eliminar una película

## Instalación

```bash
# Instalar dependencias
npm install
```

## Uso

### Iniciar el servidor

```bash
# Modo producción
npm start

# Modo desarrollo (con nodemon)
npm run dev
```

### Verificar calidad del código

```bash
# Ejecutar linter
npm run lint

# Corregir errores automáticamente
npm run lint:fix
```

El servidor estará disponible en `http://localhost:3000`

## Buenas prácticas implementadas

1. **Separación de responsabilidades**: Routes → Controllers → Services
2. **ESLint**: Mantiene código limpio y consistente
3. **ES Modules**: Uso de `import/export` en lugar de `require`
4. **Validación**: Validaciones en controllers antes de procesar datos
5. **CORS**: Configurado para permitir peticiones cross-origin
6. **Código modular**: Facilita mantenimiento y escalabilidad
