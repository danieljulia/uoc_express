import express from 'express';
import morgan from 'morgan';

const app = express();

// Morgan con diferentes formatos
// 'dev' - formato para desarrollo (coloreado)
app.use(morgan('dev'));

// Datos de ejemplo
const products = [
  { id: 1, name: 'Laptop', price: 999 },
  { id: 2, name: 'Mouse', price: 25 },
  { id: 3, name: 'Teclado', price: 75 }
];

// Rutas
app.get('/', (req, res) => {
  res.json({ message: 'API con Morgan - Logs HTTP' });
});

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.json(product);
});

app.get('/slow', (req, res) => {
  // Ruta lenta para ver tiempo de respuesta en logs
  setTimeout(() => {
    res.json({ message: 'Respuesta lenta (2 segundos)' });
  }, 2000);
});

app.listen(3000, () => {
  console.log('Servidor en puerto 3000');
  console.log('Morgan está registrando todas las peticiones HTTP');
});
