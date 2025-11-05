import type {BasicColumn, FormSchema} from '@/components/Table'
import {useRender} from '@/components/Table'
import {DICT_TYPE, getDictOptions} from '@/utils/dict'

export const columns: BasicColumn[] = [
  {
    title: '参数主键',
    dataIndex: 'id',
    width: 160
  },
  {
    title: '参数分组',
    dataIndex: 'category',
    width: 160
  },
  {
    title: '分组名称',
    dataIndex: 'categoryName',
    width: 160
  },
  {
    title: '参数类型',
    dataIndex: 'type',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDict(text, DICT_TYPE.INFRA_CONFIG_TYPE)
    }
  },
  {
    title: '参数名称',
    dataIndex: 'name',
    width: 160
  },
  {
    title: '参数键名',
    dataIndex: 'configKey',
    width: 160
  },
  {
    title: '参数键值',
    dataIndex: 'value',
    width: 160
  },
  {
    title: '是否可见',
    dataIndex: 'visible',
    width: 180,
    customRender: ({ text }) => {
      return useRender.renderDict(text, DICT_TYPE.INFRA_BOOLEAN_STRING)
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
    label: '参数分组',
    field: 'category',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '分组名称',
    field: 'categoryName',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '参数类型',
    field: 'type',
    component: 'Select',
    componentProps: {
        options: getDictOptions(DICT_TYPE.INFRA_CONFIG_TYPE, 'number'),
    },
    colProps: { span: 8 }
  },
  {
    label: '参数名称',
    field: 'name',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '参数键名',
    field: 'configKey',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '参数键值',
    field: 'value',
    component: 'Input',
    colProps: { span: 8 }
  },
  {
    label: '是否可见',
    field: 'visible',
    component: 'RadioButtonGroup',
    componentProps: {
        options: getDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING, 'boolean'),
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
    label: '参数分组',
    field: 'category',
    required: true,
    component: 'Input'
  },
  {
    label: '分组名称',
    field: 'categoryName',
    required: true,
    component: 'Input'
  },
  {
    label: '参数类型',
    field: 'type',
    required: true,
    component: 'Select',
    componentProps: {
        options: getDictOptions(DICT_TYPE.INFRA_CONFIG_TYPE, 'number'),
    }
  },
  {
    label: '参数名称',
    field: 'name',
    required: true,
    component: 'Input'
  },
  {
    label: '参数键名',
    field: 'configKey',
    required: true,
    component: 'Input'
  },
  {
    label: '参数键值',
    field: 'value',
    component: 'Input'
  },
  {
    label: '是否可见',
    field: 'visible',
    required: true,
    component: 'RadioButtonGroup',
    componentProps: {
        options: getDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING, 'boolean'),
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
    label: '参数分组',
    field: 'category',
    required: true,
    component: 'Input'
  },
  {
    label: '分组名称',
    field: 'categoryName',
    required: true,
    component: 'Input'
  },
  {
    label: '参数类型',
    field: 'type',
    required: true,
    component: 'Select',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INFRA_CONFIG_TYPE, 'number'),
    }
  },
  {
    label: '参数名称',
    field: 'name',
    required: true,
    component: 'Input'
  },
  {
    label: '参数键名',
    field: 'configKey',
    required: true,
    component: 'Input'
  },
  {
    label: '参数键值',
    field: 'value',
    component: 'Input'
  },
  {
    label: '是否可见',
    field: 'visible',
    required: true,
    component: 'RadioButtonGroup',
    componentProps: {
      options: getDictOptions(DICT_TYPE.INFRA_BOOLEAN_STRING, 'boolean'),
    }
  },
  {
    label: '备注',
    field: 'remark',
    component: 'Input'
  },
]