import express from 'express';
import usersRoutes from './routes/user.routes.js';

const app = express();
app.use(express.json());

app.use('/api/users', usersRoutes);


export default app;
