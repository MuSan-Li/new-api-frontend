import { defHttp } from '@/utils/http/axios'

// 查询渠道列表
export function getChannelPage(params) {
  return defHttp.get({ url: '/ai/channel/page', params })
}

// 查询渠道详情
export function getChannel(id: number) {
  return defHttp.get({ url: `/ai/channel/get?id=${id}` })
}

// 新增渠道
export function createChannel(data) {
  return defHttp.post({ url: '/ai/channel/create', data })
}

// 修改渠道
export function updateChannel(data) {
  return defHttp.put({ url: '/ai/channel/update', data })
}

// 删除渠道
export function deleteChannel(id: number) {
  return defHttp.delete({ url: `/ai/channel/delete?id=${id}` })
}

// 导出渠道 Excel
export function exportChannel(params) {
  return defHttp.download({ url: '/ai/channel/export-excel', params }, '渠道.xls')
}
