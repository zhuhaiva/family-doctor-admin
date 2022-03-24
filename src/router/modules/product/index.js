/*
 * @Author: your name
 * @Date: 2022-03-10 17:41:55
 * @LastEditTime: 2022-03-24 17:16:28
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\router\modules\product\index.js
 */
import Layout from '@/layout'
export default {
  path: '/product',
  component: Layout,
  redirect: '/product/list/list',
  name: 'Product',
  meta: { title: '产品设置', icon: 'table' },
  alwaysShow: true,
  hidden: true,
  children: [
    {
      path: '/product/list/list',
      name: 'sysProduct',
      component: () => import('@/views/product/list/list'),
      meta: { title: '产品列表', icon: 'tree' }
    }
  ]
}
