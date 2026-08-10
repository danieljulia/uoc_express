
import express from 'express';
const app = express();
const PORT=3000


app.get('/', (req, res) => {
   res.send('¡Hola mundo!');

  // Simula consulta lenta a DB
  // para probarlo sustituir linea anterior por:
  /*
  setTimeout(() => {
    res.send('¡Hola cliente!');
  }, 2000);
*/

});

// Iniciar servidor
app.listen(PORT, () => {
 console.log(`Servidor Express corriendo en http://localhost:${PORT}`);
});
