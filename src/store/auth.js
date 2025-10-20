import { defineStore } from 'pinia'
import authAPI from '../api/authAPI'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null')
  }),
  getters: {
    isAuthenticated: (state) => !!state.user
  },
  actions: {
    async register(email, password) {
      return authAPI.register(email, password)
    },
    async login(email, password) {
      const data = await authAPI.login(email, password)
      // data should contain user object
      this.user = data.user || { email }
      localStorage.setItem('user', JSON.stringify(this.user))
    },
    logout() {
      this.user = null
      localStorage.removeItem('user')
    }
  }
})
