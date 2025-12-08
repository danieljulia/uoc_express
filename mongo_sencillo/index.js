import mongoose from 'mongoose';

//cambiar directamente la url de la base de datos
mongoose.connect('mongodb://localhost:27017/miDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Conectado a MongoDB'))
.catch(err => console.error(err))