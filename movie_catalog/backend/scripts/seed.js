import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Movie from '../models/Movie.js';
import Artist from '../models/Artist.js';
import Genre from '../models/Genre.js';
import User from '../models/User.js';
import Review from '../models/Review.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/movies_catalog';

async function seedDatabase() {
  try {
    // Conectar a MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    // Limpiar colecciones existentes
    await Movie.deleteMany({});
    await Artist.deleteMany({});
    await Genre.deleteMany({});
    await User.deleteMany({});
    await Review.deleteMany({});
    console.log('🗑️  Colecciones limpiadas');

    // Crear géneros
    const genres = await Genre.insertMany([
      { name: 'Action' },
      { name: 'Comedy' },
      { name: 'Drama' },
      { name: 'Science Fiction' },
      { name: 'Horror' },
      { name: 'Romance' },
      { name: 'Adventure' },
      { name: 'Thriller' },
      { name: 'Fantasy' },
      { name: 'Documentary' },
      { name: 'Crime' }
    ]);
    console.log(`✅ ${genres.length} géneros creados`);

    // Crear artistas
    const artists = await Artist.insertMany([
      {
        name: 'Christopher Nolan',
        birthDate: new Date('1970-07-30'),
        biography: 'Director, guionista y productor británico conocido por películas como Inception, Interstellar y The Dark Knight.',
        roles: ['director', 'writer'],
        image: 'https://via.placeholder.com/300x400?text=Christopher+Nolan'
      },
      {
        name: 'Leonardo DiCaprio',
        birthDate: new Date('1974-11-11'),
        biography: 'Actor estadounidense ganador del Oscar, conocido por sus papeles en Titanic, The Revenant e Inception.',
        roles: ['actor'],
        image: 'https://via.placeholder.com/300x400?text=Leonardo+DiCaprio'
      },
      {
        name: 'Quentin Tarantino',
        birthDate: new Date('1963-03-27'),
        biography: 'Director y guionista estadounidense conocido por Pulp Fiction, Kill Bill y Django Unchained.',
        roles: ['director', 'writer'],
        image: 'https://via.placeholder.com/300x400?text=Quentin+Tarantino'
      },
      {
        name: 'Emma Stone',
        birthDate: new Date('1988-11-06'),
        biography: 'Actriz estadounidense ganadora del Oscar, conocida por La La Land, The Favourite y Cruella.',
        roles: ['actress'],
        image: 'https://via.placeholder.com/300x400?text=Emma+Stone'
      },
      {
        name: 'Denis Villeneuve',
        birthDate: new Date('1967-10-03'),
        biography: 'Director canadiense conocido por Arrival, Blade Runner 2049 y Dune.',
        roles: ['director'],
        image: 'https://via.placeholder.com/300x400?text=Denis+Villeneuve'
      },
      {
        name: 'Timothée Chalamet',
        birthDate: new Date('1995-12-27'),
        biography: 'Actor estadounidense conocido por Call Me by Your Name, Dune y Little Women.',
        roles: ['actor'],
        image: 'https://via.placeholder.com/300x400?text=Timothée+Chalamet'
      },
      {
        name: 'David Fincher',
        birthDate: new Date('1962-08-28'),
        biography: 'Director estadounidense conocido por Seven, Fight Club, The Social Network y Gone Girl.',
        roles: ['director'],
        image: 'https://via.placeholder.com/300x400?text=David+Fincher'
      },
      {
        name: 'Scarlett Johansson',
        birthDate: new Date('1984-11-22'),
        biography: 'Actriz estadounidense conocida por Lost in Translation, The Avengers y Marriage Story.',
        roles: ['actress'],
        image: 'https://via.placeholder.com/300x400?text=Scarlett+Johansson'
      },
      {
        name: 'Ryan Murphy',
        birthDate: new Date('1965-11-09'),
        biography: 'Creador y productor estadounidense conocido por American Horror Story, Glee y Pose.',
        roles: ['director', 'writer', 'producer'],
        image: 'https://via.placeholder.com/300x400?text=Ryan+Murphy'
      },
      {
        name: 'Evan Peters',
        birthDate: new Date('1987-01-20'),
        biography: 'Actor estadounidense conocido por sus papeles en American Horror Story y X-Men.',
        roles: ['actor'],
        image: 'https://via.placeholder.com/300x400?text=Evan+Peters'
      }
    ]);
    console.log(`✅ ${artists.length} artistas creados`);

    // Crear usuarios
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@movies.com',
      password: 'admin123',
      role: 'admin'
    });

    const regularUser = await User.create({
      username: 'usuario1',
      email: 'usuario1@movies.com',
      password: 'user123',
      role: 'user'
    });

    const regularUser2 = await User.create({
      username: 'usuario2',
      email: 'usuario2@movies.com',
      password: 'user123',
      role: 'user'
    });
    console.log('✅ Usuarios creados');

    // Crear películas
    const movies = await Movie.insertMany([
      {
        title: 'Inception',
        published: true,
        type: 'movie',
        synopsis: 'Un ladrón que roba secretos a través de la tecnología de compartir sueños recibe la tarea inversa de plantar una idea en la mente de un CEO.',
        releaseYear: 2010,
        duration: 148,
        genres: [genres.find(g => g.name === 'Science Fiction')._id, genres.find(g => g.name === 'Action')._id],
        originalLanguage: 'English',
        tags: ['sueños', 'realidad', 'mente'],
        directors: [artists.find(a => a.name === 'Christopher Nolan')._id],
        writers: [artists.find(a => a.name === 'Christopher Nolan')._id],
        cast: [artists.find(a => a.name === 'Leonardo DiCaprio')._id],
        posterImage: 'https://via.placeholder.com/300x450?text=Inception',
        trailerUrl: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
        featured: true,
        averageRating: 4.5,
        createdBy: adminUser._id
      },
      {
        title: 'Interstellar',
        published: true,
        type: 'movie',
        synopsis: 'Un equipo de exploradores viaja a través de un agujero de gusano en el espacio en un intento de asegurar la supervivencia de la humanidad.',
        releaseYear: 2014,
        duration: 169,
        genres: [genres.find(g => g.name === 'Science Fiction')._id, genres.find(g => g.name === 'Drama')._id],
        originalLanguage: 'English',
        tags: ['espacio', 'agujero de gusano', 'humanidad'],
        directors: [artists.find(a => a.name === 'Christopher Nolan')._id],
        writers: [artists.find(a => a.name === 'Christopher Nolan')._id],
        cast: [artists.find(a => a.name === 'Leonardo DiCaprio')._id],
        posterImage: 'https://via.placeholder.com/300x450?text=Interstellar',
        trailerUrl: 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
        featured: true,
        averageRating: 4.7,
        createdBy: adminUser._id
      },
      {
        title: 'Dune',
        published: true,
        type: 'movie',
        synopsis: 'Paul Atreides lidera una rebelión para liberar a su familia y su pueblo de la opresión de una fuerza maligna.',
        releaseYear: 2021,
        duration: 155,
        genres: [genres.find(g => g.name === 'Science Fiction')._id, genres.find(g => g.name === 'Adventure')._id],
        originalLanguage: 'English',
        tags: ['desierto', 'especias', 'futuro'],
        directors: [artists.find(a => a.name === 'Denis Villeneuve')._id],
        cast: [artists.find(a => a.name === 'Timothée Chalamet')._id],
        posterImage: 'https://via.placeholder.com/300x450?text=Dune',
        trailerUrl: 'https://www.youtube.com/watch?v=8g18jFHCLXk',
        featured: true,
        averageRating: 4.6,
        createdBy: adminUser._id
      },
      {
        title: 'Pulp Fiction',
        published: true,
        type: 'movie',
        synopsis: 'Las vidas de dos asesinos a sueldo, un boxeador, un gángster y su esposa, y un par de bandidos se entrelazan en cuatro historias de violencia y redención.',
        releaseYear: 1994,
        duration: 154,
        genres: [genres.find(g => g.name === 'Crime')._id, genres.find(g => g.name === 'Drama')._id],
        originalLanguage: 'English',
        tags: ['crimen', 'violencia', 'no lineal'],
        directors: [artists.find(a => a.name === 'Quentin Tarantino')._id],
        writers: [artists.find(a => a.name === 'Quentin Tarantino')._id],
        posterImage: 'https://via.placeholder.com/300x450?text=Pulp+Fiction',
        trailerUrl: 'https://www.youtube.com/watch?v=s7EdQ4FqbhY',
        featured: true,
        averageRating: 4.8,
        createdBy: adminUser._id
      },
      {
        title: 'The Social Network',
        published: true,
        type: 'movie',
        synopsis: 'La historia de la creación de Facebook y las batallas legales que siguieron.',
        releaseYear: 2010,
        duration: 120,
        genres: [genres.find(g => g.name === 'Drama')._id],
        originalLanguage: 'English',
        tags: ['facebook', 'tecnología', 'biografía'],
        directors: [artists.find(a => a.name === 'David Fincher')._id],
        posterImage: 'https://via.placeholder.com/300x450?text=The+Social+Network',
        trailerUrl: 'https://www.youtube.com/watch?v=lB95KLmpLR4',
        featured: true,
        averageRating: 4.4,
        createdBy: adminUser._id
      },
      {
        title: 'Stranger Things',
        published: true,
        type: 'series',
        synopsis: 'Cuando un niño desaparece, su madre, un jefe de policía y sus amigos deben enfrentarse a fuerzas sobrenaturales aterradoras para recuperarlo.',
        releaseYear: 2016,
        seasons: 4,
        episodes: 42,
        genres: [genres.find(g => g.name === 'Science Fiction')._id, genres.find(g => g.name === 'Horror')._id],
        originalLanguage: 'English',
        tags: ['80s', 'sobrenatural', 'niños'],
        directors: [artists.find(a => a.name === 'Ryan Murphy')._id],
        posterImage: 'https://via.placeholder.com/300x450?text=Stranger+Things',
        trailerUrl: 'https://www.youtube.com/watch?v=b9EkMc79ZSU',
        featured: false,
        averageRating: 4.6,
        createdBy: regularUser._id
      },
      {
        title: 'Breaking Bad',
        published: true,
        type: 'series',
        synopsis: 'Un profesor de química de secundaria con cáncer terminal se convierte en un fabricante de metanfetaminas para asegurar el futuro de su familia.',
        releaseYear: 2008,
        seasons: 5,
        episodes: 62,
        genres: [genres.find(g => g.name === 'Drama')._id, genres.find(g => g.name === 'Thriller')._id],
        originalLanguage: 'English',
        tags: ['drogas', 'crimen', 'transformación'],
        posterImage: 'https://via.placeholder.com/300x450?text=Breaking+Bad',
        trailerUrl: 'https://www.youtube.com/watch?v=HhesaQXLuRY',
        featured: false,
        averageRating: 4.9,
        createdBy: regularUser._id
      },
      {
        title: 'La La Land',
        published: true,
        type: 'movie',
        synopsis: 'Un pianista de jazz y una aspirante a actriz se enamoran mientras persiguen sus sueños en Los Ángeles.',
        releaseYear: 2016,
        duration: 128,
        genres: [genres.find(g => g.name === 'Romance')._id, genres.find(g => g.name === 'Comedy')._id],
        originalLanguage: 'English',
        tags: ['música', 'musical', 'sueños'],
        cast: [artists.find(a => a.name === 'Emma Stone')._id],
        posterImage: 'https://via.placeholder.com/300x450?text=La+La+Land',
        trailerUrl: 'https://www.youtube.com/watch?v=0pdqf4P9MB8',
        featured: false,
        averageRating: 4.3,
        createdBy: regularUser2._id
      },
      {
        title: 'American Horror Story',
        published: true,
        type: 'series',
        synopsis: 'Una antología de terror que explora diferentes temas y ubicaciones en cada temporada.',
        releaseYear: 2011,
        seasons: 12,
        episodes: 130,
        genres: [genres.find(g => g.name === 'Horror')._id, genres.find(g => g.name === 'Drama')._id],
        originalLanguage: 'English',
        tags: ['terror', 'antología', 'sobrenatural'],
        directors: [artists.find(a => a.name === 'Ryan Murphy')._id],
        cast: [artists.find(a => a.name === 'Evan Peters')._id],
        posterImage: 'https://via.placeholder.com/300x450?text=American+Horror+Story',
        trailerUrl: 'https://www.youtube.com/watch?v=6odc7P7x6mU',
        featured: false,
        averageRating: 4.2,
        createdBy: regularUser2._id
      },
      {
        title: 'The Matrix',
        published: true,
        type: 'movie',
        synopsis: 'Un programador descubre que la realidad que percibe es una simulación creada por máquinas.',
        releaseYear: 1999,
        duration: 136,
        genres: [genres.find(g => g.name === 'Science Fiction')._id, genres.find(g => g.name === 'Action')._id],
        originalLanguage: 'English',
        tags: ['realidad virtual', 'filosofía', 'acción'],
        posterImage: 'https://via.placeholder.com/300x450?text=The+Matrix',
        trailerUrl: 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
        featured: false,
        averageRating: 4.7,
        createdBy: adminUser._id
      }
    ]);
    console.log(`✅ ${movies.length} películas/series creadas`);

    // Crear reseñas
    const reviews = await Review.insertMany([
      {
        user: regularUser._id,
        movie: movies[0]._id, // Inception
        comment: 'Una obra maestra del cine. La trama es compleja pero fascinante.',
        rating: 5
      },
      {
        user: regularUser2._id,
        movie: movies[0]._id, // Inception
        comment: 'Excelente película, aunque un poco confusa al principio.',
        rating: 4
      },
      {
        user: regularUser._id,
        movie: movies[1]._id, // Interstellar
        comment: 'Emocionante y visualmente impresionante. Una experiencia cinematográfica única.',
        rating: 5
      },
      {
        user: regularUser2._id,
        movie: movies[2]._id, // Dune
        comment: 'Una adaptación épica de la novela. La cinematografía es increíble.',
        rating: 5
      },
      {
        user: regularUser._id,
        movie: movies[3]._id, // Pulp Fiction
        comment: 'Un clásico del cine. La narrativa no lineal es genial.',
        rating: 5
      },
      {
        user: regularUser2._id,
        movie: movies[4]._id, // The Social Network
        comment: 'Interesante biografía. Muy bien actuada y dirigida.',
        rating: 4
      },
      {
        user: regularUser._id,
        movie: movies[5]._id, // Stranger Things
        comment: 'Una serie increíble que captura perfectamente los años 80.',
        rating: 5
      },
      {
        user: regularUser2._id,
        movie: movies[6]._id, // Breaking Bad
        comment: 'La mejor serie de televisión que he visto. Absolutamente perfecta.',
        rating: 5
      }
    ]);
    console.log(`✅ ${reviews.length} reseñas creadas`);

    // Actualizar valoraciones medias
    for (const movie of movies) {
      const movieReviews = reviews.filter(r => r.movie.toString() === movie._id.toString());
      if (movieReviews.length > 0) {
        const totalRating = movieReviews.reduce((sum, review) => sum + review.rating, 0);
        const averageRating = (totalRating / movieReviews.length).toFixed(1);
        await Movie.findByIdAndUpdate(movie._id, { averageRating: parseFloat(averageRating) });
      }
    }
    console.log('✅ Valoraciones medias actualizadas');

    console.log('\n🎉 Base de datos poblada exitosamente!');
    console.log('\n📊 Resumen:');
    console.log(`   - ${genres.length} géneros`);
    console.log(`   - ${artists.length} artistas`);
    console.log(`   - ${movies.length} películas/series`);
    console.log(`   - ${reviews.length} reseñas`);
    console.log('   - 3 usuarios (admin, usuario1, usuario2)');
    console.log('\n🔑 Credenciales:');
    console.log('   Admin: admin@movies.com / admin123');
    console.log('   Usuario 1: usuario1@movies.com / user123');
    console.log('   Usuario 2: usuario2@movies.com / user123');

  } catch (error) {
    console.error('❌ Error al poblar la base de datos:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\n👋 Conexión cerrada');
  }
}

seedDatabase();

