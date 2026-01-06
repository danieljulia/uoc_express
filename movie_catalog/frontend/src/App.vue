<template>
  <div id="app">
    <header class="header">
      <div class="container">
        <div class="header-content">
          <h1>Movies Catalog</h1>
          <nav class="nav">
            <router-link to="/">Home</router-link>
            <router-link to="/catalog">Catalog</router-link>
            <router-link v-if="isAuthenticated" to="/contribute">Contribute</router-link>
            <router-link v-if="isAuthenticated" to="/my-contributions">My Contributions</router-link>
            <router-link v-if="!isAuthenticated" to="/login">Login</router-link>
            <router-link v-if="!isAuthenticated" to="/register">Register</router-link>
            <div v-if="isAuthenticated" class="user-menu">
              <span class="username">{{ user?.username }}</span>
              <button @click="handleLogout" class="btn-logout">Logout</button>
            </div>
          </nav>
        </div>
      </div>
    </header>
    <main class="main">
      <router-view />
    </main>
    <footer class="footer">
      <div class="container">
        <p>Movies Catalog - Browse and contribute to our movie database</p>
      </div>
    </footer>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import api from './services/api'

export default {
  name: 'App',
  setup() {
    const router = useRouter()
    const isAuthenticated = ref(false)
    const user = ref(null)

    const checkAuth = () => {
      const token = localStorage.getItem('token')
      const userData = localStorage.getItem('user')
      isAuthenticated.value = !!token
      if (userData) {
        user.value = JSON.parse(userData)
      }
    }

    const handleLogout = async () => {
      try {
        await api.post('/auth/logout')
      } catch (error) {
        console.error('Logout error:', error)
      } finally {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        isAuthenticated.value = false
        user.value = null
        router.push('/')
      }
    }

    onMounted(() => {
      checkAuth()
      // Escuchar cambios en localStorage
      window.addEventListener('storage', checkAuth)
    })

    return {
      isAuthenticated,
      user,
      handleLogout
    }
  }
}
</script>
