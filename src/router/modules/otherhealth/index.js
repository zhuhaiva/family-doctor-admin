/*
 * @Author: your name
 * @Date: 2022-03-24 16:27:50
 * @LastEditTime: 2022-03-24 16:52:40
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \family-doctor-admin\src\router\modules\otherhealth\index.js
 */
import Layout from '@/layout'
export default {
  order: 4,
  path: '/otherhealth',
  component: Layout,
  redirect: '/otherhealth/booking/list',
  name: 'OtherHealth',
  meta: { title: '其他健康统计', icon: 'table' },
  alwaysShow: true,
  children: [
    {
      path: '/basicmedical/mentalillness/list',
      name: 'BasicmedicalMentalillnessList',
      component: () => import('@/views/empty/index'),
      meta: { title: '精神疾病统计', icon: 'table' }
    },
    {
      path: '/basicmedical/tuberculosis/list',
      name: 'BasicmedicalTuberculosisList',
      component: () => import('@/views/empty/index'),
      meta: { title: '肺结核健康统计', icon: 'table' }
    },
    {
      path: '/basicmedical/stroke/list',
      name: 'BasicmedicalStrokeList',
      component: () => import('@/views/empty/index'),
      meta: { title: '脑卒中健康统计', icon: 'table' }
    },
    {
      path: '/basicmedical/chd/list',
      name: 'BasicmedicalCHDList',
      component: () => import('@/views/empty/index'),
      meta: { title: '冠心病患者统计', icon: 'table' }
    }
  ]
}
