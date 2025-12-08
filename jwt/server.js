import express from "express";
import jwt from "jsonwebtoken";

const app = express();
const SECRET_KEY = "mi_clave_secreta_super_segura";

app.use(express.json());

// Middleware de autenticación
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  
  if (!token) {
    return res.status(401).json({ error: "Token no proporcionado" });
  }
  
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token inválido" });
  }
};

// POST /login - Generar token
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  
  // Validación simple (en producción, validar contra BD)
  if (username === "admin" && password === "1234") {
    const token = jwt.sign(
      { username, role: "admin" },
      SECRET_KEY,
      { expiresIn: "1h" }
    );
    
    return res.json({ success: true, token });
  }
  
  return res.status(401).json({ error: "Credenciales inválidas" });
});

// GET /profile - Ruta protegida
app.get("/profile", auth, (req, res) => {
  res.json({ success: true, data: req.user });
});

// GET /public - Ruta pública (sin auth)
app.get("/public", (req, res) => {
  res.json({ message: "Esta ruta es pública, no necesita token" });
});

app.listen(3000, () => {
  console.log("Servidor JWT corriendo en http://localhost:3000");
});
