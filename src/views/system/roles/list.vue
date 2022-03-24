<!--
 * @Author: your name
 * @Date: 2022-02-28 13:49:31
 * @LastEditTime: 2022-03-24 09:45:34
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\views\systenant\list\index.vue
-->
<template>
  <div class="bg-white p-5">
    <Table :settings="{ pagination: false }">
      <template #title> 用户角色列表 </template>
      <template #button>
        <el-button
          type="success"
          size="small"
          icon="el-icon-plus"
          @click="addFormDialog = true"
        >添加</el-button>
      </template>
      <template #table>
        <el-table
          :data="user.roles"
          stripe
          :header-cell-style="{ background: '#f5f7fa', color: '#606266' }"
          style="width: 100%"
        >
          <el-table-column
            type="index"
            label="序号"
            width="80"
            align="center"
          />
          <el-table-column prop="roleName" label="角色名称" />
          <el-table-column prop="status" label="状态">
            <template> 正常 </template>
          </el-table-column>
          <el-table-column prop="createTime" label="创建时间" />
          <el-table-column fixed="right" label="操作" width="160">
            <template slot-scope="scope">
              <el-button
                type="text"
                @click="setRole(scope.row)"
              >权限</el-button>
              <el-button type="text" @click="edit(scope.row)">编辑</el-button>
              <el-popconfirm
                title="确定要删除当前租户吗"
                @onConfirm="deleteItem(scope.row)"
              >
                <el-button
                  slot="reference"
                  type="text"
                  class="text-red-500 ml-2"
                >删除</el-button>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </Table>
    <add-form-box v-model="addFormDialog" @close="addFormDialog = false" />
    <edit-form-box ref="editBox" v-model="editFormDialog" @close="editFormDialog = false" />
    <set-role ref="setRole" v-model="setRoleDialog" @close="setRoleDialog = false" />
  </div>
</template>

<script>
import Table from '@/components/Table'
import { mapGetters } from 'vuex'
import addFormBox from './add'
import editFormBox from './edit'
import setRole from './setrole.vue'
export default {
  components: { Table, addFormBox, editFormBox, setRole },
  data() {
    return {
      addFormDialog: false,
      editFormDialog: false,
      setRoleDialog: false
    }
  },
  computed: {
    ...mapGetters(['user'])
  },
  watch: {},
  mounted() {
    this.getRoleList()
  },
  methods: {
    setRole(row) {
      // this.$router.push('/system/roles/set')
      this.setRoleDialog = true
      this.$refs.setRole.openEdit(row)
    },
    getRoleList() {
      this.$store.dispatch('user/getRoleList')
    },
    edit(row) {
      this.editFormDialog = true
      this.$refs.editBox.openEdit(row)
    },
    deleteItem(row) {
      this.$store.dispatch('user/deleteRole', {
        sysRoleId : row.sysRoleId
      })
    }
  }
}
</script>

<style scoped></style>
