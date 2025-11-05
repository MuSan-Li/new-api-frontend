import type { BasicColumn, FormSchema } from '@/components/Table'
import { useRender } from '@/components/Table'

export const columns: BasicColumn[] = [
  {
    title: '主键',
    dataIndex: 'id',
    width: 160,
  },
  {
    title: '模型ID',
    dataIndex: 'modelId',
    width: 160,
  },
  {
    title: '分组ID',
    dataIndex: 'groupId',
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
    label: '模型ID',
    field: 'modelId',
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
    label: '模型ID',
    field: 'modelId',
    required: true,
    component: 'Input',
  },
  {
    label: '分组ID',
    field: 'groupId',
    required: true,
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
    label: '模型ID',
    field: 'modelId',
    required: true,
    component: 'Input',
  },
  {
    label: '分组ID',
    field: 'groupId',
    required: true,
    component: 'Input',
  },
]
