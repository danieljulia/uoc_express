import Artist from '../models/Artist.js';

export const getArtists = async (req, res) => {
  try {
    const { page = 1, limit = 10, name, role } = req.query;

    const query = {};
    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }
    if (role) {
      query.roles = role;
    }

    const artists = await Artist.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ name: 1 });

    const total = await Artist.countDocuments(query);

    res.json({
      artists,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getArtistById = async (req, res) => {
  try {
    const artist = await Artist.findById(req.params.id);
    if (!artist) {
      return res.status(404).json({ message: 'Artista no encontrado' });
    }
    res.json(artist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createArtist = async (req, res) => {
  try {
    // Mapear birth_date a birthDate
    const { birth_date, ...rest } = req.body;
    const artistData = {
      ...rest,
      birthDate: birth_date || rest.birthDate
    };

    const artist = new Artist(artistData);
    await artist.save();
    res.status(201).json(artist);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateArtist = async (req, res) => {
  try {
    const artist = await Artist.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!artist) {
      return res.status(404).json({ message: 'Artista no encontrado' });
    }
    res.json(artist);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteArtist = async (req, res) => {
  try {
    const artist = await Artist.findByIdAndDelete(req.params.id);
    if (!artist) {
      return res.status(404).json({ message: 'Artista no encontrado' });
    }
    res.json({ message: 'Artista eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

