/*
 * @Author: your name
 * @Date: 2022-03-24 16:53:43
 * @LastEditTime: 2022-03-24 16:54:45
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \family-doctor-admin\src\router\modules\homebed\index.js
 */
import Layout from '@/layout'
export default {
  order: 5,
  path: '/homebed',
  component: Layout,
  redirect: '/homebed/bed/list',
  name: 'HomeBed',
  meta: { title: '家庭病床', icon: 'table' },
  children: [
    {
      path: '/homebed/bed/list',
      name: 'HomeBedBedList',
      component: () => import('@/views/empty/index'),
      meta: { title: '家庭病床档案', icon: 'table' }
    },
    {
      path: '/homebed/bedsum/list',
      name: 'HomeBedBedSumList',
      component: () => import('@/views/empty/index'),
      meta: { title: '家庭病床统计', icon: 'table' }
    }
  ]
}
