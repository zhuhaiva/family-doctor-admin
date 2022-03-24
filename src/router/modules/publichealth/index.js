/*
 * @Author: your name
 * @Date: 2022-03-24 16:23:08
 * @LastEditTime: 2022-03-24 16:52:18
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \family-doctor-admin\src\router\modules\publichealth\index.js
 */
import Layout from '@/layout'
export default {
  order: 3,
  path: '/publichealth',
  component: Layout,
  redirect: '/publichealth/oldman/list',
  name: 'PublicHealth',
  meta: { title: '公共卫生', icon: 'table' },
  children: [
    {
      path: '/publichealth/oldman/list',
      name: 'PublicHealthOldManList',
      component: () => import('@/views/empty/index'),
      meta: { title: '老年人统计', icon: 'table' }
    },
    {
      path: '/publichealth/hypertension/list',
      name: 'PublicHealtHypertensionList',
      component: () => import('@/views/empty/index'),
      meta: { title: '高血压统计', icon: 'table' }
    },
    {
      path: '/publichealth/diabetes/list',
      name: 'PublicHealthDiabetesList',
      component: () => import('@/views/empty/index'),
      meta: { title: '糖尿病统计', icon: 'table' }
    },
    {
      path: '/publichealth/maternal/list',
      name: 'PublicHealthMaternalList',
      component: () => import('@/views/empty/index'),
      meta: { title: '孕产妇统计', icon: 'table' }
    },
    {
      path: '/publichealth/kid/list',
      name: 'PublicHealthKidList',
      component: () => import('@/views/empty/index'),
      meta: { title: '儿童统计', icon: 'table' }
    }
  ]
}
