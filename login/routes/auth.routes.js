// routes/auth.routes.js
import express from 'express';
import { loginUser, registerUser } from '../controllers/auth.controller.js';

const router = express.Router();

// Ruta de login
router.post('/login', loginUser);

// Ruta de registro
router.post('/register', registerUser);

export default router;
