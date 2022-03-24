/*
 * @Author: your name
 * @Date: 2022-02-21 17:38:06
 * @LastEditTime: 2022-03-10 11:26:54
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\store\modules\menu.js
 */
import { getList, updateMenu, deleteMenu } from '@/api/menu'
import { message,genTree } from '@/utils/common'

const getDefaultState = () => {
  return {
    tree:[],
    list: [],
    menuTableData: []
  }
}

const state = getDefaultState()

const mutations = {
  SET_MENU: (state, list) => {
    state.list = list
  },
  SET_TREE: (state, tree) => {
    state.tree = tree
  },
  SET_MENUTABLEDATA: (state, menuTableData) => {
    state.menuTableData = menuTableData
  }
}

const actions = {
  // 获取菜单列表
  getList({ commit }) {
    return new Promise((resolve, reject) => {
      getList()
        .then((data) => {
          const tree = genTree('-1', data, 'parentId', 'id', 'orderNum')
          commit('SET_MENU', data)
          commit('SET_TREE', tree)
          resolve(tree)
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 获取菜单子集列表
  menuTableData({ commit }, menuTableData) {
    return new Promise(() => {
      commit('SET_MENUTABLEDATA', menuTableData)
    })
  },

  // 更新菜单
  updateMenu({ dispatch, commit }, form) {
    return new Promise((resolve, reject) => {
      updateMenu(form)
        .then((response) => {
          message(response.data)
          dispatch('getList')
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 移除菜单
  deleteMenu({ dispatch, commit }, id) {
    return new Promise((resolve, reject) => {
      deleteMenu({ sysMenuId: id })
        .then((response) => {
          message(response.data)
          dispatch('getList')
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}


