import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const BASE_URL = process.env.API_URL || 'http://localhost:3000/api';
let adminToken = '';
let userToken = '';
let user2Token = '';
let testMovieId = '';
let testSeriesId = '';
let testReviewId = '';
let testArtistId = '';
let testGenreId = '';

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logTest(name) {
  log(`\n🧪 Testing: ${name}`, 'cyan');
}

function logSuccess(message) {
  log(`  ✅ ${message}`, 'green');
}

function logError(message) {
  log(`  ❌ ${message}`, 'red');
}

function logWarning(message) {
  log(`  ⚠️  ${message}`, 'yellow');
}

async function testEndpoint(name, method, url, data = null, token = null, expectedStatus = 200) {
  try {
    const config = {
      method,
      url: `${BASE_URL}${url}`,
      headers: {}
    };

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (data) {
      config.data = data;
    }

    const response = await axios(config);

    if (response.status === expectedStatus) {
      logSuccess(`${name} - Status: ${response.status}`);
      return { success: true, data: response.data, status: response.status };
    } else {
      logError(`${name} - Expected ${expectedStatus}, got ${response.status}`);
      return { success: false, status: response.status };
    }
  } catch (error) {
    if (error.response && error.response.status === expectedStatus) {
      logSuccess(`${name} - Status: ${error.response.status} (expected error)`);
      return { success: true, data: error.response.data, status: error.response.status };
    } else {
      logError(`${name} - Error: ${error.response?.status || error.message}`);
      return { success: false, error: error.message, status: error.response?.status };
    }
  }
}

// ==================== AUTH ENDPOINTS ====================

async function testAuthEndpoints() {
  logTest('AUTH ENDPOINTS');

  // POST /api/auth/register
  const registerResult = await testEndpoint(
    'POST /api/auth/register',
    'post',
    '/auth/register',
    {
      username: 'testuser_new',
      email: 'newuser@test.com',
      password: 'password123'
    }
  );
  if (registerResult.success && registerResult.data?.token) {
    user2Token = registerResult.data.token;
  }

  // POST /api/auth/login (Admin)
  const adminLoginResult = await testEndpoint(
    'POST /api/auth/login (Admin)',
    'post',
    '/auth/login',
    {
      email: 'admin@test.com',
      password: 'admin123'
    }
  );
  if (adminLoginResult.success && adminLoginResult.data?.token) {
    adminToken = adminLoginResult.data.token;
  }

  // POST /api/auth/login (User)
  const userLoginResult = await testEndpoint(
    'POST /api/auth/login (User)',
    'post',
    '/auth/login',
    {
      email: 'user@test.com',
      password: 'user123'
    }
  );
  if (userLoginResult.success && userLoginResult.data?.token) {
    userToken = userLoginResult.data.token;
  }

  // POST /api/auth/logout
  await testEndpoint(
    'POST /api/auth/logout',
    'post',
    '/auth/logout',
    null,
    userToken
  );
}

// ==================== USER ENDPOINTS ====================

async function testUserEndpoints() {
  logTest('USER ENDPOINTS');

  // GET /api/users/me
  const meResult = await testEndpoint(
    'GET /api/users/me',
    'get',
    '/users/me',
    null,
    userToken
  );

  // GET /api/users/me/movies
  const myMoviesResult = await testEndpoint(
    'GET /api/users/me/movies',
    'get',
    '/users/me/movies',
    null,
    userToken
  );

  // GET /api/users/contributors
  const contributorsResult = await testEndpoint(
    'GET /api/users/contributors',
    'get',
    '/users/contributors'
  );
}

// ==================== MOVIE ENDPOINTS ====================

