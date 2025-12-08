# Frontend Login - Vue.js

Frontend de prueba para el sistema de autenticación JWT del backend `/login`.

## Características

- Registro de usuarios
- Login con JWT
- Acceso a rutas protegidas
- Prueba de permisos por rol (admin)
- Interfaz moderna con Vue.js 3
- Almacenamiento del token en localStorage

## Requisitos

- El backend debe estar corriendo en `http://localhost:3000`
- Navegador web moderno

## Uso

### 1. Asegúrate de que el backend esté corriendo

```bash
cd ../login
npm start
```

### 2. Abre el archivo HTML

Simplemente abre `index.html` en tu navegador:

```bash
open index.html
```

O si prefieres usar un servidor local:

```bash
# Con Python 3
python3 -m http.server 8080

# Con Node.js (si tienes http-server instalado globalmente)
npx http-server -p 8080
```

Luego abre: `http://localhost:8080`

## Funcionalidades

### Pestaña Registro
- Crea nuevos usuarios con email y contraseña
- Permite elegir el rol (user o admin)
- Muestra la respuesta del servidor
- Redirige automáticamente al login tras registro exitoso

### Pestaña Login
- Inicia sesión con email y contraseña
- Muestra el token JWT recibido
- Guarda el token en localStorage
- Muestra información del usuario (ID, email, rol)

### Pestaña Rutas Protegidas
- **GET /api/v1/users/profile**: Obtiene el perfil del usuario autenticado
- **GET /api/v1/users/admin**: Ruta que solo pueden acceder usuarios con rol admin
- Botón para cerrar sesión

## Flujo de Prueba Recomendado

1. **Registrar un usuario normal:**
   - Email: `user@test.com`
   - Password: `123456`
   - Rol: `user`

2. **Registrar un administrador:**
   - Email: `admin@test.com`
   - Password: `admin123`
   - Rol: `admin`

3. **Login con usuario normal:**
   - Prueba la ruta `/profile` (debe funcionar)
   - Prueba la ruta `/admin` (debe fallar por falta de permisos)

4. **Cerrar sesión y login con admin:**
   - Prueba ambas rutas (ambas deben funcionar)

## Tecnologías

- **Vue.js 3**: Framework JavaScript reactivo (CDN)
- **Fetch API**: Para las peticiones HTTP
- **LocalStorage**: Para persistir el token JWT
- **CSS3**: Estilos modernos con gradientes y animaciones

## Estructura

```
frontend_login/
├── index.html    # Aplicación Vue.js completa (HTML + CSS + JS)
└── README.md     # Esta documentación
```

## API Endpoints Utilizados

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/auth/register` | Registrar nuevo usuario | No |
| POST | `/api/v1/auth/login` | Iniciar sesión | No |
| GET | `/api/v1/users/profile` | Obtener perfil | Sí |
| GET | `/api/v1/users/admin` | Ruta solo admin | Sí (admin) |

## Solución de Problemas

### Error de CORS

Si ves errores de CORS en la consola, asegúrate de que el backend tenga el middleware de CORS habilitado:

```javascript
// En el backend server.js
import cors from 'cors';
app.use(cors());
```

### Backend no responde

Verifica que el servidor esté corriendo en el puerto 3000:

```bash
lsof -ti:3000
```

### Token expirado

Los tokens JWT expiran después de 2 horas. Si ves errores de token inválido, cierra sesión y vuelve a iniciar sesión.
