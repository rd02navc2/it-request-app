/** 儀表板範例資料:後端不可用時,可一鍵載入以展示畫面 */
export const mockStat = {
  iMtn_total: 128, iMtn_o: 41, iIs_pos: 57,
  iMtn_h_pos: 22, iMtn_h_receipt: 9, iMtn_h_creditcard: 6,
  iMtn_s_3: 8, iMtn_s_pos: 19, iMtn_s_receipt: 7, iMtn_s_windows: 16,
  iMtn_o_artificial: 5, iMtn_o_network: 14, iMtn_o_power: 4, iMtn_o_pc: 11, iMtn_o_daily: 7
}

const briefs = ['POS 無法開機', '發票機卡紙', '門市網路不穩', '新增報表欄位', '刷卡機連線失敗', '員工電腦更新', '收銀系統當機', '電源跳電檢查']
const names = ['王小明', '陳怡君', '林志強', '張雅婷', '黃建宏']
const statuses = ['1', '2', '3', '4', '5', '5', '6', '6', '6', '7', '8', 'A']

export const mockRequests = Array.from({ length: 36 }, (_, i) => {
  const st = statuses[i % statuses.length]
  return {
    request_no: `IT2026${String(1200 - i).padStart(4, '0')}`,
    status: st,
    apply_name: names[i % names.length],
    request_brief: briefs[i % briefs.length],
    request_date: `2026-${String(12 - (i % 6)).padStart(2, '0')}-${String(1 + (i % 27)).padStart(2, '0')}`
  }
})
