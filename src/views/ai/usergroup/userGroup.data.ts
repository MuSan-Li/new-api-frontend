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
    title: '分组名称',
    dataIndex: 'name',
    width: 160
  },
  {
    title: '分组倍率',
    dataIndex: 'groupRate',
    width: 160
  },
  {
    title: '是否用户可自选',
    dataIndex: 'isSelfSelectable',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDict(text, DICT_TYPE.INTEGER_TYPE)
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
    label: '分组名称',
    field: 'name',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '分组倍率',
    field: 'groupRate',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '是否用户可自选',
    field: 'isSelfSelectable',
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
    },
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
    label: '分组名称',
    field: 'name',
    required: true,
    component: 'Input'
  },
  {
    label: '分组倍率',
    field: 'groupRate',
    required: true,
    component: 'Input'
  },
  {
    label: '是否用户可自选',
    field: 'isSelfSelectable',
    required: true,
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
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
    label: '分组名称',
    field: 'name',
    required: true,
    component: 'Input'
  },
  {
    label: '分组倍率',
    field: 'groupRate',
    required: true,
    component: 'Input'
  },
  {
    label: '是否用户可自选',
    field: 'isSelfSelectable',
    required: true,
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INTEGER_TYPE, 'number'),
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
    label: '备注',
    field: 'remark',
    component: 'Input'
  },
]
