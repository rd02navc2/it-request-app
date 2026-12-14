# Vue 3 最小可執行框架

側邊選單 + 多頁籤 + 登入守衛 + 共用 API 層 + 一個示範頁。示範頁使用本機假資料,**不需要後端即可執行**。

技術棧:Vue 3 · Vite 5 · Element Plus · Vue Router 4(Hash 模式)· Axios

## 快速開始

需求:Node.js 18 以上。

```bash
npm install
npm run dev      # http://localhost:5173
```

啟動後會先看到登入頁,輸入任意帳號即可進入(僅寫入 Cookie,無驗證)。

| 指令 | 用途 |
|---|---|
| `npm run dev` | 開發伺服器(熱更新) |
| `npm run build` | 打包到 `dist/` |
| `npm run preview` | 本機預覽打包結果 |

## 新增頁面

1. 建立 `src/views/XxxPage.vue`
2. (需要呼叫後端時)在 `src/api/` 新增 API 檔,使用 `http.js` 的共用實例
3. 在 `src/router.js` 的 `menus` 加一筆:

```js
{ path: '/xxx', title: 'Xxx', component: () => import('./views/XxxPage.vue') }
```

完整說明請見隨附的 Word 說明文件。
