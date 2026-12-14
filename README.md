# 資訊需求單管理系統 — Vue 3 + Vite 接案開發模板

以「資訊需求單」為範例業務的後台管理系統模板。已包含多頁籤殼層、側邊選單、需求單查詢 / 簽核 / 退回 / 附件上傳 / 統計 / 通知信箱設定,新案子可從複製本專案開始,替換設定、增減頁面後交付。

**技術棧**:Vue 3(`<script setup>`)· Vite 5 · Element Plus(繁中語系)· Vue Router 4(Hash 模式)· Axios

---

## 1. 快速開始

需求:Node.js 18 以上。

```bash
npm install
cp .env.example .env.local      # 修改 VITE_API_BASE 指向後端
npm run dev                     # http://localhost:5173
```

| 指令 | 用途 |
|---|---|
| `npm run dev` | 開發伺服器(熱更新) |
| `npm run build` | 打包到 `dist/` |
| `npm run preview` | 本機預覽打包結果 |

登入頁在 `#/login`。目前登入只會寫入 Cookie `COOKIE_LOGIN_USERNAME`,右上角「登入者」讀取此 Cookie,**不含任何驗證**(見第 8 節)。

---

## 2. 專案結構

```
├─ index.html
├─ vite.config.js            @ 別名 = src、base = './'
├─ .env.example              環境變數範本
└─ src/
   ├─ main.js                掛載 Vue、Element Plus(zh-tw)、Router
   ├─ App.vue                側邊選單 + 多頁籤殼層
   ├─ router.js              menus:選單即路由的唯一來源
   ├─ styles.css             主題色變數(--c-primary 等)
   ├─ utils.js               getCookie / setCookie
   ├─ api/
   │  └─ itRequestApi.js     axios 實例 + 攔截器 + 各支 API
   ├─ components/
   │  ├─ TabPane.vue         依路徑動態渲染頁面,各頁籤保留狀態
   │  └─ BaseChart.vue       ECharts 包裝元件(自動 resize、銷毀)
   ├─ constants/
   │  └─ itRequest.js        狀態碼、統計欄位對照
   ├─ mock/
   │  └─ dashboard.js        儀表板範例資料
   └─ views/
      ├─ Home.vue            首頁
      ├─ Dashboard.vue       儀表板(KPI + 圖表 + 最近需求單)
      ├─ Login.vue           登入頁(無側邊欄)
      ├─ ITRequestPage.vue   範例業務頁(4 個功能分頁)
      └─ AnalysisView.vue    尚未實作頁面的預設占位
```

### 運作方式

- **選單即路由**:`router.js` 的 `menus` 陣列同時產生側邊選單與路由。項目若有 `group` 欄位,會變成可收合的選單群組。
- **多頁籤**:`App.vue` 每開啟一個頁面就新增一個頁籤,各頁籤以 `v-show` 切換,所以切換頁籤時表單內容與捲動位置都會保留。
- **無側邊欄頁面**:路由 `meta.noLayout: true`(例如 `/login`)時,`App.vue` 只渲染 `<router-view>`。
- **API 攔截器**:`itRequestApi.js` 的回應攔截器會把後端回傳 `Success === 'N'` 視為失敗並丟出 `Error`(訊息取自 `ErrorMessage` / `Message`),頁面只需 `try/catch` 顯示 `err.message`。

---

## 3. 新增一個頁面(三步驟)

以「客戶管理」為例:

**① 建立頁面** `src/views/CustomerPage.vue`

```vue
<template>
  <div>
    <el-button type="primary" @click="load">查詢</el-button>
    <el-table :data="rows" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { customerApi } from '@/api/customerApi'

const rows = ref([])
async function load() {
  rows.value = (await customerApi.list()).rows || []
}
</script>
```

**② 封裝 API** `src/api/customerApi.js`(沿用同樣的攔截器寫法)

```js
import axios from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
  withCredentials: true
})
client.interceptors.response.use((r) => {
  const res = r.data
  if (res && res.Success === 'N') return Promise.reject(new Error(res.ErrorMessage || '作業失敗'))
  return res
})

export const customerApi = {
  list: () => client.post('/getCustomer', {})
}
```

> 多個頁面共用同一後端時,建議把 `axios.create` 與攔截器抽到 `src/api/http.js`,各 API 檔只 `import` 該實例。

**③ 加入選單** `src/router.js`

