import mongoose from 'mongoose';

const artistSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  fechaNacimiento: Date,
  biografia: String,
  roles: [{
    type: String,
    enum: ['actor', 'director', 'guionista']
  }]
}, {
  timestamps: true
});

export default mongoose.model('Artist', artistSchema);
