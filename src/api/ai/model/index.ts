import { defHttp } from '@/utils/http/axios'

// 查询模型列表
export function getModelPage(params) {
  return defHttp.get({ url: '/ai/model/page', params })
}

// 查询模型详情
export function getModel(id: number) {
  return defHttp.get({ url: `/ai/model/get?id=${id}` })
}

// 新增模型
export function createModel(data) {
  return defHttp.post({ url: '/ai/model/create', data })
}

// 修改模型
export function updateModel(data) {
  return defHttp.put({ url: '/ai/model/update', data })
}

// 删除模型
export function deleteModel(id: number) {
  return defHttp.delete({ url: `/ai/model/delete?id=${id}` })
}

// 导出模型 Excel
export function exportModel(params) {
  return defHttp.download({ url: '/ai/model/export-excel', params }, '模型.xls')
}
