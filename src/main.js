import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'
import App from './App.vue'
import './style.css'

import Welcome from './views/Welcome.vue'
import DataQuery from './views/DataQuery.vue'
import UserManage from './views/UserManage.vue'

const routes = [
  { path: '/', redirect: '/welcome' },
  { path: '/welcome', name: 'Welcome', component: Welcome, meta: { title: '欢迎首页' } },
  { path: '/data-query', name: 'DataQuery', component: DataQuery, meta: { title: '数据查询' } },
  { path: '/user-manage', name: 'UserManage', component: UserManage, meta: { title: '用户管理' } },
  {
    path: '/redirect',
    beforeEnter: (to) => { window.location.href = to.query.to || '/welcome' },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

const pinia = createPinia()

const app = createApp(App)
app.use(router)
app.use(pinia)
app.mount('#app')
