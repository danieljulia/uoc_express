import validator from "validator";

const users = [];

// POST /users - Crear usuario con validación
export const createUser = (req, res) => {
  const { name, email, age, website } = req.body;

  // Validar nombre (no vacío)
  if (!name || validator.isEmpty(name.trim())) {
    return res.status(400).json({ error: "El nombre es requerido" });
  }

  // Validar nombre (solo letras y espacios)
  if (!validator.isAlpha(name, 'es-ES', { ignore: ' ' })) {
    return res.status(400).json({ error: "El nombre solo puede contener letras" });
  }

  // Validar email
  if (!email || !validator.isEmail(email)) {
    return res.status(400).json({ error: "Email inválido" });
  }

  // Validar edad (número entero positivo)
  if (age && !validator.isInt(String(age), { min: 1, max: 120 })) {
    return res.status(400).json({ error: "La edad debe ser un número entre 1 y 120" });
  }

  // Validar website (URL válida, opcional)
  if (website && !validator.isURL(website)) {
    return res.status(400).json({ error: "Website debe ser una URL válida" });
  }

  // Crear usuario
  const user = {
    id: users.length + 1,
    name: validator.trim(name),
    email: validator.normalizeEmail(email),
    age: age ? parseInt(age) : null,
    website: website || null
  };

  users.push(user);
  res.status(201).json(user);
};

// GET /users - Obtener todos los usuarios
export const getUsers = (req, res) => {
  res.json(users);
};
