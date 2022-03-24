/*
 * @Author: your name
 * @Date: 2022-03-24 16:56:13
 * @LastEditTime: 2022-03-24 16:58:18
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \family-doctor-admin\src\router\modules\healthlist\index.js
 */
import Layout from '@/layout'
export default {
  order: 6,
  path: '/healthlist',
  component: Layout,
  redirect: '/healthlist/check/list',
  name: 'HealthList',
  meta: { title: '健康档案', icon: 'table' },
  children: [
    {
      path: '/healthlist/check/list',
      name: 'HealthListCheck',
      component: () => import('@/views/empty/index'),
      meta: { title: '健康体检', icon: 'table' }
    },
    {
      path: '/healthlist/edu/list',
      name: 'HealthListEdu',
      component: () => import('@/views/empty/index'),
      meta: { title: '健康教育', icon: 'table' }
    },
    {
        path: '/healthlist/record/list',
        name: 'HealthListRecord',
        component: () => import('@/views/empty/index'),
        meta: { title: '健康档案', icon: 'table' }
      }
  ]
}
