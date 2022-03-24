/*
 * @Author: your name
 * @Date: 2021-12-20 11:16:02
 * @LastEditTime: 2022-03-10 18:08:40
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \hourse-web\src\store\modules\permission.js
 */
import { constantRoutes, asyncRoutes } from '@/router'
import { getUserMenuInfo } from '@/api/user'
import { getList } from '@/api/menu'
import { genTree } from '@/utils/common'
import config from '@/config/config'
/**
 * Use meta.role to determine if the current user has permission
 * @param roles
 * @param route
 */
function hasPermission(roles, route) {
  if (route.meta && route.meta.title) {
    return roles.some((role) => route.meta.title === role)
  } else {
    return true
  }
}

/**
 * Filter asynchronous routing tables by recursion
 * @param routes asyncRoutes
 * @param allowRoute
 */
export function filterAsyncRoutes(routes, allowRoute) {
  const res = []

  routes.forEach((route) => {
    const tmp = { ...route }
    if (hasPermission(allowRoute, tmp)) {
      if (tmp.children) {
        tmp.children = filterAsyncRoutes(tmp.children, allowRoute)
      }
      res.push(tmp)
    }
  })

  return res
}

const state = {
  routes: [],
  addRoutes: []
}

const mutations = {
  SET_ROUTES: (state, routes) => {
    state.addRoutes = routes
    state.routes = constantRoutes.concat(routes)
  }
}

const actions = {
  generateRoutes({ commit }) {
    // eslint-disable-next-line no-async-promise-executor
    return new Promise(async(resolve) => {
      const accessedRoutes =
        (await getList({ sysProductId: config.sysProductId }).then((res) => {
          const allowRoute = []
          const list = res.filter((item) => {
            if (item !== null) return item.menuType == 'catalog'
          })
          const _list = genTree('-1', list, 'parentId', 'id', 'orderNum')
          _list.forEach((item) => {
            if (item.antPath != '-1') {
              allowRoute.push(item.menuName)
              if (item.children) {
                item.children.forEach((children) => {
                  allowRoute.push(children.menuName)
                })
              }
            }
          })
          return filterAsyncRoutes(asyncRoutes, allowRoute)
        })) || []
      // commit('SET_ROUTES', accessedRoutes)
      // resolve(accessedRoutes)
      commit('SET_ROUTES', asyncRoutes)
      resolve(asyncRoutes)
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
