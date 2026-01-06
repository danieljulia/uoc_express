<template>
  <div class="home">
    <div class="hero">
      <div class="container">
        <h2>Welcome to Movies Catalog</h2>
        <p>Discover, explore and contribute to our collection of movies and series</p>
      </div>
    </div>

    <div class="container">
      <section class="section">
        <h2>Featured Movies</h2>
        <div v-if="loading" class="loading">Loading featured movies...</div>
        <div v-else-if="error" class="error">{{ error }}</div>
        <div v-else-if="featuredMovies.length === 0" class="empty">
          No featured movies available
        </div>
        <div v-else class="movies-grid">
          <div
            v-for="movie in featuredMovies"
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
              <p class="movie-synopsis">{{ truncate(movie.synopsis, 120) }}</p>
            </div>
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
  name: 'Home',
  setup() {
    const router = useRouter()
    const featuredMovies = ref([])
    const loading = ref(true)
    const error = ref('')

    const fetchFeaturedMovies = async () => {
      try {
        loading.value = true
        error.value = ''
        const response = await api.get('/movies/featured')
        featuredMovies.value = response.data
      } catch (err) {
        error.value = 'Error loading featured movies'
        console.error(err)
      } finally {
        loading.value = false
      }
    }

    const goToMovie = (id) => {
      router.push(`/movie/${id}`)
    }

    const truncate = (text, length) => {
      if (text.length <= length) return text
      return text.substring(0, length) + '...'
    }

    const handleImageError = (e) => {
      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="300"%3E%3Crect fill="%23ddd" width="200" height="300"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="14" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E'
    }

    onMounted(() => {
      fetchFeaturedMovies()
    })

    return {
      featuredMovies,
      loading,
      error,
      goToMovie,
      truncate,
      handleImageError
    }
  }
}
</script>
