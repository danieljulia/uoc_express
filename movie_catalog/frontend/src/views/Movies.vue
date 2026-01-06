<template>
  <div class="movies">
    <!-- GET /api/movies -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/movies</span>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Page</label>
          <input v-model.number="filters.page" type="number" min="1" />
        </div>
        <div class="form-group">
          <label>Limit</label>
          <input v-model.number="filters.limit" type="number" min="1" />
        </div>
        <div class="form-group">
          <label>Title</label>
          <input v-model="filters.title" type="text" />
        </div>
        <div class="form-group">
          <label>Type</label>
          <select v-model="filters.type">
            <option value="">All</option>
            <option value="movie">Movie</option>
            <option value="series">Series</option>
          </select>
        </div>
        <div class="form-group">
          <label>Year</label>
          <input v-model.number="filters.year" type="number" />
        </div>
        <div class="form-group">
          <label>Language</label>
          <input v-model="filters.language" type="text" />
        </div>
      </div>
      <button @click="getMovies" class="btn btn-primary">Get Movies</button>

      <div v-if="moviesResult" class="data-display">
        <div style="margin-bottom: 10px;">
          <strong>Total:</strong> {{ moviesResult.total }} | 
          <strong>Page:</strong> {{ moviesResult.currentPage }} / {{ moviesResult.totalPages }}
        </div>
        <pre>{{ JSON.stringify(moviesResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- GET /api/movies/featured -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/movies/featured</span>
      </div>
      <button @click="getFeaturedMovies" class="btn btn-primary">Get Featured Movies</button>
      <div v-if="featuredResult" class="data-display">
        <pre>{{ JSON.stringify(featuredResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- GET /api/movies/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/movies/:id</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Movie ID</label>
          <input v-model="movieId" type="text" />
        </div>
      </div>
      <button @click="getMovieById" class="btn btn-primary">Get Movie by ID</button>
      <div v-if="movieResult" class="data-display">
        <pre>{{ JSON.stringify(movieResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- GET /api/movies/:id/similar -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/movies/:id/similar</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Movie ID</label>
          <input v-model="similarMovieId" type="text" />
        </div>
      </div>
      <button @click="getSimilarMovies" class="btn btn-primary">Get Similar Movies</button>
      <div v-if="similarResult" class="data-display">
        <pre>{{ JSON.stringify(similarResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- GET /api/movies/:id/reviews -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/movies/:id/reviews</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Movie ID</label>
          <input v-model="reviewsMovieId" type="text" />
        </div>
        <div class="form-group">
          <label>Page</label>
          <input v-model.number="reviewsPage" type="number" min="1" />
        </div>
        <div class="form-group">
          <label>Limit</label>
          <input v-model.number="reviewsLimit" type="number" min="1" />
        </div>
      </div>
      <button @click="getMovieReviews" class="btn btn-primary">Get Movie Reviews</button>
      <div v-if="reviewsResult" class="data-display">
        <pre>{{ JSON.stringify(reviewsResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- POST /api/movies -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-post">POST</span>
        <span class="path">/api/movies</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Auth</span>
      </div>

      <form @submit.prevent="createMovie">
        <div class="form-row">
          <div class="form-group">
            <label>Title *</label>
            <input v-model="newMovie.title" type="text" required />
          </div>
          <div class="form-group">
            <label>Type *</label>
            <select v-model="newMovie.type" required>
              <option value="">Select...</option>
              <option value="movie">Movie</option>
              <option value="series">Series</option>
            </select>
          </div>
          <div class="form-group">
            <label>Synopsis *</label>
            <textarea v-model="newMovie.synopsis" required></textarea>
          </div>
          <div class="form-group">
            <label>Year *</label>
            <input v-model.number="newMovie.year" type="number" required />
          </div>
          <div class="form-group">
            <label>Duration (minutes, for movies)</label>
            <input v-model.number="newMovie.duration" type="number" />
          </div>
          <div class="form-group">
            <label>Seasons (for series)</label>
            <input v-model.number="newMovie.seasons" type="number" />
          </div>
          <div class="form-group">
            <label>Episodes (for series)</label>
            <input v-model.number="newMovie.episodes" type="number" />
          </div>
          <div class="form-group">
            <label>Language *</label>
            <input v-model="newMovie.language" type="text" required />
          </div>
          <div class="form-group">
            <label>Poster URL</label>
            <input v-model="newMovie.poster" type="text" />
          </div>
          <div class="form-group">
            <label>Trailer URL</label>
            <input v-model="newMovie.trailer" type="text" />
          </div>
        </div>
        <button type="submit" class="btn btn-success" :disabled="!isAuthenticated">Create Movie</button>
      </form>

      <div v-if="createResult" class="data-display">
        <pre>{{ JSON.stringify(createResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- PUT /api/movies/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-put">PUT</span>
        <span class="path">/api/movies/:id</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Auth</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Movie ID</label>
          <input v-model="updateMovieId" type="text" />
        </div>
        <div class="form-group">
          <label>New Title</label>
          <input v-model="updateMovieData.title" type="text" />
        </div>
      </div>
      <button @click="updateMovie" class="btn btn-primary" :disabled="!isAuthenticated">Update Movie</button>
      <div v-if="updateResult" class="data-display">
        <pre>{{ JSON.stringify(updateResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- PATCH /api/movies/:id/status -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-patch">PATCH</span>
        <span class="path">/api/movies/:id/status</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Admin</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Movie ID</label>
          <input v-model="statusMovieId" type="text" />
        </div>
        <div class="form-group">
          <label>Published</label>
          <select v-model="statusData.published">
            <option :value="null">No change</option>
            <option :value="true">True</option>
            <option :value="false">False</option>
          </select>
        </div>
        <div class="form-group">
          <label>Featured</label>
          <select v-model="statusData.featured">
            <option :value="null">No change</option>
            <option :value="true">True</option>
            <option :value="false">False</option>
          </select>
        </div>
      </div>
      <button @click="updateMovieStatus" class="btn btn-primary" :disabled="!isAdmin">Update Status</button>
      <div v-if="statusResult" class="data-display">
        <pre>{{ JSON.stringify(statusResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- DELETE /api/movies/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-delete">DELETE</span>
        <span class="path">/api/movies/:id</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Admin</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Movie ID</label>
          <input v-model="deleteMovieId" type="text" />
        </div>
      </div>
      <button @click="deleteMovie" class="btn btn-danger" :disabled="!isAdmin">Delete Movie</button>
      <div v-if="deleteResult" class="data-display">
        <pre>{{ JSON.stringify(deleteResult, null, 2) }}</pre>
      </div>
    </div>

    <div v-if="error" class="alert alert-error">
      {{ error }}
    </div>
    <div v-if="success" class="alert alert-success">
      {{ success }}
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import api from '../services/api'

export default {
  name: 'Movies',
  setup() {
    const filters = ref({ page: 1, limit: 10, title: '', type: '', year: '', language: '' })
    const movieId = ref('')
    const similarMovieId = ref('')
    const reviewsMovieId = ref('')
    const reviewsPage = ref(1)
    const reviewsLimit = ref(10)
    const newMovie = ref({
      title: '',
      type: '',
      synopsis: '',
      year: '',
      duration: '',
      seasons: '',
      episodes: '',
      language: '',
      poster: '',
      trailer: ''
    })
    const updateMovieId = ref('')
    const updateMovieData = ref({ title: '' })
    const statusMovieId = ref('')
    const statusData = ref({ published: null, featured: null })
    const deleteMovieId = ref('')

    const moviesResult = ref(null)
    const featuredResult = ref(null)
    const movieResult = ref(null)
    const similarResult = ref(null)
    const reviewsResult = ref(null)
    const createResult = ref(null)
    const updateResult = ref(null)
    const statusResult = ref(null)
    const deleteResult = ref(null)
    const error = ref('')
    const success = ref('')
    const isAuthenticated = ref(false)
    const isAdmin = ref(false)

    const checkAuth = () => {
      const user = JSON.parse(localStorage.getItem('user') || 'null')
      isAuthenticated.value = !!localStorage.getItem('token')
      isAdmin.value = user?.role === 'admin'
    }

    const getMovies = async () => {
      try {
        error.value = ''
        const params = {}
        Object.keys(filters.value).forEach(key => {
          if (filters.value[key]) {
            params[key] = filters.value[key]
          }
        })
        const response = await api.get('/movies', { params })
        moviesResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo películas'
        moviesResult.value = null
      }
    }

    const getFeaturedMovies = async () => {
      try {
        error.value = ''
        const response = await api.get('/movies/featured')
        featuredResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo películas destacadas'
        featuredResult.value = null
      }
    }

    const getMovieById = async () => {
      try {
        error.value = ''
        const response = await api.get(`/movies/${movieId.value}`)
        movieResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo película'
        movieResult.value = null
      }
    }

    const getSimilarMovies = async () => {
      try {
        error.value = ''
        const response = await api.get(`/movies/${similarMovieId.value}/similar`)
        similarResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo películas similares'
        similarResult.value = null
      }
    }

    const getMovieReviews = async () => {
      try {
        error.value = ''
        const response = await api.get(`/movies/${reviewsMovieId.value}/reviews`, {
          params: { page: reviewsPage.value, limit: reviewsLimit.value }
        })
        reviewsResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo reseñas'
        reviewsResult.value = null
      }
    }

    const createMovie = async () => {
      try {
        error.value = ''
        const movieData = { ...newMovie.value }
        // Limpiar campos vacíos
        Object.keys(movieData).forEach(key => {
          if (movieData[key] === '') {
            delete movieData[key]
          }
        })
        const response = await api.post('/movies', movieData)
        createResult.value = response.data
        success.value = 'Película creada exitosamente'
      } catch (err) {
        error.value = err.response?.data?.message || 'Error creando película'
        createResult.value = null
      }
    }

    const updateMovie = async () => {
      try {
        error.value = ''
        const response = await api.put(`/movies/${updateMovieId.value}`, updateMovieData.value)
        updateResult.value = response.data
        success.value = 'Película actualizada exitosamente'
      } catch (err) {
        error.value = err.response?.data?.message || 'Error actualizando película'
        updateResult.value = null
      }
    }

    const updateMovieStatus = async () => {
      try {
        error.value = ''
        const data = {}
        if (statusData.value.published !== null) data.published = statusData.value.published
        if (statusData.value.featured !== null) data.featured = statusData.value.featured
        const response = await api.patch(`/movies/${statusMovieId.value}/status`, data)
        statusResult.value = response.data
        success.value = 'Estado actualizado exitosamente'
      } catch (err) {
        error.value = err.response?.data?.message || 'Error actualizando estado'
        statusResult.value = null
      }
    }

    const deleteMovie = async () => {
      try {
        error.value = ''
        const response = await api.delete(`/movies/${deleteMovieId.value}`)
        deleteResult.value = response.data
        success.value = 'Película eliminada exitosamente'
      } catch (err) {
        error.value = err.response?.data?.message || 'Error eliminando película'
        deleteResult.value = null
      }
    }

    onMounted(() => {
      checkAuth()
    })

    return {
      filters,
      movieId,
      similarMovieId,
      reviewsMovieId,
      reviewsPage,
      reviewsLimit,
      newMovie,
      updateMovieId,
      updateMovieData,
      statusMovieId,
      statusData,
      deleteMovieId,
      moviesResult,
      featuredResult,
      movieResult,
      similarResult,
      reviewsResult,
      createResult,
      updateResult,
      statusResult,
      deleteResult,
      error,
      success,
      isAuthenticated,
      isAdmin,
      getMovies,
      getFeaturedMovies,
      getMovieById,
      getSimilarMovies,
      getMovieReviews,
      createMovie,
      updateMovie,
      updateMovieStatus,
      deleteMovie
    }
  }
}
</script>


