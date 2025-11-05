import { defHttp } from '@/utils/http/axios'

// 查询API令牌列表
export function getApiTokenPage(params) {
  return defHttp.get({ url: '/ai/api-token/page', params })
}

// 查询API令牌详情
export function getApiToken(id: number) {
  return defHttp.get({ url: `/ai/api-token/get?id=${id}` })
}

// 新增API令牌
export function createApiToken(data) {
  return defHttp.post({ url: '/ai/api-token/create', data })
}

// 修改API令牌
export function updateApiToken(data) {
  return defHttp.put({ url: '/ai/api-token/update', data })
}

// 删除API令牌
export function deleteApiToken(id: number) {
  return defHttp.delete({ url: `/ai/api-token/delete?id=${id}` })
}

// 导出API令牌 Excel
export function exportApiToken(params) {
  return defHttp.download({ url: '/ai/api-token/export-excel', params }, 'API令牌.xls')
}
