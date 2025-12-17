import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Movies API',
      version: '1.0.0',
      description: 'API REST para gestionar películas con documentación Swagger',
      contact: {
        name: 'API Support',
        email: 'support@movies.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo'
      }
    ],
    tags: [
      {
        name: 'Movies',
        description: 'Operaciones sobre películas'
      }
    ],
    components: {
      schemas: {
        Movie: {
          type: 'object',
          required: ['title', 'director', 'year'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID único de la película',
              example: 1
            },
            title: {
              type: 'string',
              description: 'Título de la película',
              example: 'Inception'
            },
            director: {
              type: 'string',
              description: 'Director de la película',
              example: 'Christopher Nolan'
            },
            year: {
              type: 'integer',
              description: 'Año de estreno',
              example: 2010
            },
            genre: {
              type: 'string',
              description: 'Género de la película',
              example: 'Sci-Fi'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Película no encontrada'
            }
          }
        }
      }
    }
  },
  apis: ['./controllers/*.js', './routes/*.js']
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
