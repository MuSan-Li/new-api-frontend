import type { RouteRecordNormalized, Router } from 'vue-router'
import { createRouter, createWebHashHistory } from 'vue-router'
import { cloneDeep, omit } from 'lodash-es'
import { EXCEPTION_COMPONENT, LAYOUT, getParentLayout } from '@/router/constant'
import type { AppRouteModule, AppRouteRecordRaw } from '@/router/types'
import { warn } from '@/utils/log'
import { isHttpUrl } from '@/utils/is'

export type LayoutMapKey = 'LAYOUT'
const IFRAME = () => import('@/views/base/iframe/FrameBlank.vue')
const LayoutMap = new Map<string, () => Promise<typeof import('*.vue')>>()

LayoutMap.set('LAYOUT', LAYOUT)
LayoutMap.set('IFRAME', IFRAME)

let dynamicViewsModules: Record<string, () => Promise<Recordable>>

// Dynamic introduction
function asyncImportRoute(routes: AppRouteRecordRaw[] | undefined) {
  dynamicViewsModules = dynamicViewsModules || import.meta.glob('../../views/**/*.{vue,tsx}')
  if (!routes)
    return
  routes.forEach((item) => {
    if (!item.component && item.meta?.frameSrc)
      item.component = 'IFRAME'

    const { component, name } = item
    const { children } = item
    if (component) {
      const layoutFound = LayoutMap.get(component.toUpperCase())
      if (layoutFound)
        item.component = layoutFound
      else
        item.component = dynamicImport(dynamicViewsModules, component as string)
    }
    else if (name) {
      item.component = getParentLayout()
    }
    const meta = item.meta || {}
    // 如果 item.name 存在，使用它作为 title；否则保留现有的 meta.title
    meta.title = item.name || meta.title
    meta.icon = item.icon
    meta.hideMenu = !item.visible
    meta.orderNo = item.sort
    meta.ignoreKeepAlive = !item.keepAlive
    item.meta = meta
    // 如果 componentName 有值，使用 componentName；否则，如果 name 已存在则保留，否则根据 path 生成
    item.name = item.componentName && item.componentName.length > 0 
      ? item.componentName 
      : (item.name || toCamelCase(item.path, true))
    // 如果 name 被重新生成，且 title 之前是 undefined，则更新 title
    if (!meta.title && item.name) {
      meta.title = item.name
    }
    children && asyncImportRoute(children)
  })
}

function dynamicImport(dynamicViewsModules: Record<string, () => Promise<Recordable>>, component: string) {
  const keys = Object.keys(dynamicViewsModules)
  const matchKeys = keys.filter((key) => {
    const k = key.replace('../../views', '')
    const startFlag = component.startsWith('/')
    const endFlag = component.endsWith('.vue') || component.endsWith('.tsx')
    const startIndex = startFlag ? 0 : 1
    const lastIndex = endFlag ? k.length : k.lastIndexOf('.')
    return k.substring(startIndex, lastIndex) === component
  })
  if (matchKeys?.length === 1) {
    const matchKey = matchKeys[0]
    return dynamicViewsModules[matchKey]
  }
  else if (matchKeys?.length > 1) {
    warn(
      'Please do not create `.vue` and `.TSX` files with the same file name in the same hierarchical directory under the views folder. This will cause dynamic introduction failure',
    )
  }
  else {
    warn(`在src/views/下找不到\`${component}.vue\` 或 \`${component}.tsx\`, 请自行创建!`)
    return EXCEPTION_COMPONENT
  }
}

