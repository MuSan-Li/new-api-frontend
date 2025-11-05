import type { BasicColumn, FormSchema } from '@/components/Table'
import { useRender } from '@/components/Table'

export const columns: BasicColumn[] = [
  {
    title: '主键',
    dataIndex: 'id',
    width: 160,
  },
  {
    title: '用户ID',
    dataIndex: 'userId',
    width: 160,
  },
  {
    title: '用户名称',
    dataIndex: 'userName',
    width: 160,
  },
  {
    title: '令牌ID',
    dataIndex: 'tokenId',
    width: 160,
  },
  {
    title: '令牌名称',
    dataIndex: 'tokenName',
    width: 160,
  },
  {
    title: '渠道ID',
    dataIndex: 'channelId',
    width: 160,
  },
  {
    title: '渠道名称',
    dataIndex: 'channelName',
    width: 160,
  },
  {
    title: '模型ID',
    dataIndex: 'modelId',
    width: 160,
  },
  {
    title: '模型名称',
    dataIndex: 'modelName',
    width: 160,
  },
  {
    title: '分组ID',
    dataIndex: 'groupId',
    width: 160,
  },
  {
    title: '分组名称',
    dataIndex: 'groupName',
    width: 160,
  },
  {
    title: '提示tokens',
    dataIndex: 'promptTokens',
    width: 160,
  },
  {
    title: '补全tokens',
    dataIndex: 'completionTokens',
    width: 160,
  },
  {
    title: '总tokens',
    dataIndex: 'totalTokens',
    width: 160,
  },
  {
    title: '费用',
    dataIndex: 'cost',
    width: 160,
  },
  {
    title: '请求耗时（毫秒）',
    dataIndex: 'usedTime',
    width: 160,
  },
  {
    title: '请求IP',
    dataIndex: 'requestIp',
    width: 160,
  },
  {
    title: '请求时间',
    dataIndex: 'requestTime',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDate(text)
    },
  },
  {
    title: '其他信息',
    dataIndex: 'otherInfo',
    width: 160,
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDate(text)
    },
  },
]

export const searchFormSchema: FormSchema[] = [
  {
    label: '用户ID',
    field: 'userId',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '用户名称',
    field: 'userName',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '令牌ID',
    field: 'tokenId',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '令牌名称',
    field: 'tokenName',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '渠道ID',
    field: 'channelId',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '渠道名称',
    field: 'channelName',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '模型ID',
    field: 'modelId',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '模型名称',
    field: 'modelName',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '分组ID',
    field: 'groupId',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '分组名称',
    field: 'groupName',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '提示tokens',
    field: 'promptTokens',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '补全tokens',
    field: 'completionTokens',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '总tokens',
    field: 'totalTokens',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '费用',
    field: 'cost',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '请求耗时（毫秒）',
    field: 'usedTime',
    component: 'RangePicker',
    colProps: { span: 8 },
  },
  {
    label: '请求IP',
    field: 'requestIp',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '请求时间',
    field: 'requestTime',
    component: 'RangePicker',
    colProps: { span: 8 },
  },
  {
    label: '其他信息',
    field: 'otherInfo',
    component: 'Input',
    colProps: { span: 8 },
  },
  {
    label: '创建时间',
    field: 'createTime',
    component: 'RangePicker',
    colProps: { span: 8 },
  },
]

export const createFormSchema: FormSchema[] = [
  {
    label: '编号',
    field: 'id',
    show: false,
    component: 'Input',
  },
  {
    label: '用户ID',
    field: 'userId',
    required: true,
    component: 'Input',
  },
  {
    label: '用户名称',
    field: 'userName',
    required: true,
    component: 'Input',
  },
  {
    label: '令牌ID',
    field: 'tokenId',
    required: true,
    component: 'Input',
  },
  {
    label: '令牌名称',
    field: 'tokenName',
    required: true,
    component: 'Input',
  },
  {
    label: '渠道ID',
    field: 'channelId',
    required: true,
    component: 'Input',
  },
  {
    label: '渠道名称',
    field: 'channelName',
    required: true,
    component: 'Input',
  },
  {
    label: '模型ID',
    field: 'modelId',
    required: true,
    component: 'Input',
  },
  {
    label: '模型名称',
    field: 'modelName',
    required: true,
    component: 'Input',
  },
  {
    label: '分组ID',
    field: 'groupId',
    required: true,
    component: 'Input',
  },
  {
    label: '分组名称',
    field: 'groupName',
    required: true,
    component: 'Input',
  },
  {
    label: '提示tokens',
    field: 'promptTokens',
    required: true,
    component: 'Input',
  },
  {
    label: '补全tokens',
    field: 'completionTokens',
    required: true,
    component: 'Input',
  },
  {
    label: '总tokens',
    field: 'totalTokens',
    required: true,
    component: 'Input',
  },
  {
    label: '费用',
    field: 'cost',
    required: true,
    component: 'Input',
  },
  {
    label: '请求耗时（毫秒）',
    field: 'usedTime',
    required: true,
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    },
  },
  {
    label: '请求IP',
    field: 'requestIp',
    component: 'Input',
  },
  {
    label: '请求时间',
    field: 'requestTime',
    required: true,
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    },
  },
  {
    label: '其他信息',
    field: 'otherInfo',
    component: 'Input',
  },
]

export const updateFormSchema: FormSchema[] = [
  {
    label: '编号',
    field: 'id',
    show: false,
    component: 'Input',
  },
  {
    label: '用户ID',
    field: 'userId',
    required: true,
    component: 'Input',
  },
  {
    label: '用户名称',
    field: 'userName',
    required: true,
    component: 'Input',
  },
  {
    label: '令牌ID',
    field: 'tokenId',
    required: true,
    component: 'Input',
  },
  {
    label: '令牌名称',
    field: 'tokenName',
    required: true,
    component: 'Input',
  },
  {
    label: '渠道ID',
    field: 'channelId',
    required: true,
    component: 'Input',
  },
  {
    label: '渠道名称',
    field: 'channelName',
    required: true,
    component: 'Input',
  },
  {
    label: '模型ID',
    field: 'modelId',
    required: true,
    component: 'Input',
  },
  {
    label: '模型名称',
    field: 'modelName',
    required: true,
    component: 'Input',
  },
  {
    label: '分组ID',
    field: 'groupId',
    required: true,
    component: 'Input',
  },
  {
    label: '分组名称',
    field: 'groupName',
    required: true,
    component: 'Input',
  },
  {
    label: '提示tokens',
    field: 'promptTokens',
    required: true,
    component: 'Input',
  },
  {
    label: '补全tokens',
    field: 'completionTokens',
    required: true,
    component: 'Input',
  },
  {
    label: '总tokens',
    field: 'totalTokens',
    required: true,
    component: 'Input',
  },
  {
    label: '费用',
    field: 'cost',
    required: true,
    component: 'Input',
  },
  {
    label: '请求耗时（毫秒）',
    field: 'usedTime',
    required: true,
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    },
  },
  {
    label: '请求IP',
    field: 'requestIp',
    component: 'Input',
  },
  {
    label: '请求时间',
    field: 'requestTime',
    required: true,
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    },
  },
  {
    label: '其他信息',
    field: 'otherInfo',
    component: 'Input',
  },
]
