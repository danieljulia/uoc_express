import Movie from "../models/Movie.js";
import { ok, created, error } from "../utils/responses.js";

// GET /movies
export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    return ok(res, movies, "Películas obtenidas correctamente");
  } catch (err) {
    console.error("Error obteniendo películas:", err);
    return error(res, 500, "Error obteniendo películas");
  }
};

// POST /movies
export const createMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    return created(res, movie, "Película creada exitosamente");
  } catch (err) {
    console.error("Error creando película:", err);
    return error(res, 400, "Error creando película");
  }
};

// GET /movies/:id
export const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    
    if (!movie) {
      return error(res, 404, "Película no encontrada");
    }
    
    return ok(res, movie, "Película encontrada");
  } catch (err) {
    console.error("Error obteniendo película:", err);
    return error(res, 404, "Película no encontrada");
  }
};

// PUT /movies/:id
export const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!movie) {
      return error(res, 404, "Película no encontrada");
    }
    
    return ok(res, movie, "Película actualizada exitosamente");
  } catch (err) {
    console.error("Error actualizando película:", err);
    return error(res, 400, "Error actualizando la película");
  }
};

// DELETE /movies/:id
export const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);
    
    if (!movie) {
      return error(res, 404, "Película no encontrada");
    }
    
    return ok(res, movie, "Película eliminada exitosamente");
  } catch (err) {
    console.error("Error eliminando película:", err);
    return error(res, 400, "Error eliminando la película");
  }
};
