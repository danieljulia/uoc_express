# JWT - JSON Web Token Ejemplo Mínimo

Ejemplo básico de autenticación con JWT (JSON Web Token) en Express.

## Instalación

```bash
npm install
```

## Ejecutar

```bash
node server.js
```

El servidor estará disponible en `http://localhost:3000`

## Endpoints

- POST /login - Obtener token (credenciales: admin/1234)
- GET /profile - Ruta protegida (requiere token)
- GET /public - Ruta pública (sin token)

## Flujo de autenticación

1. El usuario envía sus credenciales al endpoint `/login`
2. Si las credenciales son válidas, el servidor genera un JWT
3. El cliente guarda el token
4. Para acceder a rutas protegidas, el cliente envía el token en el header `Authorization`

## Ejemplos de uso

### 1. Login - Obtener token

```bash
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "1234"}'
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Respuesta error (credenciales incorrectas):**
```json
{
  "error": "Credenciales inválidas"
}
```

### 2. Acceder a ruta protegida CON token

```bash
curl http://localhost:3000/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "username": "admin",
    "role": "admin",
    "iat": 1701360000,
    "exp": 1701363600
  }
}
```

### 3. Acceder a ruta protegida SIN token

```bash
curl http://localhost:3000/profile
```

**Respuesta:**
```json
{
  "error": "Token no proporcionado"
}
```

### 4. Acceder a ruta pública (sin token)

```bash
curl http://localhost:3000/public
```

**Respuesta:**
```json
{
  "message": "Esta ruta es pública, no necesita token"
}
```

## Credenciales de prueba

- **Username**: admin
- **Password**: 1234

## Como funciona el JWT

1. **Generar token** (`jwt.sign()`):
   - Payload: datos del usuario (username, role, etc.)
   - Secret key: clave secreta para firmar
   - Opciones: tiempo de expiración (1h en este caso)

2. **Verificar token** (`jwt.verify()`):
   - Extrae el token del header `Authorization: Bearer <token>`
   - Verifica la firma con la secret key
   - Decodifica el payload

3. **Middleware de autenticación**:
   - Intercepta las peticiones a rutas protegidas
   - Valida el token
   - Si es válido, permite el acceso y añade `req.user` con los datos
   - Si no es válido, retorna error 401

## Flujo completo de ejemplo

```bash
# 1. Hacer login y guardar el token
TOKEN=$(curl -s -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "1234"}' | jq -r '.token')

# 2. Usar el token para acceder a ruta protegida
curl http://localhost:3000/profile \
  -H "Authorization: Bearer $TOKEN"
```

## Estructura del token JWT

Un JWT tiene 3 partes separadas por puntos:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzAxMzYwMDAwLCJleHAiOjE3MDEzNjM2MDB9.signature
```

- **Header** (azul): Algoritmo y tipo
- **Payload** (rojo): Datos del usuario
- **Signature** (verde): Firma para verificar autenticidad

Puedes decodificar tokens en: https://jwt.io
