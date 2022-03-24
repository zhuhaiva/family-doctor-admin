/*
 * @Author: your name
 * @Date: 2022-03-10 17:40:27
 * @LastEditTime: 2022-03-24 17:07:50
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\router\modules\dashboard\index.js
 */
import Layout from '@/layout'
export default {
  order:-1,
  path: '/',
  component: Layout,
  redirect: '/dashboard',
  children: [
    {
      path: 'dashboard',
      name: 'Dashboard',
      component: () => import('@/views/dashboard/index'),
      meta: { title: '监控中心', icon: 'dashboard' }
    }
  ]
}
