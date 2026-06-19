<script setup>
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const router = useRouter()

const currentTitle = computed(() => route.meta?.title || '后台管理系统')

function refresh() {
  router.replace({ path: '/redirect', query: { to: route.fullPath } })
}
</script>

<template>
  <header class="header">
    <div class="breadcrumb">{{ currentTitle }}</div>
    <div class="header-right">
      <span class="user-info">管理员</span>
      <button class="header-btn" @click="refresh" title="刷新">🔄</button>
    </div>
  </header>
</template>

<style scoped>
.header {
  height: 60px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  flex-shrink: 0;
}

.breadcrumb {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  font-size: 14px;
  color: #666;
}

.header-btn {
  background: none;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  padding: 6px 12px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}

.header-btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}
</style>
