/*
 * @Author: your name
 * @Date: 2022-02-21 16:20:32
 * @LastEditTime: 2022-02-21 17:46:51
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\utils\auth.js
 */
import Cookies from 'js-cookie'

const TokenKey = 'yzb_manage_token'

export function getToken() {
  return Cookies.get(TokenKey)
}

export function setToken(token) {
  return Cookies.set(TokenKey, token)
}

export function removeToken() {
  return Cookies.remove(TokenKey)
}
