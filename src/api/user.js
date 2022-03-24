/*
 * @Author: your name
 * @Date: 2022-02-21 16:20:32
 * @LastEditTime: 2022-03-24 15:46:46
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\api\user.js
 */
import request from '@/utils/request'

export function login(data) {
  return request({
    url: 'password/login',
    method: 'post',
    params: data
  })
}


/**
 * 获取当前登录的用户信息
 * @returns 
 */
export function getUserInfo() {
  return request({
    url: 'sysuser/get',
    method: 'get'
  })
}

/**
 * 获取当前用户的角色信息
 * @returns 
 */
export function getUserRoleInfo() {
  return request({
    url: 'sysuser/role/get',
    method: 'get'
  })
}

/**
 * 角色列表
 * @returns 
 */
 export function getRoleList() {
  return request({
    url: 'sysrole/admin/sysrole/get'
  })
}

/**
 * 角色添加
 * @returns 
 */
export function addRole(data) {
  return request({
    url: 'sysrole/admin/sysrole/add',
    method: 'post',
    data
  })
}

/**
 * 角色更新
 * @returns 
 */
export function updateRole(data) {
  return request({
    url: 'sysrole/admin/sysrole/update',
    method: 'post',
    data
  })
}

/**
 * 移除用户权限角色更新
 * @returns 
 */
export function deleteRole(params) {
  return request({
    url: 'sysrole/admin/sysrole/delete',
    method: 'delete',
    params
  })
}

/**
 * 获取当前租户下的用户列表
 * @returns 
 */
export function getUserList(params) {
  return request({
    url: 'sysuser/page/get',
    method: 'get',
    params
  })
}

/**
 * 创建用户
 * @returns 
 */
export function createUser(data) {
  return request({
    url: 'admin/sysuser/create',
    method: 'post',
    data
  })
}

/**
 * 更新用户
 * @returns 
 */
export function updateUser(data) {
  return request({
    url: 'sysuser/update',
    method: 'post',
    data
  })
}

/**
 * 删除用户
 * @returns 
 */
export function deleteUser(params) {
  return request({
    url: 'admin/sysuser/delete',
    method: 'delete',
    params
  })
}

/**
 * 获取当前用户的角色
 * @returns 
 */
export function getUserRole(params) {
  return request({
    url: 'sysuser/role/get',
    method: 'get',
    params
  })
}

