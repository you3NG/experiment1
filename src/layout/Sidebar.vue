<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()

const menuItems = [
  { path: '/welcome', label: '欢迎首页', icon: '🏠' },
  { path: '/data-query', label: '数据查询', icon: '📊' },
  { path: '/user-manage', label: '用户管理', icon: '👤' },
]

const activePath = computed(() => route.path)
</script>

<template>
  <aside class="sidebar">
    <div class="logo">后台管理系统</div>
    <nav class="menu">
      <router-link
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        class="menu-item"
        :class="{ active: activePath === item.path }"
      >
        <span class="icon">{{ item.icon }}</span>
        <span class="label">{{ item.label }}</span>
      </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 220px;
  background: #001529;
  color: #fff;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: bold;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  letter-spacing: 2px;
}

.menu {
  padding: 12px 0;
  flex: 1;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 14px 24px;
  color: rgba(255, 255, 255, 0.65);
  text-decoration: none;
  transition: all 0.3s;
  font-size: 14px;
}

.menu-item:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}

.menu-item.active {
  color: #fff;
  background: #1890ff;
}

.icon {
  margin-right: 10px;
  font-size: 18px;
}

.label {
  font-size: 14px;
}
</style>
