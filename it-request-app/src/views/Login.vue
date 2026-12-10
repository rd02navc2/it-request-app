<template>
  <div class="login-wrap">
    <form class="login-card" @submit.prevent="submit">
      <h2>登入</h2>
      <p class="hint">輸入帳號後進入系統（僅寫入 Cookie：COOKIE_LOGIN_USERNAME）</p>
      <el-input v-model.trim="username" placeholder="帳號" size="large" autofocus />
      <el-button type="primary" size="large" native-type="submit" :disabled="!username">登入</el-button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { setCookie } from '../utils'

const router = useRouter()
const username = ref('')

function submit() {
  if (!username.value) return
  setCookie('COOKIE_LOGIN_USERNAME', username.value)
  router.push('/').then(() => location.reload())
}
</script>

<style scoped>
.login-wrap { height: 100%; display: grid; place-items: center; background: var(--c-primary-dark); }
.login-card { width: 340px; display: flex; flex-direction: column; gap: 14px; background: #fff; padding: 28px; border-radius: 8px; }
.login-card h2 { margin: 0; }
.hint { margin: 0; font-size: 12px; color: #6b7280; }
</style>
