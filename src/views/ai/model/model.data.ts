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
    title: '模型名称',
    dataIndex: 'name',
    width: 160
  },
  {
    title: '模型标识',
    dataIndex: 'modelKey',
    width: 160
  },
  {
    title: '计费类型',
    dataIndex: 'billingType',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDict(text, DICT_TYPE.MODEL_FEE_TYPE)
    }
  },
  {
    title: '单位价格',
    dataIndex: 'pricePerUnit',
    width: 160
  },
  {
    title: '模型倍率',
    dataIndex: 'modelRate',
    width: 160
  },
  {
    title: '补全倍率',
    dataIndex: 'completionRate',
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
    title: '备注',
    dataIndex: 'remark',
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
    label: '模型名称',
    field: 'name',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '模型标识',
    field: 'modelKey',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '计费类型',
    field: 'billingType',
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.MODEL_FEE_TYPE, 'number'),
    },
    colProps: { span: 8 }
  },
  {
    label: '单位价格',
    field: 'pricePerUnit',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '模型倍率',
    field: 'modelRate',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '补全倍率',
    field: 'completionRate',
    component: 'Input',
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
    label: '备注',
    field: 'remark',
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
    label: '模型名称',
    field: 'name',
    required: true,
    component: 'Input'
  },
  {
    label: '模型标识',
    field: 'modelKey',
    required: true,
    component: 'Input'
  },
  {
    label: '计费类型',
    field: 'billingType',
    required: true,
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.MODEL_FEE_TYPE, 'number'),
    }
  },
  {
    label: '单位价格',
    field: 'pricePerUnit',
    component: 'Input'
  },
  {
    label: '模型倍率',
    field: 'modelRate',
    component: 'Input'
  },
  {
    label: '补全倍率',
    field: 'completionRate',
    component: 'Input'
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
    label: '备注',
    field: 'remark',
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
    label: '模型名称',
    field: 'name',
    required: true,
    component: 'Input'
  },
  {
    label: '模型标识',
    field: 'modelKey',
    required: true,
    component: 'Input'
  },
  {
    label: '计费类型',
    field: 'billingType',
    required: true,
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.MODEL_FEE_TYPE, 'number'),
    }
  },
  {
    label: '单位价格',
    field: 'pricePerUnit',
    component: 'Input'
  },
  {
    label: '模型倍率',
    field: 'modelRate',
    component: 'Input'
  },
  {
    label: '补全倍率',
    field: 'completionRate',
    component: 'Input'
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
    label: '备注',
    field: 'remark',
    component: 'Input'
  },
]
