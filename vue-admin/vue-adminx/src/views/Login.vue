<template>
  <div class="login-wrap">
    <form class="login-card" @submit.prevent="submit">
      <h2>登入</h2>
      <p class="hint">示範用:輸入任意帳號即可進入(僅寫入 Cookie,無驗證)。正式案請改接後端登入 API。</p>
      <el-input v-model.trim="username" placeholder="帳號" size="large" autofocus />
      <el-button type="primary" size="large" native-type="submit" :disabled="!username">登入</el-button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { setCookie, COOKIE_USER } from '../utils'

const router = useRouter()
const username = ref('')

function submit() {
  if (!username.value) return
  setCookie(COOKIE_USER, username.value)
  router.push('/')
}
</script>

<style scoped>
.login-wrap { height: 100%; display: grid; place-items: center; background: var(--c-primary-dark); }
.login-card { width: 340px; display: flex; flex-direction: column; gap: 14px; background: #fff; padding: 28px; border-radius: 8px; }
.login-card h2 { margin: 0; }
.hint { margin: 0; font-size: 12px; color: #6b7280; line-height: 1.6; }
</style>