async function testMovieEndpoints() {
  logTest('MOVIE ENDPOINTS');

  // GET /api/movies (público)
  const moviesPublicResult = await testEndpoint(
    'GET /api/movies (público)',
    'get',
    '/movies?page=1&limit=10'
  );

  // GET /api/movies con filtros
  await testEndpoint(
    'GET /api/movies (con filtros)',
    'get',
    '/movies?type=movie&year=2020&language=English'
  );

  // GET /api/movies/featured
  const featuredResult = await testEndpoint(
    'GET /api/movies/featured',
    'get',
    '/movies/featured'
  );

  // POST /api/movies
  const createMovieResult = await testEndpoint(
    'POST /api/movies',
    'post',
    '/movies',
    {
      title: 'New Test Movie',
      type: 'movie',
      synopsis: 'A new test movie for testing',
      year: 2023,
      duration: 95,
      genres: [],
      language: 'English',
      tags: ['test', 'new'],
      directors: [],
      writers: [],
      cast: [],
      poster: 'https://via.placeholder.com/300x450',
      trailer: 'https://example.com/trailer'
    },
    userToken,
    201
  );
  if (createMovieResult.success && createMovieResult.data?._id) {
    testMovieId = createMovieResult.data._id;
  }

  // GET /api/movies/:id
  if (testMovieId) {
    await testEndpoint(
      'GET /api/movies/:id',
      'get',
      `/movies/${testMovieId}`,
      null,
      userToken
    );
  } else {
    // Usar una película existente
    const moviesResult = await testEndpoint('GET /api/movies', 'get', '/movies');
    if (moviesResult.success && moviesResult.data?.movies?.length > 0) {
      testMovieId = moviesResult.data.movies[0]._id;
      await testEndpoint(
        'GET /api/movies/:id',
        'get',
        `/movies/${testMovieId}`
      );
    }
  }

  // GET /api/movies/:id/similar
  if (testMovieId) {
    await testEndpoint(
      'GET /api/movies/:id/similar',
      'get',
      `/movies/${testMovieId}/similar`
    );
  }

  // GET /api/movies/:id/reviews
  if (testMovieId) {
    await testEndpoint(
      'GET /api/movies/:id/reviews',
      'get',
      `/movies/${testMovieId}/reviews?page=1&limit=10`
    );
  }

  // PUT /api/movies/:id
  if (testMovieId) {
    await testEndpoint(
      'PUT /api/movies/:id',
      'put',
      `/movies/${testMovieId}`,
      {
        title: 'Updated Test Movie'
      },
      userToken
    );
  }

  // PATCH /api/movies/:id/status (solo Admin)
  if (testMovieId && adminToken) {
    await testEndpoint(
      'PATCH /api/movies/:id/status',
      'patch',
      `/movies/${testMovieId}/status`,
      {
        published: true,
        featured: true
      },
      adminToken
    );
  }

  // DELETE /api/movies/:id (solo Admin) - No lo hacemos para no eliminar datos de prueba
  logWarning('DELETE /api/movies/:id - Skipped (no eliminar datos de prueba)');
}

// ==================== REVIEW ENDPOINTS ====================

async function testReviewEndpoints() {
  logTest('REVIEW ENDPOINTS');

  if (!testMovieId) {
    logWarning('No hay movieId disponible, saltando tests de reviews');
    return;
  }

  // POST /api/reviews
  const createReviewResult = await testEndpoint(
    'POST /api/reviews',
    'post',
    '/reviews',
    {
      movie: testMovieId,
      comment: 'Test review comment',
      rating: 5
    },
    userToken,
    201
  );
  if (createReviewResult.success && createReviewResult.data?._id) {
    testReviewId = createReviewResult.data._id;
  }

  // GET /api/reviews
  await testEndpoint(
    'GET /api/reviews',
    'get',
    `/reviews?movieId=${testMovieId}`
  );

  // GET /api/reviews/:id
  if (testReviewId) {
    await testEndpoint(
      'GET /api/reviews/:id',
      'get',
      `/reviews/${testReviewId}`
    );
  }

  // PUT /api/reviews/:id
  if (testReviewId) {
    await testEndpoint(
      'PUT /api/reviews/:id',
      'put',
      `/reviews/${testReviewId}`,
      {
        comment: 'Updated test review',
        rating: 4
      },
      userToken
    );
  }

  // DELETE /api/reviews/:id - No lo hacemos para no eliminar datos de prueba
  logWarning('DELETE /api/reviews/:id - Skipped (no eliminar datos de prueba)');
}

// ==================== ARTIST ENDPOINTS ====================

async function testArtistEndpoints() {
  logTest('ARTIST ENDPOINTS');

  // GET /api/artists (público)
  const artistsResult = await testEndpoint(
    'GET /api/artists',
    'get',
    '/artists?page=1&limit=10'
  );

  // GET /api/artists con filtros
  await testEndpoint(
    'GET /api/artists (con filtros)',
    'get',
    '/artists?name=Test&role=director'
  );

  // POST /api/artists (solo Admin)
  if (adminToken) {
    const createArtistResult = await testEndpoint(
      'POST /api/artists',
      'post',
      '/artists',
      {
        name: 'Test New Artist',
        birth_date: '1990-01-01',
        biography: 'Test biography',
        image: 'https://via.placeholder.com/300x400',
        roles: ['actor']
      },
      adminToken,
      201
    );
    if (createArtistResult.success && createArtistResult.data?._id) {
      testArtistId = createArtistResult.data._id;
    }
  }

  // GET /api/artists/:id
  if (testArtistId) {
    await testEndpoint(
      'GET /api/artists/:id',
      'get',
      `/artists/${testArtistId}`
    );
  } else if (artistsResult.success && artistsResult.data?.artists?.length > 0) {
    testArtistId = artistsResult.data.artists[0]._id;
    await testEndpoint(
      'GET /api/artists/:id',
      'get',
      `/artists/${testArtistId}`
    );
  }

  // PUT /api/artists/:id (solo Admin) - No lo hacemos para no modificar datos de prueba
  logWarning('PUT /api/artists/:id - Skipped (no modificar datos de prueba)');

  // DELETE /api/artists/:id (solo Admin) - No lo hacemos para no eliminar datos de prueba
  logWarning('DELETE /api/artists/:id - Skipped (no eliminar datos de prueba)');
}

