/*
 * @Author: your name
 * @Date: 2022-03-10 17:45:16
 * @LastEditTime: 2022-03-24 16:51:35
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\router\modules\resources\index.js
 */
import Layout from '@/layout'
export default {
  order:0,
  path: '/signservice',
  component: Layout,
  redirect: '/signservice/record/list',
  name: 'SignService',
  meta: { title: '签约服务', icon: 'table' },
  alwaysShow: true,
  children: [
    {
      path: '/signservice/record/list',
      name: 'SignServiceRecordList',
      component: () => import('@/views/empty/index'),
      meta: { title: '签约服务', icon: 'table' }
    },
    {
      path: '/signservice/indicators/list',
      name: 'SignServiceIndicatorsList',
      component: () => import('@/views/empty/index'),
      meta: { title: '签约指标', icon: 'table' }
    }
  ]
}
