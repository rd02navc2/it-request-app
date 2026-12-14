<template>
  <div class="dash" v-loading="loading">
    <header class="dash-head">
      <div>
        <h2>儀表板</h2>
        <p class="sub">需求件數、維護類別與單據狀態一覽</p>
      </div>
      <div class="tools">
        <el-date-picker
          v-model="range"
          type="monthrange"
          value-format="YYYY-MM"
          range-separator="至"
          start-placeholder="起始月份"
          end-placeholder="結束月份"
          style="width: 260px"
        />
        <el-button type="primary" :loading="loading" @click="load">查詢</el-button>
      </div>
    </header>

    <el-alert
      v-if="error"
      type="error"
      show-icon
      :closable="false"
      class="mb"
      :title="`資料載入失敗:${error}`"
    >
      <el-button size="small" @click="loadDemo">改用範例資料預覽</el-button>
    </el-alert>
    <el-alert v-else-if="isDemo" type="info" show-icon :closable="false" class="mb" title="目前顯示的是範例資料" />

    <section class="kpis">
      <div v-for="k in kpis" :key="k.label" class="kpi">
        <span class="kpi-label">{{ k.label }}</span>
        <strong class="kpi-val" :class="k.tone">{{ k.value }}</strong>
        <span class="kpi-note">{{ k.note }}</span>
      </div>
    </section>

    <section class="grid g-1-2">
      <div class="panel">
        <h4>硬體 / 軟體 / 其他占比</h4>
        <BaseChart v-if="groupTotal > 0" :option="donutOption" :height="280" />
        <el-empty v-else description="此期間沒有統計資料" :image-size="70" />
      </div>
      <div class="panel">
        <h4>各維護類別件數</h4>
        <BaseChart v-if="groupTotal > 0" :option="categoryOption" :height="280" />
        <el-empty v-else description="此期間沒有統計資料" :image-size="70" />
      </div>
    </section>

    <section class="grid g-1-2">
      <div class="panel">
        <h4>單據狀態分布</h4>
        <BaseChart v-if="requests.length" :option="statusOption" :height="280" />
        <el-empty v-else description="沒有需求單" :image-size="70" />
        <p class="foot">{{ listScope }}</p>
      </div>
      <div class="panel">
        <h4>最近需求單</h4>
        <el-table :data="recent" size="small" empty-text="沒有需求單" max-height="300">
          <el-table-column prop="request_no" label="單號" width="130" />
          <el-table-column label="狀態" width="100">
            <template #default="{ row }">
              <el-tag size="small" :type="tagType(row)">{{ statusName(row) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="apply_name" label="申請人" width="90" />
          <el-table-column prop="request_brief" label="需求簡述" show-overflow-tooltip />
          <el-table-column prop="request_date" label="申請日" width="110" />
        </el-table>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import BaseChart from '@/components/BaseChart.vue'
import { itRequestApi } from '@/api/itRequestApi'
import { STATUS_LABELS, RETURNED_STATUSES, STAT_KEYS, STAT_GROUPS } from '@/constants/itRequest'
import { mockStat, mockRequests } from '@/mock/dashboard'

const PAGE_ROWS = 200
const COLORS = ['#1f7a66', '#f0a73a', '#5b7c99', '#3fa58f', '#c9372c', '#a7d3c6']

const loading = ref(false)
const error = ref('')
const isDemo = ref(false)
const range = ref(null)
const statRow = ref(null)
const requests = ref([])
const totalRecords = ref(0)

onMounted(load)

async function load() {
  loading.value = true
  error.value = ''
  isDemo.value = false
  try {
    const params = {}
    if (range.value?.length === 2) {
      params.sale_s_date = range.value[0]
      params.sale_e_date = range.value[1]
    }
    const [stat, list] = await Promise.all([
      itRequestApi.getStatistic(params),
      itRequestApi.getITRequest({ sKey: '', status: 'ALL', sSidx: 'request_no' }, { page: 1, rows: PAGE_ROWS })
    ])
    statRow.value = stat.rows?.[0] || null
    requests.value = list.rows || []
    totalRecords.value = list.records ?? requests.value.length
  } catch (e) {
    error.value = e.message || '未知錯誤'
  } finally {
    loading.value = false
  }
}

function loadDemo() {
  statRow.value = mockStat
  requests.value = mockRequests
  totalRecords.value = mockRequests.length
  error.value = ''
  isDemo.value = true
}

const num = (v) => Number(v) || 0
const statusName = (r) => r.status_name || STATUS_LABELS[r.status] || String(r.status ?? '-')
const tagType = (r) => {
  const s = String(r.status)
  if (RETURNED_STATUSES.includes(s)) return 'danger'
  if (s === '6') return 'success'
  if (s === '5') return 'warning'
  return 'info'
}

// ---- KPI ----
const returnedCount = computed(() => requests.value.filter((r) => RETURNED_STATUSES.includes(String(r.status))).length)
const kpis = computed(() => {
  const s = statRow.value || {}
  return [
    { label: '需求總數', value: num(s.iMtn_total), note: '所選期間', tone: 'primary' },
    { label: 'POS 相關', value: num(s.iIs_pos), note: '涉及 POS 的需求', tone: '' },
    { label: '其他維護', value: num(s.iMtn_o), note: '網路、電源、人工等', tone: '' },
    { label: '退回件數', value: returnedCount.value, note: `清單前 ${requests.value.length} 筆`, tone: returnedCount.value ? 'warn' : '' }
  ]
})

// ---- 類別資料 ----
const categories = computed(() => {
  const s = statRow.value || {}
  return STAT_KEYS.map((k) => ({ ...k, value: num(s[k.key]) })).filter((k) => k.value > 0)
})
const groups = computed(() =>
  STAT_GROUPS.map((g) => ({
    name: g.label,
    value: categories.value.filter((c) => c.key.startsWith(g.prefix)).reduce((a, c) => a + c.value, 0)
  })).filter((g) => g.value > 0)
)
const groupTotal = computed(() => groups.value.reduce((a, g) => a + g.value, 0))

const donutOption = computed(() => ({
  color: COLORS,
  tooltip: { trigger: 'item', formatter: '{b}:{c} 件 ({d}%)' },
  legend: { bottom: 0, icon: 'circle' },
  series: [
    {
      type: 'pie',
      radius: ['52%', '75%'],
      center: ['50%', '45%'],
      avoidLabelOverlap: true,
      label: { formatter: '{b}\n{c}', color: '#374151' },
      data: groups.value
    }
  ]
}))

const categoryOption = computed(() => {
  const sorted = [...categories.value].sort((a, b) => a.value - b.value)
  return {
    color: [COLORS[0]],
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 8, right: 36, top: 8, bottom: 8, containLabel: true },
    xAxis: { type: 'value', splitLine: { lineStyle: { color: '#eef1f4' } } },
    yAxis: { type: 'category', data: sorted.map((c) => c.label), axisTick: { show: false } },
    series: [
      {
        type: 'bar',
        data: sorted.map((c) => c.value),
        barMaxWidth: 18,
        itemStyle: { borderRadius: [0, 4, 4, 0] },
        label: { show: true, position: 'right', color: '#374151' }
      }
    ]
  }
})

// ---- 狀態分布(取自需求單清單)----
const statusCounts = computed(() => {
  const m = new Map()
  for (const r of requests.value) {
    const name = statusName(r)
    m.set(name, (m.get(name) || 0) + 1)
  }
  return [...m.entries()].map(([name, value]) => ({ name, value }))
})
const statusOption = computed(() => ({
  color: [COLORS[2]],
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: 8, right: 8, top: 24, bottom: 8, containLabel: true },
  xAxis: { type: 'category', data: statusCounts.value.map((s) => s.name), axisTick: { show: false }, axisLabel: { interval: 0, rotate: 30 } },
  yAxis: { type: 'value', minInterval: 1, splitLine: { lineStyle: { color: '#eef1f4' } } },
  series: [
    {
      type: 'bar',
      data: statusCounts.value.map((s) => s.value),
      barMaxWidth: 26,
      itemStyle: { borderRadius: [4, 4, 0, 0] },
      label: { show: true, position: 'top', color: '#374151' }
    }
  ]
}))