// ==================== GENRE ENDPOINTS ====================

async function testGenreEndpoints() {
  logTest('GENRE ENDPOINTS');

  // GET /api/genres (público)
  const genresResult = await testEndpoint(
    'GET /api/genres',
    'get',
    '/genres'
  );

  // POST /api/genres (solo Admin)
  if (adminToken) {
    const createGenreResult = await testEndpoint(
      'POST /api/genres',
      'post',
      '/genres',
      {
        name: 'Test Genre New'
      },
      adminToken,
      201
    );
    if (createGenreResult.success && createGenreResult.data?._id) {
      testGenreId = createGenreResult.data._id;
    }
  }

  // GET /api/genres/:id
  if (testGenreId) {
    await testEndpoint(
      'GET /api/genres/:id',
      'get',
      `/genres/${testGenreId}`
    );
  } else if (genresResult.success && genresResult.data?.length > 0) {
    testGenreId = genresResult.data[0]._id;
    await testEndpoint(
      'GET /api/genres/:id',
      'get',
      `/genres/${testGenreId}`
    );
  }

  // PUT /api/genres/:id (solo Admin) - No lo hacemos para no modificar datos de prueba
  logWarning('PUT /api/genres/:id - Skipped (no modificar datos de prueba)');

  // DELETE /api/genres/:id (solo Admin) - No lo hacemos para no eliminar datos de prueba
  logWarning('DELETE /api/genres/:id - Skipped (no eliminar datos de prueba)');
}

// ==================== TEST DE PERMISOS ====================

async function testPermissions() {
  logTest('TEST DE PERMISOS Y SEGURIDAD');

  // Intentar crear película sin autenticación (debe fallar)
  await testEndpoint(
    'POST /api/movies (sin auth - debe fallar)',
    'post',
    '/movies',
    {
      title: 'Unauthorized Movie',
      type: 'movie',
      synopsis: 'Should fail',
      year: 2023,
      language: 'English'
    },
    null,
    401
  );

  // Intentar eliminar película como User (debe fallar, solo Admin)
  if (testMovieId && userToken) {
    await testEndpoint(
      'DELETE /api/movies/:id (como User - debe fallar)',
      'delete',
      `/movies/${testMovieId}`,
      null,
      userToken,
      403
    );
  }

  // Intentar actualizar estado como User (debe fallar, solo Admin)
  if (testMovieId && userToken) {
    await testEndpoint(
      'PATCH /api/movies/:id/status (como User - debe fallar)',
      'patch',
      `/movies/${testMovieId}/status`,
      { published: true },
      userToken,
      403
    );
  }

  // Intentar crear artista como User (debe fallar, solo Admin)
  if (userToken) {
    await testEndpoint(
      'POST /api/artists (como User - debe fallar)',
      'post',
      '/artists',
      {
        name: 'Unauthorized Artist',
        roles: ['actor']
      },
      userToken,
      403
    );
  }
}

// ==================== MAIN ====================

async function runAllTests() {
  log('\n🚀 Iniciando tests de endpoints...\n', 'blue');
  log(`📍 Base URL: ${BASE_URL}\n`, 'yellow');

  try {
    await testAuthEndpoints();
    await testUserEndpoints();
    await testMovieEndpoints();
    await testReviewEndpoints();
    await testArtistEndpoints();
    await testGenreEndpoints();
    await testPermissions();

    log('\n✨ Tests completados!\n', 'green');
    log('📝 Nota: Algunos tests de DELETE/PUT fueron omitidos para no modificar datos de prueba', 'yellow');
  } catch (error) {
    logError(`Error fatal en los tests: ${error.message}`);
    process.exit(1);
  }
}

// Ejecutar si se llama directamente
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(process.cwd(), '').replace(/\\/g, '/'))) {
  runAllTests();
} else if (!process.argv[1] || process.argv[1].includes('testEndpoints.js')) {
  runAllTests();
}

export { runAllTests, testEndpoint };

