// index.js
import express from 'express'; // o require('express') si usas CommonJS
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Ruta de prueba, responde a la petición GET a la raíz
app.get('/', (req, res) => {
  res.send('¡Servidor Node.js corriendo!');

  /* Simula consulta lenta a DB
  setTimeout(() => {
    res.send('¡Hola cliente!');
  }, 2000);
  */

});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
})