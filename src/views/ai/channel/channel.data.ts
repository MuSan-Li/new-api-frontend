import type {BasicColumn, FormSchema} from '@/components/Table'
import {useRender} from '@/components/Table'
import {DICT_TYPE, getDictOptions} from '@/utils/dict'

export const columns: BasicColumn[] = [
  {
    title: '主键',
    dataIndex: 'id',
    width: 160
  },
  {
    title: '渠道类型',
    dataIndex: 'type',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDict(text, DICT_TYPE.PLATFORM_TYPE)
    }
  },
  {
    title: 'API密钥',
    dataIndex: 'apiKey',
    width: 160
  },
  {
    title: '组织ID',
    dataIndex: 'openAiOrganization',
    width: 160
  },
  {
    title: '是否启用',
    dataIndex: 'status',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDict(text, DICT_TYPE.INTEGER_TYPE)
    }
  },
  {
    title: '渠道名称',
    dataIndex: 'name',
    width: 160
  },
  {
    title: '权重',
    dataIndex: 'weight',
    width: 160
  },
  {
    title: '测试时间',
    dataIndex: 'testTime',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDate(text)
    }
  },
  {
    title: '响应时间（毫秒）',
    dataIndex: 'responseTime',
    width: 160
  },
  {
    title: '基础URL',
    dataIndex: 'baseUrl',
    width: 160
  },
  {
    title: '其他配置',
    dataIndex: 'other',
    width: 160
  },
  {
    title: '余额',
    dataIndex: 'balance',
    width: 160
  },
  {
    title: '余额更新时间',
    dataIndex: 'balanceUpdatedTime',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDate(text)
    }
  },
  {
    title: '支持的模型列表',
    dataIndex: 'models',
    width: 160
  },
  {
    title: '分组',
    dataIndex: 'channelGroup',
    width: 160
  },
  {
    title: '已使用配额',
    dataIndex: 'usedQuota',
    width: 160
  },
  {
    title: '模型映射',
    dataIndex: 'modelMapping',
    width: 160
  },
  {
    title: '状态码映射',
    dataIndex: 'statusCodeMapping',
    width: 160
  },
  {
    title: '优先级',
    dataIndex: 'priority',
    width: 160
  },
  {
    title: '是否自动禁用',
    dataIndex: 'autoBan',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDict(text, DICT_TYPE.INTEGER_TYPE)
    }
  },
  {
    title: '其他信息',
    dataIndex: 'otherInfo',
    width: 160
  },
  {
    title: '标签',
    dataIndex: 'tag',
    width: 160
  },
  {
    title: '设置',
    dataIndex: 'setting',
    width: 160
  },
  {
    title: '参数覆盖',
    dataIndex: 'paramOverride',
    width: 160
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDate(text)
    }
  },
]

export const searchFormSchema: FormSchema[] = [
  {
    label: '渠道类型',
    field: 'type',
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.PLATFORM_TYPE, 'string'),
    },
    colProps: { span: 8 }
  },
  {
    label: 'API密钥',
    field: 'apiKey',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '组织ID',
    field: 'openAiOrganization',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '是否启用',
    field: 'status',
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    },
    colProps: { span: 8 }
  },
  {
    label: '渠道名称',
    field: 'name',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '权重',
    field: 'weight',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '测试时间',
    field: 'testTime',
    component: 'RangePicker',
    colProps: { span: 8 }
  },
  {
    label: '响应时间（毫秒）',
    field: 'responseTime',
    component: 'RangePicker',
    colProps: { span: 8 }
  },
  {
    label: '基础URL',
    field: 'baseUrl',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '其他配置',
    field: 'other',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '余额',
    field: 'balance',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '余额更新时间',
    field: 'balanceUpdatedTime',
    component: 'RangePicker',
    colProps: { span: 8 }
  },
  {
    label: '支持的模型列表',
    field: 'models',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '分组',
    field: 'channelGroup',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '已使用配额',
    field: 'usedQuota',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '模型映射',
    field: 'modelMapping',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '状态码映射',
    field: 'statusCodeMapping',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '优先级',
    field: 'priority',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '是否自动禁用',
    field: 'autoBan',
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    },
    colProps: { span: 8 }
  },
  {
    label: '其他信息',
    field: 'otherInfo',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '标签',
    field: 'tag',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '设置',
    field: 'setting',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '参数覆盖',
    field: 'paramOverride',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '创建时间',
    field: 'createTime',
    component: 'RangePicker',
    colProps: { span: 8 }
  },
]