const recent = computed(() => requests.value.slice(0, 10))
const listScope = computed(() =>
  totalRecords.value > requests.value.length
    ? `依清單前 ${requests.value.length} 筆(共 ${totalRecords.value} 筆)統計,不受月份區間影響`
    : `依全部 ${requests.value.length} 筆需求單統計,不受月份區間影響`
)
</script>

<style scoped>
.dash { display: flex; flex-direction: column; gap: 14px; min-height: 200px; }
.dash-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; flex-wrap: wrap; }
.dash-head h2 { margin: 0; font-size: 20px; }
.sub { margin: 4px 0 0; font-size: 13px; color: #6b7280; }
.tools { display: flex; gap: 8px; align-items: center; }
.mb { margin: 0; }

.kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.kpi { background: #fff; border-radius: 8px; padding: 16px 18px; display: flex; flex-direction: column; gap: 4px; box-shadow: 0 1px 3px rgba(0, 0, 0, .08); }
.kpi-label { font-size: 13px; color: #6b7280; }
.kpi-val { font-size: 34px; line-height: 1.1; color: #1f2937; }
.kpi-val.primary { color: var(--c-primary); }
.kpi-val.warn { color: #c9372c; }
.kpi-note { font-size: 12px; color: #9ca3af; }

.grid { display: grid; gap: 14px; }
.g-1-2 { grid-template-columns: 1fr 2fr; }
.panel { background: #fff; border-radius: 8px; padding: 16px 18px; box-shadow: 0 1px 3px rgba(0, 0, 0, .08); min-width: 0; }
.panel h4 { margin: 0 0 8px; font-size: 14px; }
.foot { margin: 6px 0 0; font-size: 12px; color: #9ca3af; }

@media (max-width: 1100px) {
  .kpis { grid-template-columns: repeat(2, 1fr); }
  .g-1-2 { grid-template-columns: 1fr; }
}
</style>
