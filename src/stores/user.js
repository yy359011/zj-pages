import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(null)
  const isLoggedIn = ref(false)
  const token = ref('')

  const setUser = (info) => {
    userInfo.value = info
    isLoggedIn.value = true
  }

  const setToken = (t) => {
    token.value = t
  }

  const logout = () => {
    userInfo.value = null
    isLoggedIn.value = false
    token.value = ''
  }

  return {
    userInfo,
    isLoggedIn,
    token,
    setUser,
    setToken,
    logout
  }
})
