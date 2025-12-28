import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/Login.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/register',
      name: 'Register',
      component: () => import('@/views/Register.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/get-otp',
      name: 'GetOtp',
      component: () => import('@/views/GetOtp.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/items',
      name: 'ItemList',
      component: () => import('@/views/ItemList.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/items/:id',
      name: 'ItemDetail',
      component: () => import('@/views/ItemDetail.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/items/create',
      name: 'CreateItem',
      component: () => import('@/views/CreateItem.vue'),
      meta: { requiresAuth: true }
    }
  ]
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'Login' })
  } else {
    next()
  }
})

export default router