// Turn background objects into routing objects
// 将背景对象变成路由对象
export function transformObjToRoute<T = AppRouteModule>(routeList: AppRouteModule[]): T[] {
  routeList.forEach((route) => {
    if (isHttpUrl(route.path))
      route.component = 'IFrame'
    else if (route.children && route.parentId === 0)
      route.component = 'LAYOUT'
    else if (route.children && !route.component)
      // 如果有子路由但 component 为空，设置为 LAYOUT
      route.component = 'LAYOUT'
    else if (!route.children)
      route.component = route.component as string

    const component = route.component as string
    if (component) {
      const meta = route.meta || {}
      meta.hideMenu = !route.visible
      meta.orderNo = route.sort
      meta.ignoreKeepAlive = !route.keepAlive
      meta.title = route.name
      meta.icon = route.icon
      if (component.toUpperCase() === 'LAYOUT') {
        route.component = LayoutMap.get('LAYOUT'.toUpperCase())
        // 如果有子路由，检查是否有子路由的 path 与父路由相同，避免名称冲突
        if (route.children && route.children.length > 0) {
          // 检查是否有子路由的 path 与父路由相同
          const hasSamePathChild = route.children.some((child: any) => child.path === route.path)
          // 如果父路由的 componentName 为空，且与子路由的 path 相同，需要确保父路由名称唯一
          if (hasSamePathChild && (!route.componentName || route.componentName.length === 0)) {
            // 父路由的 name 会在 asyncImportRoute 中根据 path 生成，可能与子路由冲突
            // 先清除父路由的 name，在后续处理中会重新生成
            // 但我们需要确保父路由和子路由的 name 不同
            // 暂时先设置为基于 path 的唯一名称
            route.name = `${toCamelCase(route.path, true)}Parent`
          }
        }
      }
      else if (component.toUpperCase() === 'IFRAME') {
        route.component = LayoutMap.get('IFRAME'.toUpperCase())
      }
      else {
        // 处理顶级非目录路由
        meta.single = true
        const childRoute = cloneDeep(route)
        // 保存原始 title，避免在 asyncImportRoute 中被覆盖
        const originalTitle = childRoute.meta?.title || childRoute.name
        // 确保子路由名称与父路由不同，避免名称冲突
        const parentName = `${toCamelCase(route.path, true)}Parent`
        route.children = [childRoute]
        route.component = LAYOUT
        route.name = parentName
        route.path = ''
        // 清除子路由的 name，让 asyncImportRoute 重新生成，避免与父路由冲突
        childRoute.name = undefined
        // 确保子路由保留原始 title
        if (childRoute.meta) {
          childRoute.meta.title = originalTitle
        }
      }
      route.meta = meta
    }
    else {
      warn(`请正确配置路由：${route?.name}的component属性`)
    }
    route.children && asyncImportRoute(route.children)
  })
  return routeList as unknown as T[]
}

/**
 * Convert multi-level routing to level 2 routing
 * 将多级路由转换为 2 级路由
 */
export function flatMultiLevelRoutes(routeModules: AppRouteModule[]) {
  const modules: AppRouteModule[] = cloneDeep(routeModules)

  for (let index = 0; index < modules.length; index++) {
    const routeModule = modules[index]
    // 判断级别是否 多级 路由
    if (!isMultipleRoute(routeModule)) {
      // 声明终止当前循环， 即跳过此次循环，进行下一轮
      continue
    }
    // 路由等级提升
    promoteRouteLevel(routeModule)
  }
  return modules
}

// Routing level upgrade
// 路由等级提升
function promoteRouteLevel(routeModule: AppRouteModule) {
  // Use vue-router to splice menus
  // 使用vue-router拼接菜单
  // createRouter 创建一个可以被 Vue 应用程序使用的路由实例
  let router: Router | null = createRouter({
    routes: [routeModule as unknown as RouteRecordNormalized],
    history: createWebHashHistory(),
  })
  // getRoutes： 获取所有 路由记录的完整列表。
  const routes = router.getRoutes()
  // 将所有子路由添加到二级路由
  addToChildren(routes, routeModule.children || [], routeModule)
  router = null

  // omit lodash的函数 对传入的item对象的children进行删除
  routeModule.children = routeModule.children?.map(item => omit(item, 'children'))
}

// Add all sub-routes to the secondary route
// 将所有子路由添加到二级路由
function addToChildren(routes: RouteRecordNormalized[], children: AppRouteRecordRaw[], routeModule: AppRouteModule) {
  for (let index = 0; index < children.length; index++) {
    const child = children[index]
    const route = routes.find(item => item.name === child.name)
    if (!route)
      continue

    routeModule.children = routeModule.children || []
    if (!routeModule.children.find(item => item.name === route.name))
      routeModule.children?.push(route as unknown as AppRouteModule)

    if (child.children?.length)
      addToChildren(routes, child.children, routeModule)
  }
}

// Determine whether the level exceeds 2 levels
// 判断级别是否超过2级
function isMultipleRoute(routeModule: AppRouteModule) {
  // Reflect.has 与 in 操作符 相同, 用于检查一个对象(包括它原型链上)是否拥有某个属性
  if (!routeModule || !Reflect.has(routeModule, 'children') || !routeModule.children?.length)
    return false

  const children = routeModule.children

  let flag = false
  for (let index = 0; index < children.length; index++) {
    const child = children[index]
    if (child.children?.length) {
      flag = true
      break
    }
  }
  return flag
}

function toCamelCase(str: string, upperCaseFirst: boolean) {
  str = (str || '')
    .replace(/-(.)/g, (group1: string) => {
      return group1.toUpperCase()
    })
    .replaceAll('-', '')

  if (upperCaseFirst && str)
    str = str.charAt(0).toUpperCase() + str.slice(1)

  return str
}
