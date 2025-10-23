import { ref } from 'vue'
import { login, register } from '../api/auth'

export function useAuth() {
  const user = ref(null)
  const error = ref(null)

  const handleLogin = async (form) => {
    try {
      const res = await login(form)
      localStorage.setItem('token', res.data.token)
      user.value = res.data.user
    } catch (err) {
      error.value = err.response.data.message
    }
  }

  return { user, error, handleLogin }
}
