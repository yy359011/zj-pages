import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/entry',
    name: 'Entry',
    component: () => import('@/views/Entry.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/entry-detail',
    name: 'EntryDetail',
    component: () => import('@/views/EntryDetail.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/personal-detail',
    name: 'PersonalDetail',
    component: () => import('@/views/PersonalDataDetail.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/shared-detail',
    name: 'SharedDetail',
    component: () => import('@/views/SharedDataDetail.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/open-detail',
    name: 'OpenDetail',
    component: () => import('@/views/OpenDataDetail.vue'),
  },
  {
    path: '/personal',
    name: 'Personal',
    component: () => import('@/views/PersonalData.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/shared',
    name: 'Shared',
    component: () => import('@/views/SharedData.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/public',
    name: 'Public',
    component: () => import('@/views/PublicData.vue')
  },
  {
    path: '/public-detail',
    name: 'PublicDetail',
    component: () => import('@/views/PublicDataDetail.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/Register.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem('user') !== null
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({
      path: '/login',
      query: { redirect: to.fullPath }
    })
  } else {
    next()
  }
})

export default router
