/*
 * @Author: your name
 * @Date: 2022-02-21 17:38:16
 * @LastEditTime: 2022-03-23 11:09:01
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\api\menu.js
 */
import request from '@/utils/request'

// 获取菜单
export function getList() {
  return request({
    url: 'sysmenu/admin/sysmenu/all/get',
    method: 'get'
  })
}

// 更新菜单
export function updateMenu(data) {
  return request({
    url: 'sysmenu/admin/sysmenu/update',
    method: 'post',
    data
  })
}

// 删除菜单
export function deleteMenu(params) {
  return request({
    url: 'sysmenu/admin/sysmenu/delete',
    method: 'post',
    params
  })
}
