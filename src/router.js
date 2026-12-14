import { createRouter, createWebHashHistory } from 'vue-router'

/** group 僅用於側邊選單分組標題 */
export const menus = [
  { path: '/', title: '首頁', component: () => import('./views/Home.vue') },
  { path: '/dashboard', title: '儀表板', component: () => import('./views/Dashboard.vue') },
  { path: '/it-request-page', title: '資訊需求單管理頁面', component: () => import('./views/ITRequestPage.vue') }


]

/** 將 menus 轉為可供側邊欄收合的群組樹狀結構 */
export const menuGroups = menus.reduce((acc, item) => {
  if (item.group) {
    acc.push({
      group: item.group,
      collapsed: true, // 預設收起（若習慣用 open 欄位可改為 open: false）
      children: [item]
    })
  } else if (acc.length > 0 && acc[acc.length - 1].group) {
    acc[acc.length - 1].children.push(item)
  } else {
    acc.push(item)
  }
  return acc
}, [])

const analysis = () => import('./views/AnalysisView.vue')

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/login', component: () => import('./views/Login.vue'), meta: { title: '登入', noLayout: true } },
    ...menus.map((m) => ({
      path: m.path,
      component: m.component || analysis,
      meta: { title: m.title, page: m.page }
    }))
  ]
})