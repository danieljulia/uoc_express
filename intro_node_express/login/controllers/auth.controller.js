// controllers/auth.controller.js
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
        if (!user)
            return res.status(400).json({ message: "Usuario no encontrado" });

        // Usar el método del modelo para comparar contraseñas
        const valid = await user.comparePassword(password);
        if (!valid)
            return res.status(401).json({ message: "Contraseña incorrecta" });

        // Crear token JWT
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "2h" }
        );

        res.json({
            message: "Login correcto",
            token,
            user: { id: user._id, email: user.email, role: user.role }
        });

    } catch (err) {
        res.status(500).json({ message: "Error en el servidor" });
    }
};

export const registerUser = async (req, res) => {
    const { email, password, role } = req.body;

    try {
        // El password se hashea automáticamente en el modelo
        const newUser = await User.create({
            email,
            password,
            role: role || "user"
        });

        res.status(201).json({ message: "Usuario registrado", user: newUser });

    } catch (err) {
        console.error("Error creando usuario:", err);
        res.status(400).json({ 
            message: "No se pudo crear el usuario",
            error: err.message 
        });
    }
};
