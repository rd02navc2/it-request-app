<template>
  <div class="home">
    <h2>歡迎使用資訊需求單管理系統</h2>
    <p>從左側選單開啟「資訊需求單管理頁面」，即可查詢需求單、簽核、上傳附件與查看統計。</p>
    <el-button type="primary" @click="$router.push('/it-request-page')">前往需求單管理</el-button>
  </div>
</template>

<style scoped>
.home { background: #fff; padding: 28px; border-radius: 8px; max-width: 720px; }
.home h2 { margin: 0 0 10px; }
.home p { margin: 0 0 18px; color: #6b7280; }
</style>
