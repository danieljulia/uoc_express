# Validación Simple con validator.js

Ejemplo básico de validación de datos usando `validator.js` en Express.

## Instalación

```bash
npm install
```

## Ejecutar

```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## Validaciones implementadas

- **name**: Requerido, solo letras y espacios
- **email**: Requerido, formato de email válido
- **age**: Opcional, número entero entre 1 y 120
- **website**: Opcional, URL válida

## Endpoints

### POST /api/users - Crear usuario

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Juan Perez",
    "email": "juan@example.com",
    "age": 25,
    "website": "https://juan.com"
  }'
```

### GET /api/users - Obtener todos los usuarios

```bash
curl http://localhost:3000/api/users
```

## Ejemplos de validación

### Caso exitoso
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Ana Lopez", "email": "ana@example.com", "age": 30}'
```

**Respuesta:**
```json
{
  "id": 1,
  "name": "Ana Lopez",
  "email": "ana@example.com",
  "age": 30,
  "website": null
}
```

### Error - Email inválido
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Pedro", "email": "emailinvalido"}'
```

**Respuesta:**
```json
{
  "error": "Email inválido"
}
```

### Error - Nombre con números
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Juan123", "email": "juan@example.com"}'
```

**Respuesta:**
```json
{
  "error": "El nombre solo puede contener letras"
}
```

### Error - Edad fuera de rango
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Maria", "email": "maria@example.com", "age": 150}'
```

**Respuesta:**
```json
{
  "error": "La edad debe ser un número entre 1 y 120"
}
```

### Error - URL inválida
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Carlos", "email": "carlos@example.com", "website": "sitio-invalido"}'
```

**Respuesta:**
```json
{
  "error": "Website debe ser una URL válida"
}
```

## Métodos de validator.js utilizados

- `validator.isEmpty()` - Verificar si está vacío
- `validator.isEmail()` - Validar formato de email
- `validator.isAlpha()` - Validar solo letras
- `validator.isInt()` - Validar número entero con rango
- `validator.isURL()` - Validar formato de URL
- `validator.trim()` - Eliminar espacios
- `validator.normalizeEmail()` - Normalizar email (lowercase, etc.)
