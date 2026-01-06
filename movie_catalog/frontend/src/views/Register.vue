<template>
  <div class="auth-page">
    <div class="container">
      <div class="auth-form">
        <h2>Register</h2>
        <form @submit.prevent="handleRegister">
          <div class="form-group">
            <label>Username</label>
            <input
              v-model="form.username"
              type="text"
              required
              placeholder="Choose a username"
            />
          </div>
          <div class="form-group">
            <label>Email</label>
            <input
              v-model="form.email"
              type="email"
              required
              placeholder="your@email.com"
            />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input
              v-model="form.password"
              type="password"
              required
              placeholder="Choose a password"
              minlength="6"
            />
          </div>
          <div v-if="error" class="alert alert-error">{{ error }}</div>
          <div v-if="success" class="alert alert-success">{{ success }}</div>
          <button type="submit" class="btn btn-primary" :disabled="loading">
            {{ loading ? 'Registering...' : 'Register' }}
          </button>
        </form>
        <p class="auth-link">
          Already have an account? <router-link to="/login">Login here</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

export default {
  name: 'Register',
  setup() {
    const router = useRouter()
    const form = ref({
      username: '',
      email: '',
      password: ''
    })
    const loading = ref(false)
    const error = ref('')
    const success = ref('')

    const handleRegister = async () => {
      try {
        loading.value = true
        error.value = ''
        success.value = ''
        const response = await api.post('/auth/register', form.value)
        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))
        success.value = 'Registration successful! Redirecting...'
        setTimeout(() => {
          router.push('/')
        }, 1500)
      } catch (err) {
        error.value = err.response?.data?.message || 'Registration failed'
      } finally {
        loading.value = false
      }
    }

    return {
      form,
      loading,
      error,
      success,
      handleRegister
    }
  }
}
</script>


