import { defHttp } from '@/utils/http/axios'

// 查询参数配置列表
export function getCommonConfigPage(params) {
  return defHttp.get({ url: '/ai/common-config/page', params })
}

// 查询参数配置详情
export function getCommonConfig(id: number) {
  return defHttp.get({ url: `/ai/common-config/get?id=${id}` })
}

// 新增参数配置
export function createCommonConfig(data) {
  return defHttp.post({ url: '/ai/common-config/create', data })
}

// 修改参数配置
export function updateCommonConfig(data) {
  return defHttp.put({ url: '/ai/common-config/update', data })
}

// 删除参数配置
export function deleteCommonConfig(id: number) {
  return defHttp.delete({ url: `/ai/common-config/delete?id=${id}` })
}

// 导出参数配置 Excel
export function exportCommonConfig(params) {
  return defHttp.download({ url: '/ai/common-config/export-excel', params }, '参数配置.xls')
}