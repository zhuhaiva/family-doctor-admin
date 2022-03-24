/*
 * @Author: your name
 * @Date: 2022-03-24 16:15:33
 * @LastEditTime: 2022-03-24 17:08:23
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \family-doctor-admin\src\router\modules\todolist\index.js
 */
import Layout from '@/layout'
export default {
  order: 1,
  path: '/todolist',
  component: Layout,
  redirect: '/todolist/list',
  name: 'Todolist',
  meta: { title: '随访提醒设置', icon: 'table' },
  children: [
    {
      path: '/todolist/list',
      name: 'TodoListList',
      component: () => import('@/views/empty/index'),
      meta: { title: '随访提醒设置', icon: 'table' }
    }
  ]
}
