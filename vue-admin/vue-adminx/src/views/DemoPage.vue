<template>
  <div class="box">
    <div class="bar">
      <el-input v-model.trim="keyword" placeholder="姓名或部門" clearable style="width: 220px" @keyup.enter="load" />
      <el-button type="primary" :loading="loading" @click="load">查詢</el-button>
    </div>
    <el-table :data="rows" v-loading="loading" empty-text="沒有資料">
      <el-table-column prop="id" label="編號" width="80" />
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="dept" label="部門" />
      <el-table-column label="狀態" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === '啟用' ? 'success' : 'info'" size="small">{{ row.status }}</el-tag>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { demoApi } from '@/api/demoApi'

const keyword = ref('')
const rows = ref([])
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const res = await demoApi.list(keyword.value)
    rows.value = res.rows || []
  } catch (e) {
    ElMessage.error(e.message || '載入失敗')
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<style scoped>
.box { background: #fff; padding: 18px; border-radius: 8px; }
.bar { display: flex; gap: 8px; margin-bottom: 14px; }
</style>
