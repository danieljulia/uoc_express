import mongoose from 'mongoose';

const MONGO_URI = 'mongodb://localhost:27017/miDB';

const SerieSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  rate: { type: Number, required: true }
});

// Mongoose pluralizes the model name to form the collection name.
// Model 'Producto' -> collection 'productos'
const Serie = mongoose.model('Seriet', SerieSchema);

async function main() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Conectado a MongoDB:', MONGO_URI);

    // Insert the sample document (similar to `db.serie.insertOne(...)`)
    const sample = { nombre: 'Succession', rate: 9.9 };

    // Avoid inserting duplicates: check if a matching document exists
    const exists = await Serie.findOne(sample).exec();
    if (!exists) {
      const inserted = await Serie.create(sample);
      console.log('Documento insertado:', inserted);
    } else {
      console.log('Documento ya existe (no se inserta de nuevo):', exists);
    }

    // Query all documents in the collection (similar to `db.series.find()`)
    const series = await Serie.find().lean().exec();
    console.log('Productos en la colección `productos`:', series);

  } catch (err) {
    console.error('Error en la operación con MongoDB:', err);
  } finally {
    await mongoose.disconnect();
    // allow caller to end process cleanly
  }
}

// Run when executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main().then(() => process.exit(0));
}
