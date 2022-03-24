/*
 * @Author: your name
 * @Date: 2022-02-21 17:38:16
 * @LastEditTime: 2022-03-24 13:14:30
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\api\product.js
 */
import request from '@/utils/request'

// 获取产品
export function getList() {
  return request({
    url: 'sysproduct/admin/sysproduct/all/get',
    method: 'get'
  })
}

// 获取产品
export function getProductList() {
  return request({
    url: 'sysproduct/admin/sysproductmenu/all/get',
    method: 'get'
  })
}

// 更新产品
export function addProduct(data) {
  return request({
    url: 'sysproduct/admin/sysproduct/add',
    method: 'post',
    data
  })
}

// 更新产品
export function updateProduct(data) {
  return request({
    url: 'sysproduct/admin/sysproduct/update',
    method: 'post',
    data
  })
}

// 删除产品
export function deleteProduct(params) {
  return request({
    url: 'sysproduct/admin/sysproduct/delete',
    method: 'post',
    params
  })
}

// 获取产品菜单
export function getProductMenu(params) {
  return request({
    url: 'sysproduct/normal/sysproduct/get',
    method: 'get',
    params
  })
}
