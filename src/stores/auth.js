import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('user_token') || null,
    loading: false,
    error: null
  }),
  
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  
  actions: {
    async login(email, password) {
      this.loading = true
      this.error = null
      try {
        // Mocking API call - Using JSONPlaceholder for simulation
        // In a real app: const response = await axios.post('/api/auth/login', { email, password })
        const response = await axios.get('https://jsonplaceholder.typicode.com/users/1')
        
        const userData = {
          id: response.data.id,
          name: response.data.name,
          email: email,
          avatar: `https://ui-avatars.com/api/?name=${response.data.name}&background=random`
        }
        
        this.token = 'mock-jwt-token-' + Math.random().toString(36).substr(2)
        this.user = userData
        
        localStorage.setItem('user_token', this.token)
        localStorage.setItem('user', JSON.stringify(userData))
        
        return true
      } catch (err) {
        this.error = 'Invalid credentials'
        return false
      } finally {
        this.loading = false
      }
    },
    
    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('user_token')
      localStorage.removeItem('user')
    }
  }
})
