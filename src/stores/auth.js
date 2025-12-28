import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('fb-token') || '')
  const user = ref(null)

  const isAuthenticated = computed(() => !!token.value)

  function setToken(newToken) {
    token.value = newToken
    localStorage.setItem('fb-token', newToken)
  }

  function setUser(userData) {
    user.value = userData
  }

  function logout() {
    token.value = ''
    user.value = null
    localStorage.removeItem('fb-token')
  }

  async function login(account, password) {
    try {
      const response = await api.post('/user/login', {
        account,
        password
      })
      if (response.data.code === 200) {
        setToken(response.data.data.token)
        setUser(response.data.data)
        return { success: true, data: response.data.data }
      } else {
        return { success: false, message: response.data.message }
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || '登录失败' 
      }
    }
  }

  async function register(registerData) {
    try {
      const response = await api.post('/user/register', registerData)
      if (response.data.code === 200) {
        return { success: true, message: '注册成功' }
      } else {
        return { success: false, message: response.data.message }
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || '注册失败' 
      }
    }
  }

  async function getOtp(email) {
    try {
      const response = await api.get(`/user/get-otp?email=${email}`)
      if (response.data.code === 200) {
        return { success: true, message: '验证码已发送到您的邮箱' }
      } else {
        return { success: false, message: response.data.message }
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || '发送验证码失败' 
      }
    }
  }

  return {
    token,
    user,
    isAuthenticated,
    setToken,
    setUser,
    logout,
    login,
    register,
    getOtp
  }
})

