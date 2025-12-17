import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './swagger.js';
import movieRoutes from './routes/movies.routes.js';

const app = express();

// Middleware
app.use(express.json());

// Documentación Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas
app.use('/api/movies', movieRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    message: 'Movies API con Swagger',
    documentation: 'http://localhost:3000/api-docs'
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log(`Documentación Swagger: http://localhost:${PORT}/api-docs`);
});
