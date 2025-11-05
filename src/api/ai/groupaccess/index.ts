import { defHttp } from '@/utils/http/axios'

// 查询模型分组访问权限列表
export function getGroupAccessPage(params) {
  return defHttp.get({ url: '/ai/group-access/page', params })
}

// 查询模型分组访问权限详情
export function getGroupAccess(id: number) {
  return defHttp.get({ url: `/ai/group-access/get?id=${id}` })
}

// 新增模型分组访问权限
export function createGroupAccess(data) {
  return defHttp.post({ url: '/ai/group-access/create', data })
}

// 修改模型分组访问权限
export function updateGroupAccess(data) {
  return defHttp.put({ url: '/ai/group-access/update', data })
}

// 删除模型分组访问权限
export function deleteGroupAccess(id: number) {
  return defHttp.delete({ url: `/ai/group-access/delete?id=${id}` })
}

// 导出模型分组访问权限 Excel
export function exportGroupAccess(params) {
  return defHttp.download({ url: '/ai/group-access/export-excel', params }, '模型分组访问权限.xls')
}