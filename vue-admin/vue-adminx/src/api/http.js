import axios from 'axios'

/** 共用 axios 實例:所有 API 檔都從這裡取用 */
export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '',
  withCredentials: true,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json; charset=UTF-8' }
})

// 統一處理回應:後端回傳 { Success: 'N', ErrorMessage } 視為失敗。
// 若你的後端格式不同,只需修改這一處。
http.interceptors.response.use(
  (response) => {
    const res = response.data
    if (res && res.Success === 'N') {
      return Promise.reject(new Error(res.ErrorMessage || res.Message || '作業失敗'))
    }
    return res
  },
  (error) => Promise.reject(error)
)
