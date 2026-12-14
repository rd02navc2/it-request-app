import { createRouter, createWebHashHistory } from 'vue-router'
import { getCookie, COOKIE_USER } from './utils'

/** 選單即路由:新增頁面只要在這裡加一筆 */
export const menus = [
  { path: '/', title: '首頁', component: () => import('./views/Home.vue') },
  { path: '/demo', title: '示範頁面', component: () => import('./views/DemoPage.vue') }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/login', component: () => import('./views/Login.vue'), meta: { title: '登入', noLayout: true } },
    ...menus.map((m) => ({ path: m.path, component: m.component, meta: { title: m.title } })),
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
})

// 未登入一律導向登入頁(目前只檢查 Cookie,正式案請改接後端驗證)
router.beforeEach((to) => {
  if (to.path !== '/login' && !getCookie(COOKIE_USER)) return '/login'
})

export default router
