/*
 * @Author: your name
 * @Date: 2022-02-21 16:20:32
 * @LastEditTime: 2022-03-24 15:48:10
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\store\modules\user.js
 */
import {
  login,
  logout,
  getTenantInfo,
  getUserInfo,
  getRoleList,
  addRole,
  updateRole,
  deleteRole,
  getUserList,
  createUser,
  updateUser,
  getUserRole,
  deleteUser
} from '@/api/user'
import { getToken, setToken, removeToken } from '@/utils/auth'
import { resetRouter } from '@/router'
import { message } from '@/utils/common'

const getDefaultState = () => {
  return {
    token: getToken(),
    avatar: '',
    nickName: '',
    phoneNumber: '',
    sex: '',
    status: '',
    tenantId: '',
    roles: [],
    userList: []
  }
}

const state = getDefaultState()

const mutations = {
  RESET_STATE: (state) => {
    Object.assign(state, getDefaultState())
  },
  SET_TOKEN: (state, token) => {
    state.token = token
  },
  SET_NICKNAME: (state, nickName) => {
    state.nickName = nickName
  },
  SET_AVATAR: (state, avatar) => {
    state.avatar = avatar
  },
  SET_PHONENUMBER: (state, phoneNumber) => {
    state.phoneNumber = phoneNumber
  },
  SET_SEX: (state, sex) => {
    state.sex = sex
  },
  SET_STATUS: (state, status) => {
    state.status = status
  },
  SET_TENANTID: (state, tenantId) => {
    state.tenantId = tenantId
  },
  SET_ROLES: (state, roles) => {
    state.roles = roles
  },
  SET_USERLIST: (state, list) => {
    state.userList = list
  }
}

const actions = {
  // 用户登录
  login({ commit }, userInfo) {
    const { username, password } = userInfo
    return new Promise((resolve, reject) => {
      login({
        username: username.trim(),
        password: password,
        terminalType: 'pc'
      })
        .then((data) => {
          commit('SET_TOKEN', data.userAccessToken)
          setToken(data.userAccessToken)
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 获取用户信息
  getUserInfo({ commit }) {
    return new Promise((resolve, reject) => {
      getUserInfo().then((response) => {
        commit('SET_NICKNAME', response.nickName)
        commit('SET_AVATAR', response.avatar)
        commit('SET_PHONENUMBER', response.phoneNumber)
        commit('SET_SEX', response.sex)
        commit('SET_STATUS', response.status)
        commit('SET_TENANTID', response.tenantId)
        resolve(response)
      })
    })
  },

  // 获取角色列表
  getRoleList({ commit }) {
    return new Promise((resolve, reject) => {
      getRoleList()
        .then((response) => {
          commit('SET_ROLES', response)
          resolve(response)
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 添加角色
  addRole({ dispatch }, params) {
    return new Promise((resolve, reject) => {
      addRole(params)
        .then((response) => {
          dispatch('getRoleList')
          message(response)
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 更新角色
  updateRole({ dispatch }, params) {
    return new Promise((resolve, reject) => {
      updateRole(params)
        .then((response) => {
          dispatch('getRoleList')
          message(response)
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 移除角色
  deleteRole({ dispatch }, params) {
    return new Promise((resolve, reject) => {
      deleteRole(params)
        .then((response) => {
          dispatch('getRoleList')
          message(response)
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 获取当前租户下的用户列表
  getUserList({ commit }, params) {
    return new Promise((resolve, reject) => {
      getUserList(params)
        .then((response) => {
          commit('SET_USERLIST', response)
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 创建用户
  createUser({ dispatch }, params) {
    return new Promise((resolve, reject) => {
      createUser(params)
        .then((response) => {
          dispatch('getUserList', {
            page: 0,
            rows: 10
          })
          message(response)
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 更新用户信息
  updateUser({ dispatch }, params) {
    return new Promise((resolve, reject) => {
      updateUser(params)
        .then((response) => {
          dispatch('getUserList', {
            page: 0,
            rows: 10
          })
          message(response)
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 移除用户
  deleteUser({ dispatch }, params) {
    return new Promise((resolve, reject) => {
      deleteUser(params)
        .then((response) => {
          dispatch('getUserList', {
            page: 0,
            rows: 10
          })
          message(response)
          resolve()
        })
        .catch((error) => {
          reject(error)
        })
    })
  },

  // 获取当前用户的角色
  getUserRole({ dispatch }, params) {
    return new Promise((resolve, reject) => {
      getUserRole(params)
        .then((response) => {
          resolve(response)
        })
        .catch((error) => {
          reject(error)
        })
    })
  },


  // user logout
  logout({ commit, state }) {
    return new Promise((resolve, reject) => {
      removeToken() // must remove  token  first
      resetRouter()
      commit('RESET_STATE')
      resolve()
    })
  },

  // remove token
  resetToken({ commit }) {
    return new Promise((resolve) => {
      removeToken() // must remove  token  first
      commit('RESET_STATE')
      resolve()
    })
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}
