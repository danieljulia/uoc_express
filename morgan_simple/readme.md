# Morgan Simple

Ejemplo minimalista de logs HTTP con Morgan.

## ¿Qué es Morgan?

Morgan es un middleware de logging HTTP para Node.js. Registra automáticamente información sobre cada petición HTTP que recibe tu servidor.

## Instalación

```bash
npm install
```

## Ejecutar

```bash
npm start
```

## Probar

```bash
# Ver todos los productos
curl http://localhost:3000/products

# Ver producto específico
curl http://localhost:3000/products/1

# Producto no encontrado (genera log 404)
curl http://localhost:3000/products/999

# Ruta lenta (verás el tiempo de respuesta en los logs)
curl http://localhost:3000/slow
```

## Qué muestra Morgan

Con el formato `'dev'` verás en la consola:

```
GET /products 200 2.345 ms - 123
GET /products/1 200 1.234 ms - 45
GET /products/999 404 0.789 ms - 35
GET /slow 200 2001.567 ms - 50
```

Cada línea incluye:
- **Método HTTP** (GET, POST, PUT, DELETE)
- **URL** de la petición
- **Código de estado** (200, 404, 500, etc.) - coloreado:
  - Verde: 2xx (éxito)
  - Amarillo: 3xx (redirección)
  - Rojo: 4xx/5xx (error)
- **Tiempo de respuesta** en milisegundos
- **Tamaño de respuesta** en bytes

## Otros formatos de Morgan

```javascript
// Formato completo (estilo Apache)
app.use(morgan('combined'));

// Formato corto
app.use(morgan('short'));

// Formato mínimo
app.use(morgan('tiny'));

// Formato personalizado
app.use(morgan(':method :url :status :response-time ms'));
```

## Utilidad

Morgan es útil para:
- Ver qué rutas están siendo accedidas
- Detectar errores (códigos 4xx, 5xx)
- Medir rendimiento (tiempo de respuesta)
- Debugging durante desarrollo
