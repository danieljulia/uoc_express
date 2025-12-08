# Login con JWT

Sistema de autenticación con JWT usando Express y MongoDB.

## Instalación

```bash
npm install
```

## Configuración

Asegúrate de que el archivo `.env` tenga:

```
MONGO_URI=mongodb://localhost:27017/loginDB
JWT_SECRET=mi_clave_secreta_super_segura_12345
```

## Ejecutar

```bash
npm start
```

## Endpoints

### POST /api/v1/auth/register - Registrar usuario

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "123456"}'
```

### POST /api/v1/auth/login - Login

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "123456"}'
```

Respuesta incluye el token JWT:
```json
{
  "message": "Login correcto",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "674b5e8f1234567890abcdef",
    "email": "user@example.com",
    "role": "user"
  }
}
```

### GET /api/v1/users/profile - Ver perfil (requiere token)

```bash
curl http://localhost:3000/api/v1/users/profile \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

### GET /api/v1/users/admin - Acceso admin (requiere token y role admin)

```bash
curl http://localhost:3000/api/v1/users/admin \
  -H "Authorization: Bearer TU_TOKEN_AQUI"
```

## Probar paso a paso

1. Registrar usuario:
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "test@test.com", "password": "123456"}'
```

2. Login y copiar el token:
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "test@test.com", "password": "123456"}'
```

3. Usar el token para acceder a rutas protegidas:
```bash
curl http://localhost:3000/api/v1/users/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

## Estructura

- `/routes/auth.routes.js` - Rutas de autenticación (login, register)
- `/routes/userRoutes.js` - Rutas protegidas con JWT
- `/controllers/auth.controller.js` - Lógica de login/register
- `/middlewares/auth.js` - Verificación de JWT y roles
- `/models/User.js` - Modelo de usuario con Mongoose
- `/utils/jwt.js` - Funciones para generar/verificar tokens
