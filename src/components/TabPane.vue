<template>
  <div class="pane">
    <component :is="comp" v-if="comp" />
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({ path: { type: String, required: true } })
const router = useRouter()

const comp = computed(() => {
  const matched = router.resolve(props.path).matched
  const c = matched[matched.length - 1]?.components?.default
  if (!c) return null
  // 路由使用 () => import(...) 的惰性載入時，包成非同步元件
  return typeof c === 'function' ? defineAsyncComponent(c) : c
})
</script>

<style scoped>
.pane { height: 100%; overflow: auto; }
</style>
