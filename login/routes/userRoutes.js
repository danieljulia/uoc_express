import express from 'express';
import { auth, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// Ruta protegida - requiere estar autenticado
router.get("/profile", auth, (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
});

// Ruta protegida - requiere rol admin
router.get("/admin", auth, requireRole('admin'), (req, res) => {
  res.json({
    success: true,
    message: "Bienvenido admin",
    user: req.user
  });
});

export default router;