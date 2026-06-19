<script setup>
import { ref, computed } from 'vue'

const mockData = Array.from({ length: 46 }, (_, i) => ({
  id: i + 1,
  name: `用户${i + 1}`,
  age: 20 + (i % 20),
  address: `${['北京', '上海', '广州', '深圳', '成都', '杭州'][i % 6]}市${['朝阳区', '浦东新区', '天河区', '南山区', '武侯区', '西湖区'][i % 6]}`,
  tags: ['技术', '产品', '设计', '运营'][i % 4],
}))

const pageSize = ref(10)
const currentPage = ref(1)
const keyword = ref('')

const filtered = computed(() => {
  if (!keyword.value) return mockData
  return mockData.filter(
    (u) =>
      u.name.includes(keyword.value) || u.address.includes(keyword.value)
  )
})

const total = computed(() => filtered.value.length)

const paged = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filtered.value.slice(start, start + pageSize.value)
})

const totalPages = computed(() => Math.ceil(total.value / pageSize.value))

function goPage(p) {
  if (p >= 1 && p <= totalPages.value) currentPage.value = p
}
</script>

<template>
  <div class="data-query">
    <div class="toolbar">
      <input
        v-model="keyword"
        placeholder="请输入姓名或地址搜索..."
        class="search-input"
      />
      <span class="total-info">共 {{ total }} 条</span>
    </div>

    <table class="data-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>姓名</th>
          <th>年龄</th>
          <th>地址</th>
          <th>标签</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in paged" :key="row.id">
          <td>{{ row.id }}</td>
          <td>{{ row.name }}</td>
          <td>{{ row.age }}</td>
          <td>{{ row.address }}</td>
          <td>
            <span class="tag">{{ row.tags }}</span>
          </td>
          <td>
            <button class="action-btn">编辑</button>
            <button class="action-btn danger">删除</button>
          </td>
        </tr>
        <tr v-if="!paged.length">
          <td colspan="6" class="empty">暂无数据</td>
        </tr>
      </tbody>
    </table>

    <div class="pagination" v-if="totalPages > 1">
      <button :disabled="currentPage === 1" @click="goPage(currentPage - 1)">
        上一页
      </button>
      <span
        v-for="p in totalPages"
        :key="p"
        class="page-num"
        :class="{ active: p === currentPage }"
        @click="goPage(p)"
      >
        {{ p }}
      </span>
      <button
        :disabled="currentPage === totalPages"
        @click="goPage(currentPage + 1)"
      >
        下一页
      </button>
    </div>
  </div>
</template>

<style scoped>
.data-query {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.search-input {
  width: 280px;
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

.total-info {
  font-size: 13px;
  color: #999;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th,
.data-table td {
  border: 1px solid #f0f0f0;
  padding: 12px 14px;
  text-align: left;
  font-size: 14px;
}

.data-table th {
  background: #fafafa;
  font-weight: 600;
  color: #333;
}

.data-table tbody tr:hover {
  background: #f5f7fa;
}

.tag {
  display: inline-block;
  padding: 2px 10px;
  background: #e6f7ff;
  color: #1890ff;
  border-radius: 3px;
  font-size: 12px;
}

.action-btn {
  padding: 4px 12px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  font-size: 12px;
  margin-right: 6px;
  transition: all 0.3s;
}

.action-btn:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.action-btn.danger:hover {
  border-color: #ff4d4f;
  color: #ff4d4f;
}

.empty {
  text-align: center;
  color: #999;
  padding: 40px 0;
}

.pagination {
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.pagination button {
  padding: 6px 14px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s;
}

.pagination button:hover:not(:disabled) {
  border-color: #1890ff;
  color: #1890ff;
}

.pagination button:disabled {
  color: #d9d9d9;
  cursor: not-allowed;
}

.page-num {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s;
}

.page-num:hover {
  border-color: #1890ff;
  color: #1890ff;
}

.page-num.active {
  background: #1890ff;
  color: #fff;
  border-color: #1890ff;
}
</style>
