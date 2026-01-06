import mongoose from 'mongoose';

const artistSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  birthDate: {
    type: Date
  },
  biography: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    default: ''
  },
  roles: [{
    type: String,
    enum: ['actor', 'actress', 'director', 'writer', 'producer', 'other']
  }]
}, {
  timestamps: true
});

artistSchema.index({ name: 'text' });

const Artist = mongoose.model('Artist', artistSchema);

export default Artist;

