/*
 * @Author: your name
 * @Date: 2022-03-24 16:39:57
 * @LastEditTime: 2022-03-24 16:58:55
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \family-doctor-admin\src\router\modules\kpi\index.js
 */
import Layout from '@/layout'
export default {
  order: 7,
  path: '/kpi',
  component: Layout,
  redirect: '/kpi/signservice/list',
  name: 'PublicHealth',
  meta: { title: '绩效考核', icon: 'table' },
  children: [
    {
      path: '/kpi/signservice/list',
      name: 'KpiSignServiceList',
      component: () => import('@/views/empty/index'),
      meta: { title: '签约服务考核', icon: 'table' }
    },
    {
      path: '/kpi/publichealth/list',
      name: 'KpiPublicHealthList',
      component: () => import('@/views/empty/index'),
      meta: { title: '公共卫生考核', icon: 'table' }
    },
    {
      path: '/kpi/basicmedical/list',
      name: 'KpiBasciMedicalList',
      component: () => import('@/views/empty/index'),
      meta: { title: '基本医疗考核', icon: 'table' }
    },
    {
      path: '/kpi/healthmanage/list',
      name: 'KpiHealthManageList',
      component: () => import('@/views/empty/index'),
      meta: { title: '健康管理考核', icon: 'table' }
    }
  ]
}
