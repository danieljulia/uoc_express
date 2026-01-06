<template>
  <div class="my-contributions">
    <div class="container">
      <section class="section">
        <h2>My Contributions</h2>
        <p class="info-text">Movies and series you have contributed to the catalog</p>

        <div v-if="loading" class="loading">Loading your contributions...</div>
        <div v-else-if="error" class="error">{{ error }}</div>
        <div v-else-if="movies.length === 0" class="empty">
          You haven't contributed any movies yet. <router-link to="/contribute">Start contributing</router-link>
        </div>
        <div v-else class="movies-grid">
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
              <div v-if="!movie.published" class="status-badge unpublished">Pending Review</div>
              <div v-else class="status-badge published">Published</div>
            </div>
            <div class="movie-info">
              <h3>{{ movie.title }}</h3>
              <p class="movie-meta">
                <span>{{ movie.type === 'movie' ? 'Movie' : 'Series' }}</span>
                <span>{{ movie.releaseYear }}</span>
              </p>
              <p class="movie-synopsis">{{ truncate(movie.synopsis, 100) }}</p>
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
  name: 'MyContributions',
  setup() {
    const router = useRouter()
    const movies = ref([])
    const loading = ref(true)
    const error = ref('')

    const fetchMyMovies = async () => {
      try {
        loading.value = true
        error.value = ''
        const response = await api.get('/users/me/movies')
        movies.value = response.data.movies || response.data
      } catch (err) {
        error.value = 'Error loading your contributions'
        console.error(err)
      } finally {
        loading.value = false
      }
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
      fetchMyMovies()
    })

    return {
      movies,
      loading,
      error,
      goToMovie,
      truncate,
      handleImageError
    }
  }
}
</script>


