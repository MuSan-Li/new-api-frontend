import { defHttp } from '@/utils/http/axios'

// 查询模型分组访问权限列表
export function getModelGroupAccessPage(params) {
  return defHttp.get({ url: '/ai/model-group-access/page', params })
}

// 查询模型分组访问权限详情
export function getModelGroupAccess(id: number) {
  return defHttp.get({ url: `/ai/model-group-access/get?id=${id}` })
}

// 新增模型分组访问权限
export function createModelGroupAccess(data) {
  return defHttp.post({ url: '/ai/model-group-access/create', data })
}

// 修改模型分组访问权限
export function updateModelGroupAccess(data) {
  return defHttp.put({ url: '/ai/model-group-access/update', data })
}

// 删除模型分组访问权限
export function deleteModelGroupAccess(id: number) {
  return defHttp.delete({ url: `/ai/model-group-access/delete?id=${id}` })
}

// 导出模型分组访问权限 Excel
export function exportModelGroupAccess(params) {
  return defHttp.download({ url: '/ai/model-group-access/export-excel', params }, '模型分组访问权限.xls')
}
