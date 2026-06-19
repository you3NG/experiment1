<script setup>
import { ref, computed } from 'vue'

const users = ref(
  Array.from({ length: 32 }, (_, i) => ({
    id: i + 1,
    name: `用户${String(i + 1).padStart(3, '0')}`,
    role: ['管理员', '普通用户', '访客'][i % 3],
    email: `user${i + 1}@example.com`,
    status: i % 5 === 0 ? '禁用' : '启用',
    createTime: `2026-0${(i % 5) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
  }))
)

const keyword = ref('')

const filtered = computed(() => {
  if (!keyword.value) return users.value
  return users.value.filter(
    (u) =>
      u.name.includes(keyword.value) || u.email.includes(keyword.value)
  )
})
</script>

<template>
  <div class="user-manage">
    <div class="toolbar">
      <input
        v-model="keyword"
        placeholder="搜索用户名或邮箱..."
        class="search-input"
      />
      <button class="add-btn">+ 新增用户</button>
    </div>

    <table class="user-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>用户名</th>
          <th>角色</th>
          <th>邮箱</th>
          <th>状态</th>
          <th>创建时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in filtered" :key="u.id">
          <td>{{ u.id }}</td>
          <td>{{ u.name }}</td>
          <td>{{ u.role }}</td>
          <td>{{ u.email }}</td>
          <td>
            <span :class="['status', u.status === '启用' ? 'on' : 'off']">
              {{ u.status }}
            </span>
          </td>
          <td>{{ u.createTime }}</td>
          <td>
            <button class="op-btn">编辑</button>
            <button class="op-btn danger">删除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.user-manage {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.search-input {
  width: 260px;
  padding: 8px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.3s;
}

.search-input:focus {
  border-color: #1890ff;
}

.add-btn {
  padding: 8px 20px;
  background: #1890ff;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.3s;
}

.add-btn:hover {
  background: #40a9ff;
}

.user-table {
  width: 100%;
  border-collapse: collapse;
}

.user-table th,
.user-table td {
  border: 1px solid #f0f0f0;
  padding: 12px 14px;
  text-align: left;
  font-size: 14px;
}

.user-table th {
  background: #fafafa;
  font-weight: 600;
  color: #333;
}

.user-table tbody tr:hover {
  background: #f5f7fa;
}

.status {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 3px;
  font-size: 12px;
}

.status.on {
  background: #f6ffed;
  color: #52c41a;
}

.status.off {
  background: #fff2f0;
  color: #ff4d4f;
}

.op-btn {
  padding: 4px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  font-size: 12px;
  margin-right: 6px;
  transition: all 0.3s;
}

.op-btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.op-btn.danger:hover {
  border-color: #ff4d4f;
  color: #ff4d4f;
}
</style>
