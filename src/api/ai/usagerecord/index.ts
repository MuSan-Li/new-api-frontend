import { defHttp } from '@/utils/http/axios'

// 查询使用日志列表
export function getUsageRecordPage(params) {
  return defHttp.get({ url: '/ai/usage-record/page', params })
}

// 查询使用日志详情
export function getUsageRecord(id: number) {
  return defHttp.get({ url: `/ai/usage-record/get?id=${id}` })
}

// 新增使用日志
export function createUsageRecord(data) {
  return defHttp.post({ url: '/ai/usage-record/create', data })
}

// 修改使用日志
export function updateUsageRecord(data) {
  return defHttp.put({ url: '/ai/usage-record/update', data })
}

// 删除使用日志
export function deleteUsageRecord(id: number) {
  return defHttp.delete({ url: `/ai/usage-record/delete?id=${id}` })
}

// 导出使用日志 Excel
export function exportUsageRecord(params) {
  return defHttp.download({ url: '/ai/usage-record/export-excel', params }, '使用日志.xls')
}
