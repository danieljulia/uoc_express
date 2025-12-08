import Movie from "../models/Movie.js";

// GET /movies
export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (err) {
    console.error("Error obteniendo películas!:", err);
    res.status(500).json({ error: "Error obteniendo películas!", details: err.message });
  }
};

// POST /movies
export const createMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (err) {
    res.status(400).json({ error: "Error creando película" });
  }
};

// GET /movies/:id
export const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    res.json(movie);
  } catch (err) {
    res.status(404).json({ error: "Película no encontrada" });
  }
};

// PUT /movies/:id
export const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(movie);
  } catch (err) {
    res.status(400).json({ error: "Error actualizando la película" });
  }
};

// DELETE /movies/:id
export const deleteMovie = async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: "Película eliminada" });
  } catch (err) {
    res.status(400).json({ error: "Error eliminando la película" });
  }
};
