/*
 * @Author: your name
 * @Date: 2022-02-21 17:38:06
 * @LastEditTime: 2022-03-24 13:14:52
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\store\modules\product.js
 */
import {
  getList,
  addProduct,
  updateProduct,
  deleteProduct,
  getProductMenu,
  getProductList
} from '@/api/product'
import { message } from '@/utils/common'

const getDefaultState = () => {
  return {
    list: [],
    menu: []
  }
}

const state = getDefaultState()

const mutations = {
  SET_PRODUCT: (state, list) => {
    state.list = list
  },
  SET_MENU: (state, menu) => {
    state.menu = menu
  }
}

const actions = {
  // 获取产品列表
  getList({ commit }) {
    return new Promise((resolve, reject) => {
      getProductList()
        .then((data) => {
          commit('SET_PRODUCT', data)
          resolve(data)
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 更新产品
  addProduct({ dispatch, commit }, form) {
    return new Promise((resolve, reject) => {
      addProduct(form)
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

  // 更新产品
  updateProduct({ dispatch, commit }, form) {
    return new Promise((resolve, reject) => {
      updateProduct(form)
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

  // 移除产品
  deleteProduct({ dispatch, commit }, id) {
    return new Promise((resolve, reject) => {
      deleteProduct({ sysProductId: id })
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

  // 获取产品菜单
  getProductMenu({ commit, dispatch }, id) {
    return new Promise((resolve, reject) => {
      getProductMenu({ sysProductId: id })
        .then((response) => {
          dispatch('menu/getList', {}, { root: true }).then((res) => {
            const menuList = res.filter((element) => {
              return response.sysMenuIds.some((item) => element.id === item)
            })
            commit('SET_MENU', menuList)
            resolve(menuList)
          })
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
