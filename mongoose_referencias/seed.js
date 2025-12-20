import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Artist from './models/Artist.js';
import Movie from './models/Movie.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    // Conectar a MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB conectado');

    // Limpiar colecciones
    await Artist.deleteMany({});
    await Movie.deleteMany({});
    console.log('Colecciones limpiadas');

    // Crear artistas
    const artistas = await Artist.create([
      {
        nombre: 'Leonardo DiCaprio',
        fechaNacimiento: new Date('1974-11-11'),
        biografia: 'Actor estadounidense ganador del Oscar',
        roles: ['actor']
      },
      {
        nombre: 'Christopher Nolan',
        fechaNacimiento: new Date('1970-07-30'),
        biografia: 'Director y guionista británico-estadounidense',
        roles: ['director', 'guionista']
      },
      {
        nombre: 'Marion Cotillard',
        fechaNacimiento: new Date('1975-09-30'),
        biografia: 'Actriz francesa ganadora del Oscar',
        roles: ['actor']
      },
      {
        nombre: 'Tom Hardy',
        fechaNacimiento: new Date('1977-09-15'),
        biografia: 'Actor británico',
        roles: ['actor']
      },
      {
        nombre: 'Quentin Tarantino',
        fechaNacimiento: new Date('1963-03-27'),
        biografia: 'Director y guionista estadounidense',
        roles: ['director', 'guionista']
      },
      {
        nombre: 'Uma Thurman',
        fechaNacimiento: new Date('1970-04-29'),
        biografia: 'Actriz estadounidense',
        roles: ['actor']
      },
      {
        nombre: 'John Travolta',
        fechaNacimiento: new Date('1954-02-18'),
        biografia: 'Actor estadounidense',
        roles: ['actor']
      },
      {
        nombre: 'Matthew McConaughey',
        fechaNacimiento: new Date('1969-11-04'),
        biografia: 'Actor estadounidense ganador del Oscar',
        roles: ['actor']
      },
      {
        nombre: 'Anne Hathaway',
        fechaNacimiento: new Date('1982-11-12'),
        biografia: 'Actriz estadounidense ganadora del Oscar',
        roles: ['actor']
      }
    ]);

    console.log(`${artistas.length} artistas creados`);

    // Buscar artistas por nombre para las referencias
    const diCaprio = artistas.find(a => a.nombre === 'Leonardo DiCaprio');
    const nolan = artistas.find(a => a.nombre === 'Christopher Nolan');
    const cotillard = artistas.find(a => a.nombre === 'Marion Cotillard');
    const hardy = artistas.find(a => a.nombre === 'Tom Hardy');
    const tarantino = artistas.find(a => a.nombre === 'Quentin Tarantino');
    const thurman = artistas.find(a => a.nombre === 'Uma Thurman');
    const travolta = artistas.find(a => a.nombre === 'John Travolta');
    const mcConaughey = artistas.find(a => a.nombre === 'Matthew McConaughey');
    const hathaway = artistas.find(a => a.nombre === 'Anne Hathaway');

    // Crear películas
    const peliculas = await Movie.create([
      {
        titulo: 'Inception',
        tipo: 'pelicula',
        anio: 2010,
        sinopsis: 'Un ladrón que roba secretos corporativos a través del uso de la tecnología de compartir sueños.',
        duracion: 148,
        director: nolan._id,
        reparto: [diCaprio._id, cotillard._id, hardy._id],
        valoracion: 8.8,
        publicado: true
      },
      {
        titulo: 'Interstellar',
        tipo: 'pelicula',
        anio: 2014,
        sinopsis: 'Un equipo de exploradores viaja a través de un agujero de gusano en el espacio.',
        duracion: 169,
        director: nolan._id,
        reparto: [mcConaughey._id, hathaway._id],
        valoracion: 8.6,
        publicado: true
      },
      {
        titulo: 'The Dark Knight',
        tipo: 'pelicula',
        anio: 2008,
        sinopsis: 'Batman enfrenta al Joker en una batalla por el alma de Gotham.',
        duracion: 152,
        director: nolan._id,
        reparto: [hardy._id],
        valoracion: 9.0,
        publicado: true
      },
      {
        titulo: 'Pulp Fiction',
        tipo: 'pelicula',
        anio: 1994,
        sinopsis: 'Varias historias criminales de Los Ángeles se entrelazan.',
        duracion: 154,
        director: tarantino._id,
        reparto: [travolta._id, thurman._id],
        valoracion: 8.9,
        publicado: true
      },
      {
        titulo: 'Kill Bill',
        tipo: 'pelicula',
        anio: 2003,
        sinopsis: 'Una asesina busca venganza contra sus antiguos compañeros.',
        duracion: 111,
        director: tarantino._id,
        reparto: [thurman._id],
        valoracion: 8.1,
        publicado: true
      },
      {
        titulo: 'Django Unchained',
        tipo: 'pelicula',
        anio: 2012,
        sinopsis: 'Un esclavo liberado emprende una misión de rescate.',
        duracion: 165,
        director: tarantino._id,
        reparto: [diCaprio._id],
        valoracion: 8.4,
        publicado: true
      }
    ]);

    console.log(`${peliculas.length} películas creadas`);
    console.log('\n✅ Base de datos inicializada correctamente');
    
    // Mostrar resumen
    console.log('\n=== RESUMEN ===');
    console.log(`Total artistas: ${artistas.length}`);
    console.log(`Total películas: ${peliculas.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error en seed:', error);
    process.exit(1);
  }
};

seedDatabase();
