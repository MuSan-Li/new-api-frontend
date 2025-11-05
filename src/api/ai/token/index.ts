import { defHttp } from '@/utils/http/axios'

// 查询API令牌列表
export function getTokenPage(params) {
  return defHttp.get({ url: '/ai/token/page', params })
}

// 查询API令牌详情
export function getToken(id: number) {
  return defHttp.get({ url: `/ai/token/get?id=${id}` })
}

// 新增API令牌
export function createToken(data) {
  return defHttp.post({ url: '/ai/token/create', data })
}

// 修改API令牌
export function updateToken(data) {
  return defHttp.put({ url: '/ai/token/update', data })
}

// 删除API令牌
export function deleteToken(id: number) {
  return defHttp.delete({ url: `/ai/token/delete?id=${id}` })
}

// 导出API令牌 Excel
export function exportToken(params) {
  return defHttp.download({ url: '/ai/token/export-excel', params }, 'API令牌.xls')
}