<template>
  <div class="home">
    <h2>歡迎使用</h2>
    <p>這是最小可執行框架:側邊選單、多頁籤、登入、API 層與一個示範頁。</p>
    <el-button type="primary" @click="$router.push('/demo')">前往示範頁面</el-button>
  </div>
</template>

<style scoped>
.home { background: #fff; padding: 28px; border-radius: 8px; max-width: 720px; }
.home h2 { margin: 0 0 10px; }
.home p { margin: 0 0 18px; color: #6b7280; }
</style>
