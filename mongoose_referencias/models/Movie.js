import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true
  },
  tipo: {
    type: String,
    enum: ['pelicula', 'serie'],
    default: 'pelicula'
  },
  anio: Number,
  sinopsis: String,
  duracion: Number, // solo para películas
  director: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artist'
  },
  reparto: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Artist'
  }],
  valoracion: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  publicado: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Movie', movieSchema);
