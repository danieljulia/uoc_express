# Scripts de Testing

Este directorio contiene scripts para crear datos de prueba y testear todos los endpoints del API.

## Scripts Disponibles

### 1. testData.js - Crear Datos de Prueba

Este script crea datos ficticios en la base de datos para testing.

**Uso:**
```bash
npm run test:data
```

O directamente:
```bash
node scripts/testData.js
```

**Qué crea:**
- 8 géneros (Action, Comedy, Drama, Science Fiction, Horror, Romance, Adventure, Thriller)
- 3 artistas (director, actor, writer)
- 3 usuarios:
  - `admin@test.com` / `admin123` (rol: admin)
  - `user@test.com` / `user123` (rol: user)
  - `user2@test.com` / `user123` (rol: user)
- 4 películas/series (3 publicadas, 1 sin publicar)
- 4 reseñas

**Base de datos:**
Por defecto usa `MONGODB_URI_TEST` o `MONGODB_URI` del archivo `.env`. Si no existe, usa `mongodb://localhost:27017/movies_catalog_test`.

**Nota:** Este script limpia todas las colecciones antes de crear nuevos datos.

### 2. testEndpoints.js - Testear Todos los Endpoints (Opcional)

Este script es una alternativa para testear endpoints manualmente. Sin embargo, **se recomienda usar `npm test`** que ejecuta tests automatizados con Jest y supertest.

**Nota:** Los tests de endpoints están cubiertos por `npm test` usando Jest y supertest. Este script es opcional y solo útil para testing manual.

**Uso directo (si se desea usar):**
```bash
node scripts/testEndpoints.js
```

**Requisitos:**
1. El servidor debe estar corriendo en `http://localhost:3000` (o configurar `API_URL` en `.env`)
2. Deben existir datos de prueba (ejecutar `testData.js` primero)

## Flujo de Testing Recomendado

1. **Crear datos de prueba:**
   ```bash
   npm run test:data
   ```

2. **Ejecutar tests automatizados (recomendado):**
   ```bash
   npm test
   ```

   Esto ejecutará todos los tests de endpoints usando Jest y supertest.

## Notas

- `testData.js` limpia todas las colecciones antes de crear nuevos datos
- `npm test` ejecuta tests automatizados de endpoints usando Jest y supertest
- Los tests verifican códigos de estado HTTP, autenticación, autorización y respuestas JSON
- Los tests manejan autenticación JWT automáticamente
- Los tests se ejecutan en una base de datos de test separada (`movies_catalog_test`)

