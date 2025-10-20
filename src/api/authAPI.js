import axios from 'axios'

// If VITE_AUTH_URL is set, we'll use it. Otherwise fallback to mock localStorage.
const AUTH_URL = import.meta.env.VITE_AUTH_URL || ''

const USERS_KEY = 'mock_users_v2'

const mock = {
  async register(email, password) {
    email = String(email).toLowerCase()
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    if (users.find(u => u.email === email)) {
      const err = new Error('Такой email уже зарегистрирован')
      err.status = 409
      throw err
    }
    users.push({ email, password })
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
    await new Promise(r => setTimeout(r, 300))
    return { ok: true }
  },
  async login(email, password) {
    email = String(email).toLowerCase()
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    const user = users.find(u => u.email === email && u.password === password)
    await new Promise(r => setTimeout(r, 300))
    if (!user) {
      const err = new Error('Неверный email или пароль')
      err.status = 401
      throw err
    }
    return { user: { email: user.email } }
  }
}

export default {
  async register(email, password) {
    if (!AUTH_URL) return mock.register(email, password)
    try {
      const res = await axios.post(`${AUTH_URL}/register`, { email, password })
      return res.data
    } catch (e) {
      throw e.response?.data || new Error('Ошибка регистрации')
    }
  },
  async login(email, password) {
    if (!AUTH_URL) return mock.login(email, password)
    try {
      const res = await axios.post(`${AUTH_URL}/login`, { email, password })
      return res.data
    } catch (e) {
      throw e.response?.data || new Error('Ошибка входа')
    }
  }
}
