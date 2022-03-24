<!--
 * @Author: your name
 * @Date: 2022-02-28 13:49:31
 * @LastEditTime: 2022-03-24 15:47:14
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\views\systenant\list\index.vue
-->
<template>
  <div class="bg-white p-5">
    <Table
      :total="
        (user.userList && Number(user.userList.pageObject.totalPage)) || 0
      "
    >
      <template #title> 用户列表 </template>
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
          :data="user.userList.data"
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
          <el-table-column prop="nickName" label="用户昵称" />
          <el-table-column prop="phoneNumber" label="手机号" />
          <el-table-column prop="sex" label="性别">
            <template slot-scope="scope">
              {{ scope.row.sex === 'male' ? '男' : '女' }}
            </template>
          </el-table-column>
          <el-table-column prop="email" label="邮箱" />
          <el-table-column prop="status" label="状态">
            <template> 正常 </template>
          </el-table-column>
          <el-table-column prop="createTime" label="创建时间" />
          <el-table-column fixed="right" label="操作" width="80">
            <template slot-scope="scope">              
              <!-- <el-button type="text" @click="edit(scope.row)">编辑</el-button> -->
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
  </div>
</template>

<script>
import Table from '@/components/Table'
import { mapGetters } from 'vuex'
import addFormBox from './add'
import editFormBox from './edit'
export default {
  components: { Table, addFormBox, editFormBox },
  data() {
    return {
      addFormDialog: false,
      editFormDialog: false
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
    getRoleList() {
      this.$store.dispatch('user/getUserList', {
        page: 0,
        rows: 10
      })
    },
    edit(row) {
      this.editFormDialog = true
      this.$refs.editBox.openEdit(row)
    },
    deleteItem(row) {
      this.$store.dispatch('user/deleteUser', {
        sysUserId: row.id
      })
    }
  }
}
</script>

<style scoped></style>