```js
export const menus = [
  { path: '/', title: '首頁', component: () => import('./views/Home.vue') },
  { path: '/customer', title: '客戶管理', component: () => import('./views/CustomerPage.vue') }
]
```

存檔後側邊選單與路由即生效。

### 選單分組

```js
{ group: '基礎資料', path: '/customer', title: '客戶管理', component: () => import('./views/CustomerPage.vue') },
{ path: '/product', title: '商品管理', component: () => import('./views/ProductPage.vue') }
```

帶 `group` 的項目會開啟一個群組,其後**沒有 `group` 的項目**會歸入同一群組,直到下一個帶 `group` 的項目為止。

---

## 4. 客製化清單(每個案子都要檢查)

| 項目 | 位置 | 做法 |
|---|---|---|
| API 位址 | `.env.local` | 設定 `VITE_API_BASE`;未設定時使用程式內的預設值(內網測試機) |
| 品牌色 | `src/styles.css` | 修改 `--c-primary`、`--c-primary-dark`、`--c-bg` |
| 系統名稱 | `index.html`、`App.vue` 的 `.brand` | 改標題與側邊欄左上文字 |
| 側邊選單 | `src/router.js` | 增減 `menus` 項目 |
| 登入驗證 | `views/Login.vue`、`utils.js` | 改接客戶登入 API,並補路由守衛 |
| 部署路徑 | `vite.config.js` | `base` 預設 `'./'`,可放在任何子路徑 |
| Element Plus 語系 | `main.js` | 預設 `zh-tw`,可改換語系檔 |

### 環境變數

Vite 只會把 `VITE_` 開頭的變數注入前端。

| 檔案 | 用途 |
|---|---|
| `.env.local` | 個人開發設定,已加入 `.gitignore` |
| `.env.production` | 正式打包時的設定 |

---

## 5. 儀表板:Dashboard

選單「儀表板」(`/dashboard`),只使用既有 API,不需後端新增介面:

| 區塊 | 資料來源 |
|---|---|
| KPI:需求總數、POS 相關、其他維護 | `getStatistic`(依所選月份區間) |
| 硬體 / 軟體 / 其他占比、各維護類別件數 | `getStatistic`,以欄位前綴 `iMtn_h_` / `iMtn_s_` / `iMtn_o_` 分組 |
| KPI:退回件數、單據狀態分布、最近需求單 | `getITRequest`(取前 200 筆) |

- **月份區間**:右上角選擇起訖月份,送出 `sale_s_date` / `sale_e_date`(格式 `YYYY-MM`);不選則由後端決定預設期間。
- **注意**:狀態分布與退回件數來自需求單清單,**不受月份區間影響**,且最多取前 200 筆(畫面下方會註明實際筆數)。需求單量大時,建議後端新增依狀態彙總的 API。
- **範例資料**:API 載入失敗時,錯誤提示內有「改用範例資料預覽」按鈕,資料放在 `src/mock/dashboard.js`,可用於離線展示。
- **新增圖表**:在 `Dashboard.vue` 加一個 `computed` 的 ECharts option,再用 `<BaseChart :option="..." />` 顯示。`BaseChart` 已註冊長條圖與圓餅圖;要用折線圖等其他類型,到 `BaseChart.vue` 的 `echarts.use([...])` 加入對應圖表。
- **欄位對照**:狀態碼與統計欄位名稱集中在 `src/constants/itRequest.js`,後端欄位不同時只需改這裡。

---

## 6. 範例業務頁:ITRequestPage

| 分頁 | 功能 | 對應 API |
|---|---|---|
| 需求單查詢與簽核 | 關鍵字 + 狀態篩選、分頁、明細、核准 / 退回、IT 備註與附件 | `getITRequest`、`getITRequestByNo`、`doApprove`、`doReturn`、`saveITMemo` |
| 新增 / 重送需求單 | 新建、主管退回後重送、IT 退回後重送、附件上傳 | `getEmployeeByLoginID`、`saveITRequest`、`uploadImage` |
| 需求統計總覽 | 依年月區間統計 POS 與各類維護件數 | `getStatistic` |
| 通知信箱設定 | IT 一階、二階、收單通知信箱 | `getITMail`、`saveITMail` |

單據狀態碼:`1` 主管確認中 · `2` 審核1 · `3` 審核2 · `4` 審核完成 · `5` 執行中 · `6` 已結案 · `7` 主管退回 · `8` / `9` IT 退回 · `A` 維護備註。