export const createFormSchema: FormSchema[] = [
  {
    label: '编号',
    field: 'id',
    show: false,
    component: 'Input'
  },
  {
    label: '渠道类型',
    field: 'type',
    required: true,
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.PLATFORM_TYPE, 'string'),
    }
  },
  {
    label: 'API密钥',
    field: 'apiKey',
    required: true,
    component: 'Input'
  },
  {
    label: '组织ID',
    field: 'openAiOrganization',
    component: 'Input'
  },
  {
    label: '是否启用',
    field: 'status',
    required: true,
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    }
  },
  {
    label: '渠道名称',
    field: 'name',
    required: true,
    component: 'Input'
  },
  {
    label: '权重',
    field: 'weight',
    component: 'Input'
  },
  {
    label: '测试时间',
    field: 'testTime',
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    }
  },
  {
    label: '响应时间（毫秒）',
    field: 'responseTime',
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    }
  },
  {
    label: '基础URL',
    field: 'baseUrl',
    component: 'Input'
  },
  {
    label: '其他配置',
    field: 'other',
    component: 'Input'
  },
  {
    label: '余额',
    field: 'balance',
    component: 'Input'
  },
  {
    label: '余额更新时间',
    field: 'balanceUpdatedTime',
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    }
  },
  {
    label: '支持的模型列表',
    field: 'models',
    component: 'Input'
  },
  {
    label: '分组',
    field: 'channelGroup',
    component: 'Input'
  },
  {
    label: '已使用配额',
    field: 'usedQuota',
    component: 'Input'
  },
  {
    label: '模型映射',
    field: 'modelMapping',
    component: 'Input'
  },
  {
    label: '状态码映射',
    field: 'statusCodeMapping',
    component: 'Input'
  },
  {
    label: '优先级',
    field: 'priority',
    component: 'Input'
  },
  {
    label: '是否自动禁用',
    field: 'autoBan',
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    }
  },
  {
    label: '其他信息',
    field: 'otherInfo',
    component: 'Input'
  },
  {
    label: '标签',
    field: 'tag',
    component: 'Input'
  },
  {
    label: '设置',
    field: 'setting',
    component: 'Input'
  },
  {
    label: '参数覆盖',
    field: 'paramOverride',
    component: 'Input'
  },
]

export const updateFormSchema: FormSchema[] = [
  {
    label: '编号',
    field: 'id',
    show: false,
    component: 'Input'
  },
  {
    label: '渠道类型',
    field: 'type',
    required: true,
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.PLATFORM_TYPE, 'string'),
    }
  },
  {
    label: 'API密钥',
    field: 'apiKey',
    required: true,
    component: 'Input'
  },
  {
    label: '组织ID',
    field: 'openAiOrganization',
    component: 'Input'
  },
  {
    label: '是否启用',
    field: 'status',
    required: true,
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    }
  },
  {
    label: '渠道名称',
    field: 'name',
    required: true,
    component: 'Input'
  },
  {
    label: '权重',
    field: 'weight',
    component: 'Input'
  },
  {
    label: '测试时间',
    field: 'testTime',
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    }
  },
  {
    label: '响应时间（毫秒）',
    field: 'responseTime',
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    }
  },
  {
    label: '基础URL',
    field: 'baseUrl',
    component: 'Input'
  },
  {
    label: '其他配置',
    field: 'other',
    component: 'Input'
  },
  {
    label: '余额',
    field: 'balance',
    component: 'Input'
  },
  {
    label: '余额更新时间',
    field: 'balanceUpdatedTime',
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    }
  },
  {
    label: '支持的模型列表',
    field: 'models',
    component: 'Input'
  },
  {
    label: '分组',
    field: 'channelGroup',
    component: 'Input'
  },
  {
    label: '已使用配额',
    field: 'usedQuota',
    component: 'Input'
  },
  {
    label: '模型映射',
    field: 'modelMapping',
    component: 'Input'
  },
  {
    label: '状态码映射',
    field: 'statusCodeMapping',
    component: 'Input'
  },
  {
    label: '优先级',
    field: 'priority',
    component: 'Input'
  },
  {
    label: '是否自动禁用',
    field: 'autoBan',
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    }
  },
  {
    label: '其他信息',
    field: 'otherInfo',
    component: 'Input'
  },
  {
    label: '标签',
    field: 'tag',
    component: 'Input'
  },
  {
    label: '设置',
    field: 'setting',
    component: 'Input'
  },
  {
    label: '参数覆盖',
    field: 'paramOverride',
    component: 'Input'
  },
]
