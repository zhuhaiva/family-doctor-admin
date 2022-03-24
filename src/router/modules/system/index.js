/*
 * @Author: your name
 * @Date: 2022-02-23 13:52:11
 * @LastEditTime: 2022-03-24 16:59:02
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\router\modules\system\index.js
 */
import Layout from '@/layout'
const list = {
  order: 8,
  path: '/system',
  component: Layout,
  redirect: '/system/menu',
  name: 'System',
  meta: { title: '基础设置', icon: 'table' },
  alwaysShow: true,
  children: [
    {
      path: '/system/organization',
      name: 'sysOrganization',
      component: () => import('@/views/system/organization/list'),
      meta: { title: '组织机构', icon: 'tree' }
    },
    {
      path: '/system/teamlist',
      name: 'sysTeamList',
      component: () => import('@/views/system/team/list'),
      meta: { title: '团队管理', icon: 'tree' }
    },
    {
      path: '/system/roles',
      meta: { title: '用户角色', icon: 'table' },
      component: () => import('@/views/system/roles/index'),
      children: [
        {
          path: '/system/roles/list',
          name: 'sysRolesList',
          component: () => import('@/views/system/roles/list'),
          meta: { title: '用户角色', icon: 'table' }
        },
        {
          path: '/system/roles/set',
          name: 'sysRolesSet',
          hidden: true,
          component: () => import('@/views/system/roles/setrole'),
          meta: { title: '角色权限设置', icon: 'table' }
        }
      ]
    },
    {
      path: '/system/userlist',
      name: 'sysUsers',
      component: () => import('@/views/system/user/list'),
      meta: { title: '用户列表', icon: 'tree' }
    }
  ]
}

export default list
