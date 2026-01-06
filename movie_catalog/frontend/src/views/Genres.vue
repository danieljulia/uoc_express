<template>
  <div class="genres">
    <!-- GET /api/genres -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/genres</span>
      </div>
      <button @click="getGenres" class="btn btn-primary">Get All Genres</button>
      <div v-if="genresResult" class="data-display">
        <pre>{{ JSON.stringify(genresResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- GET /api/genres/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/genres/:id</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Genre ID</label>
          <input v-model="genreId" type="text" />
        </div>
      </div>
      <button @click="getGenreById" class="btn btn-primary">Get Genre by ID</button>
      <div v-if="genreResult" class="data-display">
        <pre>{{ JSON.stringify(genreResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- POST /api/genres -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-post">POST</span>
        <span class="path">/api/genres</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Admin</span>
      </div>
      <form @submit.prevent="createGenre">
        <div class="form-row">
          <div class="form-group">
            <label>Name *</label>
            <input v-model="newGenre.name" type="text" required />
          </div>
        </div>
        <button type="submit" class="btn btn-success" :disabled="!isAdmin">Create Genre</button>
      </form>
      <div v-if="createResult" class="data-display">
        <pre>{{ JSON.stringify(createResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- PUT /api/genres/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-put">PUT</span>
        <span class="path">/api/genres/:id</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Admin</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Genre ID</label>
          <input v-model="updateGenreId" type="text" />
        </div>
        <div class="form-group">
          <label>New Name</label>
          <input v-model="updateGenreData.name" type="text" />
        </div>
      </div>
      <button @click="updateGenre" class="btn btn-primary" :disabled="!isAdmin">Update Genre</button>
      <div v-if="updateResult" class="data-display">
        <pre>{{ JSON.stringify(updateResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- DELETE /api/genres/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-delete">DELETE</span>
        <span class="path">/api/genres/:id</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Admin</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Genre ID</label>
          <input v-model="deleteGenreId" type="text" />
        </div>
      </div>
      <button @click="deleteGenre" class="btn btn-danger" :disabled="!isAdmin">Delete Genre</button>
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
  name: 'Genres',
  setup() {
    const genreId = ref('')
    const newGenre = ref({ name: '' })
    const updateGenreId = ref('')
    const updateGenreData = ref({ name: '' })
    const deleteGenreId = ref('')

    const genresResult = ref(null)
    const genreResult = ref(null)
    const createResult = ref(null)
    const updateResult = ref(null)
    const deleteResult = ref(null)
    const error = ref('')
    const success = ref('')
    const isAdmin = ref(false)

    const checkAuth = () => {
      const user = JSON.parse(localStorage.getItem('user') || 'null')
      isAdmin.value = user?.role === 'admin'
    }

    const getGenres = async () => {
      try {
        error.value = ''
        const response = await api.get('/genres')
        genresResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo géneros'
        genresResult.value = null
      }
    }

    const getGenreById = async () => {
      try {
        error.value = ''
        const response = await api.get(`/genres/${genreId.value}`)
        genreResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo género'
        genreResult.value = null
      }
    }

    const createGenre = async () => {
      try {
        error.value = ''
        const response = await api.post('/genres', newGenre.value)
        createResult.value = response.data
        success.value = 'Género creado exitosamente'
        newGenre.value = { name: '' }
      } catch (err) {
        error.value = err.response?.data?.message || 'Error creando género'
        createResult.value = null
      }
    }

    const updateGenre = async () => {
      try {
        error.value = ''
        const response = await api.put(`/genres/${updateGenreId.value}`, updateGenreData.value)
        updateResult.value = response.data
        success.value = 'Género actualizado exitosamente'
      } catch (err) {
        error.value = err.response?.data?.message || 'Error actualizando género'
        updateResult.value = null
      }
    }

    const deleteGenre = async () => {
      try {
        error.value = ''
        const response = await api.delete(`/genres/${deleteGenreId.value}`)
        deleteResult.value = response.data
        success.value = 'Género eliminado exitosamente'
      } catch (err) {
        error.value = err.response?.data?.message || 'Error eliminando género'
        deleteResult.value = null
      }
    }

    onMounted(() => {
      checkAuth()
    })

    return {
      genreId,
      newGenre,
      updateGenreId,
      updateGenreData,
      deleteGenreId,
      genresResult,
      genreResult,
      createResult,
      updateResult,
      deleteResult,
      error,
      success,
      isAdmin,
      getGenres,
      getGenreById,
      createGenre,
      updateGenre,
      deleteGenre
    }
  }
}
</script>


