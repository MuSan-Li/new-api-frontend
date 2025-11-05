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
    title: '用户ID',
    dataIndex: 'userId',
    width: 160
  },
  {
    title: '令牌',
    dataIndex: 'token',
    width: 160
  },
  {
    title: '令牌名称',
    dataIndex: 'name',
    width: 160
  },
  {
    title: '分组ID',
    dataIndex: 'groupId',
    width: 160
  },
  {
    title: '允许使用的模型',
    dataIndex: 'allowedModels',
    width: 160
  },
  {
    title: '过期时间',
    dataIndex: 'expiresAt',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDate(text)
    }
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
    title: '创建时间',
    dataIndex: 'createTime',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDate(text)
    }
  },
  {
    title: '令牌使用额度限制',
    dataIndex: 'quotaLimit',
    width: 160
  },
  {
    title: '是否无限额度',
    dataIndex: 'isUnlimited',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDict(text, DICT_TYPE.INTEGER_TYPE)
    }
  },
  {
    title: '已使用额度',
    dataIndex: 'usedQuota',
    width: 160
  },
  {
    title: '令牌总额度',
    dataIndex: 'totalQuota',
    width: 160
  },
]

export const searchFormSchema: FormSchema[] = [
  {
    label: '用户ID',
    field: 'userId',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '令牌',
    field: 'token',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '令牌名称',
    field: 'name',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '分组ID',
    field: 'groupId',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '允许使用的模型',
    field: 'allowedModels',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '过期时间',
    field: 'expiresAt',
    component: 'RangePicker',
    colProps: { span: 8 }
  },
  {
    label: '是否启用',
    field: 'status',
    component: 'RadioButtonGroup',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    },
    colProps: { span: 8 }
  },
  {
    label: '创建时间',
    field: 'createTime',
    component: 'RangePicker',
    colProps: { span: 8 }
  },
  {
    label: '令牌使用额度限制',
    field: 'quotaLimit',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '是否无限额度',
    field: 'isUnlimited',
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    },
    colProps: { span: 8 }
  },
  {
    label: '已使用额度',
    field: 'usedQuota',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '令牌总额度',
    field: 'totalQuota',
    component: 'Input',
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
    label: '用户ID',
    field: 'userId',
    required: true,
    component: 'Input'
  },
  {
    label: '令牌',
    field: 'token',
    required: true,
    component: 'Input'
  },
  {
    label: '令牌名称',
    field: 'name',
    required: true,
    component: 'Input'
  },
  {
    label: '分组ID',
    field: 'groupId',
    required: true,
    component: 'Input'
  },
  {
    label: '允许使用的模型',
    field: 'allowedModels',
    component: 'Input'
  },
  {
    label: '过期时间',
    field: 'expiresAt',
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    }
  },
  {
    label: '是否启用',
    field: 'status',
    required: true,
    component: 'RadioButtonGroup',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    }
  },
  {
    label: '令牌使用额度限制',
    field: 'quotaLimit',
    component: 'Input'
  },
  {
    label: '是否无限额度',
    field: 'isUnlimited',
    required: true,
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    }
  },
  {
    label: '已使用额度',
    field: 'usedQuota',
    required: true,
    component: 'Input'
  },
  {
    label: '令牌总额度',
    field: 'totalQuota',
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
    label: '用户ID',
    field: 'userId',
    required: true,
    component: 'Input'
  },
  {
    label: '令牌',
    field: 'token',
    required: true,
    component: 'Input'
  },
  {
    label: '令牌名称',
    field: 'name',
    required: true,
    component: 'Input'
  },
  {
    label: '分组ID',
    field: 'groupId',
    required: true,
    component: 'Input'
  },
  {
    label: '允许使用的模型',
    field: 'allowedModels',
    component: 'Input'
  },
  {
    label: '过期时间',
    field: 'expiresAt',
    component: 'DatePicker',
    componentProps: {
      showTime: true,
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
    }
  },
  {
    label: '是否启用',
    field: 'status',
    required: true,
    component: 'RadioButtonGroup',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    }
  },
  {
    label: '令牌使用额度限制',
    field: 'quotaLimit',
    component: 'Input'
  },
  {
    label: '是否无限额度',
    field: 'isUnlimited',
    required: true,
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    }
  },
  {
    label: '已使用额度',
    field: 'usedQuota',
    required: true,
    component: 'Input'
  },
  {
    label: '令牌总额度',
    field: 'totalQuota',
    component: 'Input'
  },
]
