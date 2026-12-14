/** 需求單狀態碼對應名稱 */
export const STATUS_LABELS = {
  1: '主管確認中',
  2: '審核1',
  3: '審核2',
  4: '審核完成',
  5: '執行中',
  6: '已結案',
  7: '主管退回',
  8: 'IT退回',
  9: 'IT退回',
  A: '維護備註'
}

/** 視為「退回」的狀態碼 */
export const RETURNED_STATUSES = ['7', '8', '9']

/** getStatistic 回傳的明細欄位;prefix 決定所屬群組 */
export const STAT_KEYS = [
  { key: 'iMtn_h_pos', label: '硬體 POS' },
  { key: 'iMtn_h_receipt', label: '硬體發票/收據' },
  { key: 'iMtn_h_creditcard', label: '硬體刷卡機' },
  { key: 'iMtn_s_3', label: '軟體三階' },
  { key: 'iMtn_s_pos', label: '軟體 POS' },
  { key: 'iMtn_s_receipt', label: '軟體發票/收據' },
  { key: 'iMtn_s_windows', label: '軟體 Windows' },
  { key: 'iMtn_o_artificial', label: '人工作業' },
  { key: 'iMtn_o_network', label: '網路問題' },
  { key: 'iMtn_o_power', label: '電源問題' },
  { key: 'iMtn_o_pc', label: '個人電腦' },
  { key: 'iMtn_o_daily', label: '日常作業' }
]

export const STAT_GROUPS = [
  { prefix: 'iMtn_h_', label: '硬體' },
  { prefix: 'iMtn_s_', label: '軟體' },
  { prefix: 'iMtn_o_', label: '其他' }
]
