<template>
  <div class="catalog">
    <div class="container">
      <section class="section">
        <h2>Movie Catalog</h2>

        <div class="filters">
          <div class="filter-group">
            <label>Search by title</label>
            <input
              v-model="filters.title"
              type="text"
              placeholder="Enter movie title..."
              @input="debouncedSearch"
            />
          </div>
          <div class="filter-group">
            <label>Type</label>
            <select v-model="filters.type" @change="searchMovies">
              <option value="">All</option>
              <option value="movie">Movie</option>
              <option value="series">Series</option>
            </select>
          </div>
          <div class="filter-group">
            <label>Year</label>
            <input
              v-model.number="filters.year"
              type="number"
              placeholder="Year"
              @input="searchMovies"
            />
          </div>
          <div class="filter-group">
            <label>Language</label>
            <input
              v-model="filters.language"
              type="text"
              placeholder="Language"
              @input="debouncedSearch"
            />
          </div>
          <button @click="clearFilters" class="btn btn-secondary">Clear Filters</button>
        </div>

        <div v-if="loading" class="loading">Loading movies...</div>
        <div v-else-if="error" class="error">{{ error }}</div>
        <div v-else-if="movies.length === 0" class="empty">No movies found</div>
        <div v-else>
          <div class="movies-grid">
            <div
              v-for="movie in movies"
              :key="movie._id"
              class="movie-card"
              @click="goToMovie(movie._id)"
            >
              <div class="movie-poster">
                <img
                  :src="movie.posterImage || '/placeholder.jpg'"
                  :alt="movie.title"
                  @error="handleImageError"
                />
              </div>
              <div class="movie-info">
                <h3>{{ movie.title }}</h3>
                <p class="movie-meta">
                  <span>{{ movie.type === 'movie' ? 'Movie' : 'Series' }}</span>
                  <span>{{ movie.releaseYear }}</span>
                  <span v-if="movie.averageRating > 0">Rating: {{ movie.averageRating.toFixed(1) }}</span>
                </p>
                <p class="movie-synopsis">{{ truncate(movie.synopsis, 100) }}</p>
                <div v-if="movie.genres && movie.genres.length > 0" class="genres">
                  <span
                    v-for="genre in movie.genres"
                    :key="genre._id || genre"
                    class="genre-tag"
                  >
                    {{ genre.name || genre }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="pagination">
            <button
              @click="changePage(currentPage - 1)"
              :disabled="currentPage === 1"
              class="btn btn-secondary"
            >
              Previous
            </button>
            <span class="page-info">
              Page {{ currentPage }} of {{ totalPages }} ({{ total }} total)
            </span>
            <button
              @click="changePage(currentPage + 1)"
              :disabled="currentPage >= totalPages"
              class="btn btn-secondary"
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

export default {
  name: 'Catalog',
  setup() {
    const router = useRouter()
    const movies = ref([])
    const loading = ref(false)
    const error = ref('')
    const currentPage = ref(1)
    const totalPages = ref(1)
    const total = ref(0)
    const filters = ref({
      title: '',
      type: '',
      year: '',
      language: ''
    })
    let searchTimeout = null

    const searchMovies = async () => {
      try {
        loading.value = true
        error.value = ''
        const params = {
          page: currentPage.value,
          limit: 12
        }
        if (filters.value.title) params.title = filters.value.title
        if (filters.value.type) params.type = filters.value.type
        if (filters.value.year) params.year = filters.value.year
        if (filters.value.language) params.language = filters.value.language

        const response = await api.get('/movies', { params })
        movies.value = response.data.movies || response.data
        if (response.data.totalPages) {
          totalPages.value = response.data.totalPages
          total.value = response.data.total
        }
      } catch (err) {
        error.value = 'Error loading movies'
        console.error(err)
      } finally {
        loading.value = false
      }
    }

    const debouncedSearch = () => {
      clearTimeout(searchTimeout)
      currentPage.value = 1
      searchTimeout = setTimeout(() => {
        searchMovies()
      }, 500)
    }

    const clearFilters = () => {
      filters.value = {
        title: '',
        type: '',
        year: '',
        language: ''
      }
      currentPage.value = 1
      searchMovies()
    }

    const changePage = (page) => {
      currentPage.value = page
      searchMovies()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const goToMovie = (id) => {
      router.push(`/movie/${id}`)
    }

    const truncate = (text, length) => {
      if (!text) return ''
      if (text.length <= length) return text
      return text.substring(0, length) + '...'
    }

    const handleImageError = (e) => {
      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="300"%3E%3Crect fill="%23ddd" width="200" height="300"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="14" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E'
    }

    onMounted(() => {
      searchMovies()
    })

    return {
      movies,
      loading,
      error,
      currentPage,
      totalPages,
      total,
      filters,
      searchMovies,
      debouncedSearch,
      clearFilters,
      changePage,
      goToMovie,
      truncate,
      handleImageError
    }
  }
}
</script>


