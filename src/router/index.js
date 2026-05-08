import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/album/:id?',
    name: 'album',
    component: () => import('../views/AlbumDetailView.vue')
  },
  {
    path: '/tour',
    name: 'tour',
    component: () => import('../views/TourView.vue')
  },
  {
    path: '/lyrics',
    name: 'lyrics',
    component: () => import('../views/LyricsView.vue')
  },
  {
    path: '/profile',
    name: 'profile',
    component: () => import('../views/ProfileView.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/LoginView.vue')
  },
  {
    path: '/shop',
    name: 'shop',
    component: () => import('../views/ShopView.vue')
  },
  {
    path: '/artist',
    name: 'artist',
    component: () => import('../views/ArtistView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