> 若新專案不需要此業務,刪除 `views/ITRequestPage.vue`、`api/itRequestApi.js`,並移除 `router.js` 中對應的 `menus` 項目即可。

---

## 7. 部署

```bash
npm run build
```

`dist/` 是純靜態檔案。因為使用 Hash 路由(`#/path`)且 `base: './'`,可直接放進 Nginx、IIS、Tomcat 的 `webapps` 或任何子路徑,**不需要**額外設定 history fallback。

---

## 8. 交付前注意事項

1. **CORS 與憑證**:API 使用 `withCredentials: true`。後端必須回應明確的 `Access-Control-Allow-Origin`(不能是 `*`)並設定 `Access-Control-Allow-Credentials: true`。開發時若後端無法調整,可在 `vite.config.js` 加 proxy:

   ```js
   server: {
     proxy: {
       '/api': {
         target: 'http://192.168.5.70:8085',
         changeOrigin: true,
         rewrite: (p) => p.replace(/^\/api/, '')
       }
     }
   }
   ```

   並把 `.env.local` 設為 `VITE_API_BASE=/api/Report/rest/ITRequest`。
2. **登入驗證**:目前 `Login.vue` 只寫入 Cookie,任何人輸入帳號都能進入。正式案必須改接後端驗證,並在 `router.js` 加上 `beforeEach` 守衛。
3. **預設 API 位址**:程式內的預設值指向內網測試機,交付前確認 `.env.production` 已設定客戶的正式位址。
4. **附件上傳**:上傳端點為 `/uploadImage`(申請端)與 `/uploadImage1`(IT 端),後端需回傳 `FileName` 欄位,頁面才會自動填入檔名。
5. **前端驗證有限**:表單僅有基本 `required` 檢查,實際欄位規則仍以後端驗證為準。

---

## 9. 創新擴充想法

依投入成本與對接案效率的幫助排序。

### 立即可做(約 1 週)

- **腳手架化**:把本專案放上 Git 並標記為 Template repository,或用 `degit user/repo new-project` 一行複製新案子。
- **共用 http 實例**:抽出 `src/api/http.js`,所有 API 檔共用攔截器、逾時與錯誤提示。
- **路由守衛 + 登入**:加上 `beforeEach`,未登入導向 `/login`;Cookie 改由後端以 HttpOnly 簽發。
- **多客戶換膚**:把色票放在 `styles.css` 的 CSS 變數,並覆寫 Element Plus 的 `--el-color-primary`,一份程式碼以不同色票交付多個客戶。

### 一個月內

- **設定驅動頁面產生器**:以 JSON 描述欄位(名稱、型別、必填、選項),自動產生查詢條件、表格與編輯表單。標準的 CRUD 頁面可縮短為只寫設定。
- **Mock 離線 Demo**:用 MSW 或簡易 mock server 回傳假資料,沒有後端也能向客戶展示完整流程,也方便前後端並行開發。
- **儀表板進階**:基礎儀表板已內建。可再加入月度趨勢折線圖與「逾期預警」(期望完成日 vs 目前進度),需要後端提供依月份彙總的資料。

### 一季內

- **簽核流程設定化**:目前狀態碼 1~9 的流轉寫在後端與頁面判斷中。可定義成狀態機設定(狀態、可執行動作、下一狀態、可操作角色),前端依設定顯示按鈕與進度時間軸。
- **AI 輔助分類**:依需求簡述自動建議統計類別(POS、網路、電源、個人電腦等),並推薦相似的歷史單,減少 IT 人工歸類。
- **手機簽核 + 推播**:做成 PWA,主管收到 Teams / Email 通知後一鍵核准或退回。

---

## 10. 常見問題

**頁面開得起來,但清單顯示請求錯誤?**
後端不可達或被 CORS 擋下。先用瀏覽器開發者工具的 Network 分頁確認狀態碼,再參考第 8 節。

**新增的選單點了沒反應?**
檢查 `component` 路徑是否正確,以及頁面檔名大小寫(Linux 區分大小寫)。

**打包後檔案很大(主套件 > 500 KB)?**
Element Plus 目前是整包引入,另有 ECharts(儀表板頁面獨立分塊,首次進入才載入)。若要縮小體積,可改用 `unplugin-vue-components` + `unplugin-auto-import` 做按需載入。

**頁籤關閉後再開,狀態不見了?**
這是預期行為:關閉頁籤會銷毀該頁面,重新開啟即為新實例。
