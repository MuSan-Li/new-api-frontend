import { defHttp } from '@/utils/http/axios'

// 查询用户分组列表
export function getUserGroupPage(params) {
  return defHttp.get({ url: '/ai/user-group/page', params })
}

// 查询用户分组详情
export function getUserGroup(id: number) {
  return defHttp.get({ url: `/ai/user-group/get?id=${id}` })
}

// 新增用户分组
export function createUserGroup(data) {
  return defHttp.post({ url: '/ai/user-group/create', data })
}

// 修改用户分组
export function updateUserGroup(data) {
  return defHttp.put({ url: '/ai/user-group/update', data })
}

// 删除用户分组
export function deleteUserGroup(id: number) {
  return defHttp.delete({ url: `/ai/user-group/delete?id=${id}` })
}

// 导出用户分组 Excel
export function exportUserGroup(params) {
  return defHttp.download({ url: '/ai/user-group/export-excel', params }, '用户分组.xls')
}
