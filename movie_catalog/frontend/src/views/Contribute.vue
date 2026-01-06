<template>
  <div class="contribute">
    <div class="container">
      <section class="section">
        <h2>Contribute a Movie or Series</h2>
        <p class="info-text">
          Share your favorite movies and series with our community. Your contribution will be reviewed before being published.
        </p>

        <form @submit.prevent="handleSubmit">
          <div class="form-row">
            <div class="form-group">
              <label>Title *</label>
              <input v-model="form.title" type="text" required />
            </div>
            <div class="form-group">
              <label>Type *</label>
              <select v-model="form.type" required>
                <option value="">Select type</option>
                <option value="movie">Movie</option>
                <option value="series">Series</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label>Synopsis *</label>
            <textarea v-model="form.synopsis" rows="5" required></textarea>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>Release Year *</label>
              <input v-model.number="form.year" type="number" required min="1900" :max="new Date().getFullYear() + 1" />
            </div>
            <div class="form-group" v-if="form.type === 'movie'">
              <label>Duration (minutes)</label>
              <input v-model.number="form.duration" type="number" min="1" />
            </div>
            <div class="form-group" v-if="form.type === 'series'">
              <label>Seasons</label>
              <input v-model.number="form.seasons" type="number" min="1" />
            </div>
            <div class="form-group" v-if="form.type === 'series'">
              <label>Episodes</label>
              <input v-model.number="form.episodes" type="number" min="1" />
            </div>
          </div>

          <div class="form-group">
            <label>Original Language *</label>
            <input v-model="form.language" type="text" required placeholder="e.g., English, Spanish" />
          </div>

          <div class="form-group">
            <label>Poster Image URL</label>
            <input v-model="form.poster" type="url" placeholder="https://example.com/poster.jpg" />
          </div>

          <div class="form-group">
            <label>Trailer URL</label>
            <input v-model="form.trailer" type="url" placeholder="https://youtube.com/watch?v=..." />
          </div>

          <div class="form-group">
            <label>Tags (comma separated)</label>
            <input v-model="form.tags" type="text" placeholder="action, adventure, sci-fi" />
          </div>

          <div v-if="error" class="alert alert-error">{{ error }}</div>
          <div v-if="success" class="alert alert-success">{{ success }}</div>

          <button type="submit" class="btn btn-primary" :disabled="loading">
            {{ loading ? 'Submitting...' : 'Submit Contribution' }}
          </button>
        </form>
      </section>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

export default {
  name: 'Contribute',
  setup() {
    const router = useRouter()
    const form = ref({
      title: '',
      type: '',
      synopsis: '',
      year: '',
      duration: '',
      seasons: '',
      episodes: '',
      language: '',
      poster: '',
      trailer: '',
      tags: ''
    })
    const loading = ref(false)
    const error = ref('')
    const success = ref('')

    const handleSubmit = async () => {
      try {
        loading.value = true
        error.value = ''
        success.value = ''

        const movieData = {
          title: form.value.title,
          type: form.value.type,
          synopsis: form.value.synopsis,
          year: form.value.year,
          language: form.value.language
        }

        if (form.value.duration) movieData.duration = form.value.duration
        if (form.value.seasons) movieData.seasons = form.value.seasons
        if (form.value.episodes) movieData.episodes = form.value.episodes
        if (form.value.poster) movieData.poster = form.value.poster
        if (form.value.trailer) movieData.trailer = form.value.trailer
        if (form.value.tags) {
          movieData.tags = form.value.tags.split(',').map(t => t.trim()).filter(t => t)
        }

        await api.post('/movies', movieData)
        success.value = 'Contribution submitted successfully! It will be reviewed before publication.'
        form.value = {
          title: '',
          type: '',
          synopsis: '',
          year: '',
          duration: '',
          seasons: '',
          episodes: '',
          language: '',
          poster: '',
          trailer: '',
          tags: ''
        }
        setTimeout(() => {
          router.push('/my-contributions')
        }, 2000)
      } catch (err) {
        error.value = err.response?.data?.message || 'Error submitting contribution'
      } finally {
        loading.value = false
      }
    }

    return {
      form,
      loading,
      error,
      success,
      handleSubmit
    }
  }
}
</script>


