import { defHttp } from '@/utils/http/axios'

// 查询API使用记录列表
export function getRecordPage(params) {
  return defHttp.get({ url: '/ai/record/page', params })
}

// 查询API使用记录详情
export function getRecord(id: number) {
  return defHttp.get({ url: `/ai/record/get?id=${id}` })
}

// 新增API使用记录
export function createRecord(data) {
  return defHttp.post({ url: '/ai/record/create', data })
}

// 修改API使用记录
export function updateRecord(data) {
  return defHttp.put({ url: '/ai/record/update', data })
}

// 删除API使用记录
export function deleteRecord(id: number) {
  return defHttp.delete({ url: `/ai/record/delete?id=${id}` })
}

// 导出API使用记录 Excel
export function exportRecord(params) {
  return defHttp.download({ url: '/ai/record/export-excel', params }, 'API使用记录.xls')
}