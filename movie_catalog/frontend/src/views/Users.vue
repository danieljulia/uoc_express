<template>
  <div class="users">
    <!-- GET /api/users/me -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/users/me</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Auth</span>
      </div>
      <button @click="getMe" class="btn btn-primary" :disabled="!isAuthenticated">Get Current User</button>
      <div v-if="meResult" class="data-display">
        <pre>{{ JSON.stringify(meResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- GET /api/users/me/movies -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/users/me/movies</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Auth</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Page</label>
          <input v-model.number="myMoviesPage" type="number" min="1" />
        </div>
        <div class="form-group">
          <label>Limit</label>
          <input v-model.number="myMoviesLimit" type="number" min="1" />
        </div>
        <div class="form-group">
          <label>Published</label>
          <select v-model="myMoviesPublished">
            <option value="">All</option>
            <option value="true">True</option>
            <option value="false">False</option>
          </select>
        </div>
      </div>
      <button @click="getMyMovies" class="btn btn-primary" :disabled="!isAuthenticated">Get My Movies</button>
      <div v-if="myMoviesResult" class="data-display">
        <pre>{{ JSON.stringify(myMoviesResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- GET /api/users/contributors -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/users/contributors</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Page</label>
          <input v-model.number="contributorsPage" type="number" min="1" />
        </div>
        <div class="form-group">
          <label>Limit</label>
          <input v-model.number="contributorsLimit" type="number" min="1" />
        </div>
      </div>
      <button @click="getContributors" class="btn btn-primary">Get Contributors</button>
      <div v-if="contributorsResult" class="data-display">
        <pre>{{ JSON.stringify(contributorsResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- GET /api/users -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/users</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Admin</span>
      </div>
      <button @click="getUsers" class="btn btn-primary" :disabled="!isAdmin">Get All Users</button>
      <div v-if="usersResult" class="data-display">
        <pre>{{ JSON.stringify(usersResult, null, 2) }}</pre>
      </div>
    </div>

    <!-- GET /api/users/:id -->
    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/users/:id</span>
        <span class="badge badge-warning" style="margin-left: 10px;">Requires Admin</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>User ID</label>
          <input v-model="userId" type="text" />
        </div>
      </div>
      <button @click="getUserById" class="btn btn-primary" :disabled="!isAdmin">Get User by ID</button>
      <div v-if="userResult" class="data-display">
        <pre>{{ JSON.stringify(userResult, null, 2) }}</pre>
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
  name: 'Users',
  setup() {
    const myMoviesPage = ref(1)
    const myMoviesLimit = ref(10)
    const myMoviesPublished = ref('')
    const contributorsPage = ref(1)
    const contributorsLimit = ref(10)
    const userId = ref('')

    const meResult = ref(null)
    const myMoviesResult = ref(null)
    const contributorsResult = ref(null)
    const usersResult = ref(null)
    const userResult = ref(null)
    const error = ref('')
    const success = ref('')
    const isAuthenticated = ref(false)
    const isAdmin = ref(false)

    const checkAuth = () => {
      const user = JSON.parse(localStorage.getItem('user') || 'null')
      isAuthenticated.value = !!localStorage.getItem('token')
      isAdmin.value = user?.role === 'admin'
    }

    const getMe = async () => {
      try {
        error.value = ''
        const response = await api.get('/users/me')
        meResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo usuario'
        meResult.value = null
      }
    }

    const getMyMovies = async () => {
      try {
        error.value = ''
        const params = {
          page: myMoviesPage.value,
          limit: myMoviesLimit.value
        }
        if (myMoviesPublished.value) {
          params.published = myMoviesPublished.value
        }
        const response = await api.get('/users/me/movies', { params })
        myMoviesResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo mis películas'
        myMoviesResult.value = null
      }
    }

    const getContributors = async () => {
      try {
        error.value = ''
        const response = await api.get('/users/contributors', {
          params: {
            page: contributorsPage.value,
            limit: contributorsLimit.value
          }
        })
        contributorsResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo contribuidores'
        contributorsResult.value = null
      }
    }

    const getUsers = async () => {
      try {
        error.value = ''
        const response = await api.get('/users')
        usersResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo usuarios'
        usersResult.value = null
      }
    }

    const getUserById = async () => {
      try {
        error.value = ''
        const response = await api.get(`/users/${userId.value}`)
        userResult.value = response.data
      } catch (err) {
        error.value = err.response?.data?.message || 'Error obteniendo usuario'
        userResult.value = null
      }
    }

    onMounted(() => {
      checkAuth()
    })

    return {
      myMoviesPage,
      myMoviesLimit,
      myMoviesPublished,
      contributorsPage,
      contributorsLimit,
      userId,
      meResult,
      myMoviesResult,
      contributorsResult,
      usersResult,
      userResult,
      error,
      success,
      isAuthenticated,
      isAdmin,
      getMe,
      getMyMovies,
      getContributors,
      getUsers,
      getUserById
    }
  }
}
</script>


