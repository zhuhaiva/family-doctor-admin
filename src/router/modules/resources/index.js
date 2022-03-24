/*
 * @Author: your name
 * @Date: 2022-03-10 17:45:16
 * @LastEditTime: 2022-03-24 15:49:42
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\router\modules\resources\index.js
 */
import Layout from '@/layout'
export default {
  path: '/resources',
  component: Layout,
  redirect: '/resources/menu/list',
  name: 'Resources',
  meta: { title: '系统资源', icon: 'table' },
  alwaysShow: true,
  hidden: true,
  children: [
    {
      path: '/resources/menu/list',
      name: 'ResourcesMenuList',
      component: () => import('@/views/resources/menu/list'),
      meta: { title: '菜单配置', icon: 'table' }
    }
  ]
}
