/*
 * @Author: your name
 * @Date: 2022-02-21 16:20:32
 * @LastEditTime: 2022-03-23 17:35:28
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\utils\request.js
 */
import axios from 'axios'
import { MessageBox, Message } from 'element-ui'
import store from '@/store'
import { getToken } from '@/utils/auth'

// create an axios instance
const service = axios.create({
  //  baseURL: process.env.VUE_APP_BASE_API,
 baseURL: 'http://192.168.0.27:8090/',
  // withCredentials: true, // send cookies when cross-domain requests
  timeout: 5000
})

// request interceptor
service.interceptors.request.use(
  (config) => {
    if (store.getters.token) {
      config.headers['Authorization'] = getToken()
    }
    /**
     * 处理环境变量
     */

    return config
  },
  (error) => {
    console.log(error) // for debug
    return Promise.reject(error)
  }
)

// response interceptor
service.interceptors.response.use(
  (response) => {
    const res = response.data
    return res.data
  },
  (error) => {
    console.log('err' + error) // for debug
    const { response } = { ...error }
    if (response.data.status === 9005 || response.data.status === 9007) {
      // to re-login
      MessageBox.confirm(
        '您已注销，可以取消以停留在此页面，或再次登录',
        '登录失效',
        {
          confirmButtonText: '重新登录',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).then(() => {
        store.dispatch('user/resetToken').then(() => {
          location.reload()
        })
      })
    } else {
      Message({
        message: response.data.data || response.data.message,
        type: 'error',
        duration: 5 * 1000
      })
      return Promise.reject(error)
    }
  }
)

export default service
