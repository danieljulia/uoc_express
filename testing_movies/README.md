# Testing de Backend - Películas y Actores

Ejemplo completo de testing en Node.js y Express usando Jest y Supertest.

## Instalación

```bash
npm install
```

## Estructura del Proyecto

```
testing_movies/
├── src/
│   ├── app.js                    # Aplicación Express con rutas
│   ├── server.js                 # Servidor HTTP
│   ├── utils/
│   │   ├── peliculas.js          # Funciones de lógica de negocio
│   │   └── enriquecer.js         # Funciones que usan servicios externos
│   └── services/
│       └── valoraciones.js       # Servicio externo simulado
└── tests/
    ├── peliculas.test.js         # Tests unitarios de funciones
    ├── endpoints.test.js         # Tests de integración de endpoints
    ├── actores.test.js           # Tests de endpoints de actores
    └── mocking.test.js           # Tests con mocking de dependencias
```

## Ejecutar Tests

### Ejecutar todos los tests una vez
```bash
npm test
```

### Modo watch - reejecuta tests al detectar cambios
```bash
npm run test:watch
```

### Generar reporte de cobertura
```bash
npm run test:coverage
```

## Tipos de Tests

### 1. Tests Unitarios (peliculas.test.js)

Los tests unitarios verifican funciones individuales de manera aislada.

**Ejemplo de función en `src/utils/peliculas.js`:**
```javascript
function calcularDuracionTotal(peliculas) {
    return peliculas.reduce((total, pelicula) => total + pelicula.duracion, 0);
}
```

**Test unitario:**
```javascript
test('calcularDuracionTotal debe sumar todas las duraciones', () => {
    const peliculas = [
        { duracion: 148 },
        { duracion: 136 }
    ];
    expect(calcularDuracionTotal(peliculas)).toBe(284);
});
```

### 2. Tests de Endpoints (endpoints.test.js, actores.test.js)

Los tests de integración verifican que las rutas HTTP funcionen correctamente usando `supertest`.

**Ejemplo de ruta en `src/app.js`:**
```javascript
app.get("/peliculas/:id", (req, res) => {
    const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
    if (!pelicula) {
        return res.status(404).json({ error: "Película no encontrada" });
    }
    res.status(200).json(pelicula);
});
```

**Test de endpoint:**
```javascript
it("debe retornar una película específica", async () => {
    const res = await request(app).get("/peliculas/1");
    
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(1);
});
```

### 3. Tests con Mocking (mocking.test.js)

El mocking permite simular dependencias externas (APIs, bases de datos, servicios).

**¿Por qué usar mocks?**
- No depender de servicios externos durante tests
- Tests más rápidos
- Control total sobre las respuestas
- Evitar costos de APIs de pago

**Ejemplo de mock:**
```javascript
jest.mock('../src/services/valoraciones');

test('enriquecerPelicula debe añadir datos externos', async () => {
    // Simular respuesta del servicio externo
    valoracionesService.obtenerValoracionExterna.mockResolvedValue({
        rating: 9.0,
        votos: 20000
    });

    const resultado = await enriquecerPelicula({ titulo: "Inception" });
    
    expect(resultado.ratingExterno).toBe(9.0);
});
```

## Matchers de Jest

Jest incluye múltiples "matchers" para verificar resultados:

```javascript
// Igualdad estricta
expect(valor).toBe(5);

// Igualdad de objetos/arrays
expect(objeto).toEqual({ id: 1, nombre: "Test" });

// Verdadero/Falso
expect(valor).toBeTruthy();
expect(valor).toBeFalsy();

// Arrays
expect(array).toHaveLength(3);
expect(array).toContain("elemento");

// Números
expect(numero).toBeGreaterThan(5);
expect(numero).toBeLessThan(10);
expect(numero).toBeCloseTo(8.7, 1);

// Propiedades de objetos
expect(objeto).toHaveProperty("id");

// Promesas/Async
await expect(promesa).resolves.toBe(valor);
await expect(promesa).rejects.toThrow(Error);
```

## Comandos de NPM para Testing

En `package.json`:

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watchAll",
    "test:coverage": "jest --coverage"
  }
}
```

### `npm test`
Ejecuta todos los tests una vez.

### `npm run test:watch`
Modo watch - reejecuta automáticamente los tests al guardar cambios.
- `--watchAll`: Reejecuta todos los tests
- `--watch`: Solo reejecuta tests afectados (usa git diff)

### `npm run test:coverage`
Genera un reporte de cobertura que muestra:
- % de líneas cubiertas por tests
- % de funciones testeadas
- % de branches (if/else) cubiertos
- Archivo HTML con reporte detallado en `coverage/`

**Ejemplo de salida:**
```
------------------|---------|----------|---------|---------|
File              | % Stmts | % Branch | % Funcs | % Lines |
------------------|---------|----------|---------|---------|
All files         |   95.12 |    88.23 |   91.66 |   95.12 |
 peliculas.js     |     100 |      100 |     100 |     100 |
 app.js           |   93.75 |    85.71 |      90 |   93.75 |
------------------|---------|----------|---------|---------|
```

## Ejemplos de Prueba

### Obtener todas las películas
```bash
curl http://localhost:3000/peliculas
```

### Obtener película por ID
```bash
curl http://localhost:3000/peliculas/1
```

### Crear nueva película
```bash
curl -X POST http://localhost:3000/peliculas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Pulp Fiction","director":"Tarantino","anio":1994,"rating":8.9}'
```

### Buscar películas por director
```bash
curl "http://localhost:3000/buscar?director=Nolan"
```

## Buenas Prácticas

1. **Tests independientes**: Cada test debe poder ejecutarse solo
2. **Nombres descriptivos**: Los nombres deben explicar qué se está testeando
3. **Arrange-Act-Assert**: Organizar tests en 3 secciones
   - Arrange: Preparar datos
   - Act: Ejecutar función/acción
   - Assert: Verificar resultado
4. **Limpiar mocks**: Usar `beforeEach` para limpiar estado entre tests
5. **Cobertura alta**: Apuntar a >80% de cobertura de código
6. **Tests rápidos**: Los tests deben ejecutarse rápidamente

## Diferencias Jest vs Mocha+Chai

### Jest (usado en este ejemplo)
- Todo incluido (test runner, assertions, mocks)
- Configuración mínima
- Más moderno y popular
- Sintaxis: `expect().toBe()`

### Mocha + Chai
- Más modular (necesitas instalar por separado)
- Más configurable
- Sintaxis: `expect().to.equal()`

Ambos son válidos, Jest es más usado actualmente.
