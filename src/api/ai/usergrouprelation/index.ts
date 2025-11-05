import { defHttp } from '@/utils/http/axios'

// 查询用户分组关联列表
export function getUserGroupRelationPage(params) {
  return defHttp.get({ url: '/ai/user-group-relation/page', params })
}

// 查询用户分组关联详情
export function getUserGroupRelation(id: number) {
  return defHttp.get({ url: `/ai/user-group-relation/get?id=${id}` })
}

// 新增用户分组关联
export function createUserGroupRelation(data) {
  return defHttp.post({ url: '/ai/user-group-relation/create', data })
}

// 修改用户分组关联
export function updateUserGroupRelation(data) {
  return defHttp.put({ url: '/ai/user-group-relation/update', data })
}

// 删除用户分组关联
export function deleteUserGroupRelation(id: number) {
  return defHttp.delete({ url: `/ai/user-group-relation/delete?id=${id}` })
}

// 导出用户分组关联 Excel
export function exportUserGroupRelation(params) {
  return defHttp.download({ url: '/ai/user-group-relation/export-excel', params }, '用户分组关联.xls')
}
