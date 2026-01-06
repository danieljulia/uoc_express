import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Movie from '../models/Movie.js';
import Artist from '../models/Artist.js';
import Genre from '../models/Genre.js';
import User from '../models/User.js';
import Review from '../models/Review.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI_TEST || process.env.MONGODB_URI || 'mongodb://localhost:27017/movies_catalog_test';

async function createTestData() {
  try {
    // Conectar a MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB para testing');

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
      { name: 'Thriller' }
    ]);
    console.log(`✅ ${genres.length} géneros creados`);

    // Crear artistas
    const artists = await Artist.insertMany([
      {
        name: 'Test Director 1',
        birthDate: new Date('1970-01-01'),
        biography: 'Test director biography',
        roles: ['director'],
        image: 'https://via.placeholder.com/300x400?text=Director1'
      },
      {
        name: 'Test Actor 1',
        birthDate: new Date('1980-01-01'),
        biography: 'Test actor biography',
        roles: ['actor'],
        image: 'https://via.placeholder.com/300x400?text=Actor1'
      },
      {
        name: 'Test Writer 1',
        birthDate: new Date('1975-01-01'),
        biography: 'Test writer biography',
        roles: ['writer'],
        image: 'https://via.placeholder.com/300x400?text=Writer1'
      }
    ]);
    console.log(`✅ ${artists.length} artistas creados`);

    // Crear usuarios de prueba
    const adminUser = await User.create({
      username: 'testadmin',
      email: 'admin@test.com',
      password: 'admin123',
      role: 'admin'
    });

    const regularUser = await User.create({
      username: 'testuser',
      email: 'user@test.com',
      password: 'user123',
      role: 'user'
    });

    const regularUser2 = await User.create({
      username: 'testuser2',
      email: 'user2@test.com',
      password: 'user123',
      role: 'user'
    });
    console.log('✅ Usuarios de prueba creados');

    // Crear películas de prueba
    const movies = await Movie.insertMany([
      {
        title: 'Test Movie 1',
        published: true,
        type: 'movie',
        synopsis: 'A test movie synopsis',
        releaseYear: 2020,
        duration: 120,
        genres: [genres[0]._id, genres[2]._id],
        originalLanguage: 'English',
        tags: ['test', 'action'],
        directors: [artists[0]._id],
        writers: [artists[2]._id],
        cast: [artists[1]._id],
        posterImage: 'https://via.placeholder.com/300x450?text=Movie1',
        trailerUrl: 'https://example.com/trailer1',
        featured: true,
        averageRating: 4.5,
        createdBy: adminUser._id
      },
      {
        title: 'Test Movie 2',
        published: true,
        type: 'movie',
        synopsis: 'Another test movie synopsis',
        releaseYear: 2021,
        duration: 110,
        genres: [genres[1]._id],
        originalLanguage: 'English',
        tags: ['test', 'comedy'],
        directors: [artists[0]._id],
        cast: [artists[1]._id],
        posterImage: 'https://via.placeholder.com/300x450?text=Movie2',
        featured: false,
        averageRating: 3.8,
        createdBy: regularUser._id
      },
      {
        title: 'Test Series 1',
        published: true,
        type: 'series',
        synopsis: 'A test series synopsis',
        releaseYear: 2019,
        seasons: 3,
        episodes: 30,
        genres: [genres[3]._id, genres[4]._id],
        originalLanguage: 'English',
        tags: ['test', 'sci-fi'],
        directors: [artists[0]._id],
        cast: [artists[1]._id],
        posterImage: 'https://via.placeholder.com/300x450?text=Series1',
        featured: true,
        averageRating: 4.2,
        createdBy: adminUser._id
      },
      {
        title: 'Unpublished Movie',
        published: false,
        type: 'movie',
        synopsis: 'An unpublished movie',
        releaseYear: 2022,
        duration: 100,
        genres: [genres[0]._id],
        originalLanguage: 'English',
        tags: ['test'],
        directors: [artists[0]._id],
        createdBy: regularUser._id
      }
    ]);
    console.log(`✅ ${movies.length} películas/series creadas`);

    // Crear reseñas de prueba
    const reviews = await Review.insertMany([
      {
        user: regularUser._id,
        movie: movies[0]._id,
        comment: 'Great test movie!',
        rating: 5
      },
      {
        user: regularUser2._id,
        movie: movies[0]._id,
        comment: 'Good movie',
        rating: 4
      },
      {
        user: regularUser._id,
        movie: movies[1]._id,
        comment: 'Funny test movie',
        rating: 4
      },
      {
        user: regularUser2._id,
        movie: movies[2]._id,
        comment: 'Interesting series',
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

    console.log('\n🎉 Datos de prueba creados exitosamente!');
    console.log('\n📊 Resumen:');
    console.log(`   - ${genres.length} géneros`);
    console.log(`   - ${artists.length} artistas`);
    console.log(`   - ${movies.length} películas/series`);
    console.log(`   - ${reviews.length} reseñas`);
    console.log('   - 3 usuarios (testadmin, testuser, testuser2)');
    console.log('\n🔑 Credenciales de prueba:');
    console.log('   Admin: admin@test.com / admin123');
    console.log('   User 1: user@test.com / user123');
    console.log('   User 2: user2@test.com / user123');

    // Retornar datos para uso en tests
    return {
      genres,
      artists,
      movies,
      reviews,
      users: {
        admin: adminUser,
        user1: regularUser,
        user2: regularUser2
      }
    };

  } catch (error) {
    console.error('❌ Error al crear datos de prueba:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\n👋 Conexión cerrada');
  }
}

// Si se ejecuta directamente
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(process.cwd(), '').replace(/\\/g, '/'))) {
  createTestData();
} else if (!process.argv[1] || process.argv[1].includes('testData.js')) {
  createTestData();
}

export default createTestData;

