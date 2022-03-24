/*
 * @Author: your name
 * @Date: 2022-03-24 16:18:09
 * @LastEditTime: 2022-03-24 16:52:10
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \family-doctor-admin\src\router\modules\basicmedical\index.js
 */
import Layout from '@/layout'
export default {
  order: 2,
  path: '/basicmedical',
  component: Layout,
  redirect: '/basicmedical/booking/list',
  name: 'BasicMedical',
  meta: { title: '基本医疗', icon: 'table' },
  children: [
    {
      path: '/basicmedical/booking/list',
      name: 'BasicmedicalBookingList',
      component: () => import('@/views/empty/index'),
      meta: { title: '预约挂号', icon: 'table' }
    },
    {
      path: '/basicmedical/transfer/list',
      name: 'BasicmedicalTransferList',
      component: () => import('@/views/empty/index'),
      meta: { title: '双向转诊', icon: 'table' }
    }
  ]
}
