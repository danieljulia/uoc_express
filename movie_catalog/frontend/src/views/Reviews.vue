<template>
  <div class="reviews">
    <!-- GET /api/reviews -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/reviews</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Movie ID (optional)</label>
          <input v-model="filters.movieId" type="text" />
        </div>
      </div>
      <button @click="getReviews" class="btn btn-primary">Get Reviews</button>
      <div v-if="reviewsResult" class="data-display">
        <pre>{{ JSON.stringify(reviewsResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- GET /api/reviews/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/reviews/:id</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Review ID</label>
          <input v-model="reviewId" type="text" />
        </div>
      </div>
      <button @click="getReviewById" class="btn btn-primary">Get Review by ID</button>
      <div v-if="reviewResult" class="data-display">
        <pre>{{ JSON.stringify(reviewResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- POST /api/reviews -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-post">POST</span>
        <span class="path">/api/reviews</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Auth</span>
      </div>
      <form @submit.prevent="createReview">
        <div class="form-row">
          <div class="form-group">
            <label>Movie ID *</label>
            <input v-model="newReview.movie" type="text" required />
          </div>
          <div class="form-group">
            <label>Rating (1-5) *</label>
            <select v-model.number="newReview.rating" required>
              <option value="">Select...</option>
              <option :value="1">1</option>
              <option :value="2">2</option>
              <option :value="3">3</option>
              <option :value="4">4</option>
              <option :value="5">5</option>
            </select>
          </div>
          <div class="form-group" style="grid-column: 1 / -1;">
            <label>Comment *</label>
            <textarea v-model="newReview.comment" required></textarea>
          </div>
        </div>
        <button type="submit" class="btn btn-success" :disabled="!isAuthenticated">Create Review</button>
      </form>
      <div v-if="createResult" class="data-display">
        <pre>{{ JSON.stringify(createResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- PUT /api/reviews/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-put">PUT</span>
        <span class="path">/api/reviews/:id</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Auth</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Review ID</label>
          <input v-model="updateReviewId" type="text" />
        </div>
        <div class="form-group">
          <label>Rating</label>
          <select v-model.number="updateReviewData.rating">
            <option value="">No change</option>
            <option :value="1">1</option>
            <option :value="2">2</option>
            <option :value="3">3</option>
            <option :value="4">4</option>
            <option :value="5">5</option>
          </select>
        </div>
        <div class="form-group" style="grid-column: 1 / -1;">
          <label>Comment</label>
          <textarea v-model="updateReviewData.comment"></textarea>
        </div>
      </div>
      <button @click="updateReview" class="btn btn-primary" :disabled="!isAuthenticated">Update Review</button>
      <div v-if="updateResult" class="data-display">
        <pre>{{ JSON.stringify(updateResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- DELETE /api/reviews/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-delete">DELETE</span>
        <span class="path">/api/reviews/:id</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Auth</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Review ID</label>
          <input v-model="deleteReviewId" type="text" />
        </div>
      </div>
      <button @click="deleteReview" class="btn btn-danger" :disabled="!isAuthenticated">Delete Review</button>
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
  name: 'Reviews',
  setup() {
    const filters = ref({ movieId: '' })
    const reviewId = ref('')
    const newReview = ref({ movie: '', rating: '', comment: '' })
    const updateReviewId = ref('')
    const updateReviewData = ref({ rating: '', comment: '' })
    const deleteReviewId = ref('')

    const reviewsResult = ref(null)
    const reviewResult = ref(null)
    const createResult = ref(null)
    const updateResult = ref(null)
    const deleteResult = ref(null)
    const error = ref('')
    const success = ref('')
    const isAuthenticated = ref(false)

    const checkAuth = () => {
      isAuthenticated.value = !!localStorage.getItem('token')
    }

    const getReviews = async () => {
      try {
        error.value = ''
        const params = filters.value.movieId ? { movieId: filters.value.movieId } : {}
        const response = await api.get('/reviews', { params })
        reviewsResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo reseñas'
        reviewsResult.value = null
      }
    }

    const getReviewById = async () => {
      try {
        error.value = ''
        const response = await api.get(`/reviews/${reviewId.value}`)
        reviewResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo reseña'
        reviewResult.value = null
      }
    }

    const createReview = async () => {
      try {
        error.value = ''
        const response = await api.post('/reviews', newReview.value)
        createResult.value = response.data
        success.value = 'Reseña creada exitosamente'
        newReview.value = { movie: '', rating: '', comment: '' }
      } catch (err) {
        error.value = err.response?.data?.message || 'Error creando reseña'
        createResult.value = null
      }
    }

    const updateReview = async () => {
      try {
        error.value = ''
        const data = {}
        if (updateReviewData.value.rating) data.rating = updateReviewData.value.rating
        if (updateReviewData.value.comment) data.comment = updateReviewData.value.comment
        const response = await api.put(`/reviews/${updateReviewId.value}`, data)
        updateResult.value = response.data
        success.value = 'Reseña actualizada exitosamente'
      } catch (err) {
        error.value = err.response?.data?.message || 'Error actualizando reseña'
        updateResult.value = null
      }
    }

    const deleteReview = async () => {
      try {
        error.value = ''
        const response = await api.delete(`/reviews/${deleteReviewId.value}`)
        deleteResult.value = response.data
        success.value = 'Reseña eliminada exitosamente'
      } catch (err) {
        error.value = err.response?.data?.message || 'Error eliminando reseña'
        deleteResult.value = null
      }
    }

    onMounted(() => {
      checkAuth()
    })

    return {
      filters,
      reviewId,
      newReview,
      updateReviewId,
      updateReviewData,
      deleteReviewId,
      reviewsResult,
      reviewResult,
      createResult,
      updateResult,
      deleteResult,
      error,
      success,
      isAuthenticated,
      getReviews,
      getReviewById,
      createReview,
      updateReview,
      deleteReview
    }
  }
}
</script>


