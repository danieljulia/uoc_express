const express = require("express");
const app = express();

app.use(express.json());

// Base de datos en memoria
const peliculas = [
    { id: 1, titulo: "Inception", director: "Nolan", anio: 2010, rating: 8.8, duracion: 148, actores: ["DiCaprio", "Hardy"] },
    { id: 2, titulo: "The Matrix", director: "Wachowski", anio: 1999, rating: 8.7, duracion: 136, actores: ["Reeves", "Moss"] },
    { id: 3, titulo: "Interstellar", director: "Nolan", anio: 2014, rating: 8.6, duracion: 169, actores: ["McConaughey", "Hathaway"] }
];

const actores = [
    { id: 1, nombre: "DiCaprio", edad: 49, peliculas: ["Inception", "Titanic"] },
    { id: 2, nombre: "Reeves", edad: 59, peliculas: ["The Matrix", "John Wick"] }
];

// Rutas de películas
app.get("/peliculas", (req, res) => {
    res.status(200).json(peliculas);
});

app.get("/peliculas/:id", (req, res) => {
    const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
    if (!pelicula) {
        return res.status(404).json({ error: "Película no encontrada" });
    }
    res.status(200).json(pelicula);
});

app.post("/peliculas", (req, res) => {
    const { titulo, director, anio, rating, duracion, actores } = req.body;
    
    if (!titulo || !director) {
        return res.status(400).json({ error: "Título y director son obligatorios" });
    }

    const nuevaPelicula = {
        id: peliculas.length + 1,
        titulo,
        director,
        anio: anio || new Date().getFullYear(),
        rating: rating || 0,
        duracion: duracion || 0,
        actores: actores || []
    };

    peliculas.push(nuevaPelicula);
    res.status(201).json(nuevaPelicula);
});

app.delete("/peliculas/:id", (req, res) => {
    const index = peliculas.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) {
        return res.status(404).json({ error: "Película no encontrada" });
    }
    peliculas.splice(index, 1);
    res.status(200).json({ mensaje: "Película eliminada" });
});

// Rutas de actores
app.get("/actores", (req, res) => {
    res.status(200).json(actores);
});

app.get("/actores/:id", (req, res) => {
    const actor = actores.find(a => a.id === parseInt(req.params.id));
    if (!actor) {
        return res.status(404).json({ error: "Actor no encontrado" });
    }
    res.status(200).json(actor);
});

// Ruta de búsqueda
app.get("/buscar", (req, res) => {
    const { director } = req.query;
    if (!director) {
        return res.status(400).json({ error: "Parámetro director requerido" });
    }
    const resultados = peliculas.filter(p => p.director === director);
    res.status(200).json(resultados);
});

module.exports = app;
