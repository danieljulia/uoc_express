import Genre from '../models/Genre.js';

export const getGenres = async (req, res) => {
  try {
    const genres = await Genre.find().sort({ name: 1 });
    res.json(genres);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getGenreById = async (req, res) => {
  try {
    const genre = await Genre.findById(req.params.id);
    if (!genre) {
      return res.status(404).json({ message: 'Género no encontrado' });
    }
    res.json(genre);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createGenre = async (req, res) => {
  try {
    const genre = new Genre(req.body);
    await genre.save();
    res.status(201).json(genre);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateGenre = async (req, res) => {
  try {
    const genre = await Genre.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!genre) {
      return res.status(404).json({ message: 'Género no encontrado' });
    }
    res.json(genre);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteGenre = async (req, res) => {
  try {
    const genre = await Genre.findByIdAndDelete(req.params.id);
    if (!genre) {
      return res.status(404).json({ message: 'Género no encontrado' });
    }
    res.json({ message: 'Género eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

