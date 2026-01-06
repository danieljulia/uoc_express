<template>
  <div class="artists">
    <!-- GET /api/artists -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/artists</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Name</label>
          <input v-model="filters.name" type="text" />
        </div>
        <div class="form-group">
          <label>Role</label>
          <input v-model="filters.role" type="text" />
        </div>
        <div class="form-group">
          <label>Page</label>
          <input v-model.number="filters.page" type="number" min="1" />
        </div>
        <div class="form-group">
          <label>Limit</label>
          <input v-model.number="filters.limit" type="number" min="1" />
        </div>
      </div>
      <button @click="getArtists" class="btn btn-primary">Get Artists</button>
      <div v-if="artistsResult" class="data-display">
        <pre>{{ JSON.stringify(artistsResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- GET /api/artists/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/artists/:id</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Artist ID</label>
          <input v-model="artistId" type="text" />
        </div>
      </div>
      <button @click="getArtistById" class="btn btn-primary">Get Artist by ID</button>
      <div v-if="artistResult" class="data-display">
        <pre>{{ JSON.stringify(artistResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- POST /api/artists -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-post">POST</span>
        <span class="path">/api/artists</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Admin</span>
      </div>
      <form @submit.prevent="createArtist">
        <div class="form-row">
          <div class="form-group">
            <label>Name *</label>
            <input v-model="newArtist.name" type="text" required />
          </div>
          <div class="form-group">
            <label>Birth Date (YYYY-MM-DD)</label>
            <input v-model="newArtist.birth_date" type="date" />
          </div>
          <div class="form-group">
            <label>Biography</label>
            <textarea v-model="newArtist.biography"></textarea>
          </div>
          <div class="form-group">
            <label>Image URL</label>
            <input v-model="newArtist.image" type="text" />
          </div>
          <div class="form-group">
            <label>Roles (comma separated: actor, director, writer, etc.)</label>
            <input v-model="newArtist.roles" type="text" placeholder="actor, director" />
          </div>
        </div>
        <button type="submit" class="btn btn-success" :disabled="!isAdmin">Create Artist</button>
      </form>
      <div v-if="createResult" class="data-display">
        <pre>{{ JSON.stringify(createResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- PUT /api/artists/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-put">PUT</span>
        <span class="path">/api/artists/:id</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Admin</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Artist ID</label>
          <input v-model="updateArtistId" type="text" />
        </div>
        <div class="form-group">
          <label>Name</label>
          <input v-model="updateArtistData.name" type="text" />
        </div>
      </div>
      <button @click="updateArtist" class="btn btn-primary" :disabled="!isAdmin">Update Artist</button>
      <div v-if="updateResult" class="data-display">
        <pre>{{ JSON.stringify(updateResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- DELETE /api/artists/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-delete">DELETE</span>
        <span class="path">/api/artists/:id</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Admin</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Artist ID</label>
          <input v-model="deleteArtistId" type="text" />
        </div>
      </div>
      <button @click="deleteArtist" class="btn btn-danger" :disabled="!isAdmin">Delete Artist</button>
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
  name: 'Artists',
  setup() {
    const filters = ref({ name: '', role: '', page: 1, limit: 10 })
    const artistId = ref('')
    const newArtist = ref({ name: '', birth_date: '', biography: '', image: '', roles: '' })
    const updateArtistId = ref('')
    const updateArtistData = ref({ name: '' })
    const deleteArtistId = ref('')

    const artistsResult = ref(null)
    const artistResult = ref(null)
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

    const getArtists = async () => {
      try {
        error.value = ''
        const params = {}
        Object.keys(filters.value).forEach(key => {
          if (filters.value[key]) {
            params[key] = filters.value[key]
          }
        })
        const response = await api.get('/artists', { params })
        artistsResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo artistas'
        artistsResult.value = null
      }
    }

    const getArtistById = async () => {
      try {
        error.value = ''
        const response = await api.get(`/artists/${artistId.value}`)
        artistResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo artista'
        artistResult.value = null
      }
    }

    const createArtist = async () => {
      try {
        error.value = ''
        const artistData = { ...newArtist.value }
        if (artistData.roles) {
          artistData.roles = artistData.roles.split(',').map(r => r.trim()).filter(r => r)
        }
        // Limpiar campos vacíos
        Object.keys(artistData).forEach(key => {
          if (artistData[key] === '') {
            delete artistData[key]
          }
        })
        const response = await api.post('/artists', artistData)
        createResult.value = response.data
        success.value = 'Artista creado exitosamente'
        newArtist.value = { name: '', birth_date: '', biography: '', image: '', roles: '' }
      } catch (err) {
        error.value = err.response?.data?.message || 'Error creando artista'
        createResult.value = null
      }
    }

    const updateArtist = async () => {
      try {
        error.value = ''
        const data = {}
        if (updateArtistData.value.name) data.name = updateArtistData.value.name
        const response = await api.put(`/artists/${updateArtistId.value}`, data)
        updateResult.value = response.data
        success.value = 'Artista actualizado exitosamente'
      } catch (err) {
        error.value = err.response?.data?.message || 'Error actualizando artista'
        updateResult.value = null
      }
    }

    const deleteArtist = async () => {
      try {
        error.value = ''
        const response = await api.delete(`/artists/${deleteArtistId.value}`)
        deleteResult.value = response.data
        success.value = 'Artista eliminado exitosamente'
      } catch (err) {
        error.value = err.response?.data?.message || 'Error eliminando artista'
        deleteResult.value = null
      }
    }

    onMounted(() => {
      checkAuth()
    })

    return {
      filters,
      artistId,
      newArtist,
      updateArtistId,
      updateArtistData,
      deleteArtistId,
      artistsResult,
      artistResult,
      createResult,
      updateResult,
      deleteResult,
      error,
      success,
      isAdmin,
      getArtists,
      getArtistById,
      createArtist,
      updateArtist,
      deleteArtist
    }
  }
}
</script>


