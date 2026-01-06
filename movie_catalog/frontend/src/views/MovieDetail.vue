<template>
  <div class="movie-detail">
    <div class="container">
      <div v-if="loading" class="loading">Loading movie details...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <div v-else-if="movie" class="movie-content">
        <button @click="$router.back()" class="btn btn-secondary back-btn">← Back</button>

        <div class="movie-header">
          <div class="movie-poster-large">
            <img
              :src="movie.posterImage || '/placeholder.jpg'"
              :alt="movie.title"
              @error="handleImageError"
            />
          </div>
          <div class="movie-details">
            <h1>{{ movie.title }}</h1>
            <div class="movie-meta-info">
              <span class="type-badge">{{ movie.type === 'movie' ? 'Movie' : 'Series' }}</span>
              <span>{{ movie.releaseYear }}</span>
              <span v-if="movie.duration">{{ movie.duration }} min</span>
              <span v-if="movie.seasons">{{ movie.seasons }} seasons</span>
              <span v-if="movie.episodes">{{ movie.episodes }} episodes</span>
              <span v-if="movie.averageRating > 0" class="rating">
                Rating: {{ movie.averageRating.toFixed(1) }} / 5
              </span>
            </div>
            <p class="synopsis">{{ movie.synopsis }}</p>
            <div v-if="movie.genres && movie.genres.length > 0" class="genres">
              <strong>Genres:</strong>
              <span
                v-for="genre in movie.genres"
                :key="genre._id || genre"
                class="genre-tag"
              >
                {{ genre.name || genre }}
              </span>
            </div>
            <div v-if="movie.originalLanguage" class="info-item">
              <strong>Original Language:</strong> {{ movie.originalLanguage }}
            </div>
            <div v-if="movie.trailerUrl" class="trailer">
              <a :href="movie.trailerUrl" target="_blank" class="btn btn-primary">Watch Trailer</a>
            </div>
          </div>
        </div>

        <div v-if="movie.directors && movie.directors.length > 0" class="section">
          <h3>Directors</h3>
          <div class="people-list">
            <div v-for="director in movie.directors" :key="director._id || director" class="person">
              {{ director.name || director }}
            </div>
          </div>
        </div>

        <div v-if="movie.cast && movie.cast.length > 0" class="section">
          <h3>Cast</h3>
          <div class="people-list">
            <div v-for="actor in movie.cast" :key="actor._id || actor" class="person">
              {{ actor.name || actor }}
            </div>
          </div>
        </div>

        <div v-if="similarMovies.length > 0" class="section">
          <h3>Similar Movies</h3>
          <div class="movies-grid">
            <div
              v-for="similar in similarMovies"
              :key="similar._id"
              class="movie-card"
              @click="goToMovie(similar._id)"
            >
              <div class="movie-poster">
                <img
                  :src="similar.posterImage || '/placeholder.jpg'"
                  :alt="similar.title"
                  @error="handleImageError"
                />
              </div>
              <div class="movie-info">
                <h4>{{ similar.title }}</h4>
                <p>{{ similar.releaseYear }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="section">
          <h3>Reviews</h3>
          <div v-if="isAuthenticated" class="review-form">
            <h4>Write a Review</h4>
            <form @submit.prevent="submitReview">
              <div class="form-group">
                <label>Rating (1-5)</label>
                <select v-model.number="newReview.rating" required>
                  <option value="">Select rating</option>
                  <option :value="1">1 - Poor</option>
                  <option :value="2">2 - Fair</option>
                  <option :value="3">3 - Good</option>
                  <option :value="4">4 - Very Good</option>
                  <option :value="5">5 - Excellent</option>
                </select>
              </div>
              <div class="form-group">
                <label>Comment</label>
                <textarea
                  v-model="newReview.comment"
                  rows="4"
                  required
                  placeholder="Write your review..."
                ></textarea>
              </div>
              <button type="submit" class="btn btn-primary">Submit Review</button>
            </form>
          </div>
          <div v-else class="login-prompt">
            <p>Please <router-link to="/login">login</router-link> to write a review</p>
          </div>

          <div v-if="reviewsLoading" class="loading">Loading reviews...</div>
          <div v-else-if="reviews.length === 0" class="empty">No reviews yet</div>
          <div v-else class="reviews-list">
            <div v-for="review in reviews" :key="review._id" class="review-item">
              <div class="review-header">
                <strong>{{ review.user?.username || 'Anonymous' }}</strong>
                <span class="review-rating">Rating: {{ review.rating }}/5</span>
                <span class="review-date">{{ formatDate(review.createdAt) }}</span>
              </div>
              <p class="review-comment">{{ review.comment }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '../services/api'

export default {
  name: 'MovieDetail',
  setup() {
    const route = useRoute()
    const router = useRouter()
    const movie = ref(null)
    const similarMovies = ref([])
    const reviews = ref([])
    const loading = ref(true)
    const reviewsLoading = ref(false)
    const error = ref('')
    const isAuthenticated = ref(false)
    const newReview = ref({
      rating: '',
      comment: ''
    })

    const fetchMovie = async () => {
      try {
        loading.value = true
        error.value = ''
        const response = await api.get(`/movies/${route.params.id}`)
        movie.value = response.data
      } catch (err) {
        error.value = 'Movie not found'
        console.error(err)
      } finally {
        loading.value = false
      }
    }

    const fetchSimilarMovies = async () => {
      try {
        const response = await api.get(`/movies/${route.params.id}/similar`)
        similarMovies.value = response.data
      } catch (err) {
        console.error('Error loading similar movies:', err)
      }
    }

    const fetchReviews = async () => {
      try {
        reviewsLoading.value = true
        const response = await api.get(`/movies/${route.params.id}/reviews`)
        reviews.value = response.data.reviews || response.data
      } catch (err) {
        console.error('Error loading reviews:', err)
      } finally {
        reviewsLoading.value = false
      }
    }

    const submitReview = async () => {
      try {
        await api.post('/reviews', {
          movie: route.params.id,
          rating: newReview.value.rating,
          comment: newReview.value.comment
        })
        newReview.value = { rating: '', comment: '' }
        fetchReviews()
        fetchMovie() // Refresh to update average rating
      } catch (err) {
        alert(err.response?.data?.message || 'Error submitting review')
      }
    }

    const goToMovie = (id) => {
      router.push(`/movie/${id}`)
    }

    const formatDate = (dateString) => {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleDateString()
    }

    const handleImageError = (e) => {
      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="300"%3E%3Crect fill="%23ddd" width="200" height="300"/%3E%3Ctext fill="%23999" font-family="sans-serif" font-size="14" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3ENo Image%3C/text%3E%3C/svg%3E'
    }

    onMounted(() => {
      isAuthenticated.value = !!localStorage.getItem('token')
      fetchMovie()
      fetchSimilarMovies()
      fetchReviews()
    })

    return {
      movie,
      similarMovies,
      reviews,
      loading,
      reviewsLoading,
      error,
      isAuthenticated,
      newReview,
      submitReview,
      goToMovie,
      formatDate,
      handleImageError
    }
  }
}
</script>


