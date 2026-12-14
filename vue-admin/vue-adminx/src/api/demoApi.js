// 示範用 API:回傳本機假資料,讓專案不需後端也能執行。
// 接真實後端時,把函式內容換成:
//   import { http } from './http'
//   list: (keyword) => http.post('/getXxx', { keyword })

const DATA = [
  { id: 1, name: '王小明', dept: '資訊部', status: '啟用' },
  { id: 2, name: '陳怡君', dept: '財務部', status: '啟用' },
  { id: 3, name: '林志強', dept: '業務部', status: '停用' },
  { id: 4, name: '張雅婷', dept: '人資部', status: '啟用' },
  { id: 5, name: '黃建宏', dept: '資訊部', status: '停用' }
]

export const demoApi = {
  list(keyword = '') {
    return new Promise((resolve) => {
      setTimeout(() => {
        const rows = DATA.filter((r) => !keyword || r.name.includes(keyword) || r.dept.includes(keyword))
        resolve({ rows, total: rows.length })
      }, 300)
    })
  }
}
