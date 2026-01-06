<template>
  <div class="auth">
    <div class="section">
      <h2>Authentication Endpoints</h2>

      <div class="endpoint-info">
        <span class="method method-post">POST</span>
        <span class="path">/api/auth/register</span>
      </div>

      <form @submit.prevent="handleRegister">
        <div class="form-row">
          <div class="form-group">
            <label>Username</label>
            <input v-model="registerForm.username" type="text" required />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input v-model="registerForm.email" type="email" required />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input v-model="registerForm.password" type="password" required />
          </div>
        </div>
        <button type="submit" class="btn btn-primary">Register</button>
      </form>

      <div v-if="registerResult" class="data-display">
        <pre>{{ JSON.stringify(registerResult, null, 2) }}</pre>
      </div>
    </div>

    <div class="section">
      <div class="endpoint-info">
        <span class="method method-post">POST</span>
        <span class="path">/api/auth/login</span>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="form-row">
          <div class="form-group">
            <label>Email</label>
            <input v-model="loginForm.email" type="email" required />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input v-model="loginForm.password" type="password" required />
          </div>
        </div>
        <button type="submit" class="btn btn-primary">Login</button>
      </form>

      <div v-if="loginResult" class="data-display">
        <pre>{{ JSON.stringify(loginResult, null, 2) }}</pre>
      </div>
    </div>

    <div class="section">
      <div class="endpoint-info">
        <span class="method method-post">POST</span>
        <span class="path">/api/auth/logout</span>
      </div>

      <button @click="handleLogout" class="btn btn-secondary" :disabled="!isAuthenticated">
        Logout
      </button>

      <div v-if="logoutResult" class="data-display">
        <pre>{{ JSON.stringify(logoutResult, null, 2) }}</pre>
      </div>
    </div>

    <div class="section">
      <div class="endpoint-info">
        <span class="method method-get">GET</span>
        <span class="path">/api/users/me</span>
      </div>

      <button @click="getMe" class="btn btn-primary" :disabled="!isAuthenticated">
        Get Current User
      </button>

      <div v-if="meResult" class="data-display">
        <pre>{{ JSON.stringify(meResult, null, 2) }}</pre>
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
  name: 'Auth',
  setup() {
    const registerForm = ref({ username: '', email: '', password: '' })
    const loginForm = ref({ email: '', password: '' })
    const registerResult = ref(null)
    const loginResult = ref(null)
    const logoutResult = ref(null)
    const meResult = ref(null)
    const error = ref('')
    const success = ref('')
    const isAuthenticated = ref(false)

    const checkAuth = () => {
      isAuthenticated.value = !!localStorage.getItem('token')
    }

    const handleRegister = async () => {
      try {
        error.value = ''
        const response = await api.post('/auth/register', registerForm.value)
        registerResult.value = response.data
        if (response.data.token) {
          localStorage.setItem('token', response.data.token)
          localStorage.setItem('user', JSON.stringify(response.data.user))
          success.value = 'Registro exitoso. Token guardado.'
          checkAuth()
        }
      } catch (err) {
        error.value = err.response?.data?.message || 'Error en el registro'
        registerResult.value = null
      }
    }

    const handleLogin = async () => {
      try {
        error.value = ''
        const response = await api.post('/auth/login', loginForm.value)
        loginResult.value = response.data
        if (response.data.token) {
          localStorage.setItem('token', response.data.token)
          localStorage.setItem('user', JSON.stringify(response.data.user))
          success.value = 'Login exitoso. Token guardado.'
          checkAuth()
        }
      } catch (err) {
        error.value = err.response?.data?.message || 'Error en el login'
        loginResult.value = null
      }
    }

    const handleLogout = async () => {
      try {
        error.value = ''
        const response = await api.post('/auth/logout')
        logoutResult.value = response.data
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        success.value = 'Logout exitoso'
        checkAuth()
      } catch (err) {
        error.value = err.response?.data?.message || 'Error en el logout'
      }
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

    onMounted(() => {
      checkAuth()
    })

    return {
      registerForm,
      loginForm,
      registerResult,
      loginResult,
      logoutResult,
      meResult,
      error,
      success,
      isAuthenticated,
      handleRegister,
      handleLogin,
      handleLogout,
      getMe
    }
  }
}
</script>


