<script setup>
</script>

<template>
  <div class="welcome">
    <h2>欢迎使用后台管理系统</h2>
    <p class="subtitle">平台软件开发技术 — 实验一：前端工程化实验</p>
    <div class="feature-cards">
      <div class="card">
        <div class="card-icon">📊</div>
        <h3>数据查询</h3>
        <p>支持分页查询、关键字搜索，可切换数据库 / Excel 数据源</p>
      </div>
      <div class="card">
        <div class="card-icon">👤</div>
        <h3>用户管理</h3>
        <p>展示用户列表，支持搜索、分页浏览等常用操作</p>
      </div>
      <div class="card">
        <div class="card-icon">⚙️</div>
        <h3>技术栈</h3>
        <p>Vue3 + Vite + Vue Router + Pinia，工程化开发实践</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.welcome {
  max-width: 900px;
  margin: 0 auto;
}

h2 {
  font-size: 24px;
  color: #333;
  margin-bottom: 8px;
}

.subtitle {
  color: #999;
  font-size: 14px;
  margin-bottom: 32px;
}

.feature-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.card {
  background: #fff;
  border-radius: 8px;
  padding: 32px 24px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
}

.card-icon {
  font-size: 40px;
  margin-bottom: 16px;
}

.card h3 {
  font-size: 16px;
  margin-bottom: 8px;
  color: #333;
}

.card p {
  font-size: 13px;
  color: #999;
  line-height: 1.6;
}
</style>
