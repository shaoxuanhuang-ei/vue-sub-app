import { createRouter, createWebHistory } from 'vue-router'
import SubHome from '../views/SubHome.vue'

const baseUrl = window.__POWERED_BY_QIANKUN__ ? '/vue-app/' : '/'

const routes = [
  {
    path: '/',
    name: 'SubHome',
    componet: SubHome
  }
]

const router = createRouter({
  history: createWebHistory(baseUrl),
  routes
})

export default router