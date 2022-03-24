<!--
 * @Author: your name
 * @Date: 2022-03-01 11:08:55
 * @LastEditTime: 2022-03-24 14:43:59
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\views\systenant\list\editProduct.vue
-->
<template>
  <el-dialog
    title="编辑用户"
    :visible="value"
    width="500px"
    @close="dialogClose"
  >
    <el-form
      ref="form"
      class="px-3"
      :model="form"
      :rules="rules"
      label-width="80px"
    >
      <el-form-item label="用户昵称" prop="nickName">
        <el-input v-model="form.nickName" placeholder="请输入用户昵称" />
      </el-form-item>
      <el-form-item label="手机号码" prop="phoneNumber">
        <el-input v-model="form.phoneNumber" placeholder="请输入手机号码" />
      </el-form-item>
      <el-form-item label="性别" prop="sex">
        <el-radio-group v-model="form.sex">
          <el-radio label="male">男</el-radio>
          <el-radio label="female">女</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="form.email" placeholder="请输入邮箱" />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer px-3">
      <el-button @click="dialogClose()">取 消</el-button>
      <el-button type="primary" @click="save">添 加</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  name: 'EditUser',
  props: {
    value: {
      type: Boolean,
      default: false
    },
    close: {
      type: Function,
      default: () => {}
    }
  },
  computed: {
    ...mapGetters(['user'])
  },
  watch: {},
  data() {
    return {
      form: {
        nickName: '',
        email: '',
        phoneNumber: '',
        sex: 'male',
        status: 'normal'
      },
      rules: {
        nickName: [
          {
            required: true,
            message: '请输入用户昵称',
            trigger: 'blur'
          }
        ],
        phoneNumber: [
          {
            required: true,
            message: '请输入手机号码',
            trigger: 'blur'
          }
        ],
        sysTenantRoleId: [
          {
            required: true,
            message: '请选择用户角色',
            trigger: 'blur'
          }
        ]
      }
    }
  },
  mounted() {
    this.$store.dispatch('user/getRoleList')
  },
  methods: {
    openEdit(row) {
      this.form.nickName = row.nickName
      this.form.email = row.email
      this.form.phoneNumber = row.phoneNumber
      this.form.avatar = row.avatar
      this.form.sex = row.sex
      this.form.status = row.status
      this.getUserRole(row)
    },
    save() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          const list = Object.assign({}, this.form.sysTenantUser)
          this.$store.dispatch('user/updateUser', list).then(() => {
            this.dialogClose()
          })
        }
      })
    },
    getUserRole(row) {
      this.$store
        .dispatch('user/getUserRole', {
          sysTenantUserId: row.id
        })
        .then((res) => {
          this.form.sysTenantRoleId = res.map((item) => {
            return item.id
          })
        })
    },
    dialogClose() {
      this.$refs['form'].resetFields()
      this.$emit('close')
      this.systemNodeFlag = true
    }
  }
}
</script>

<style>
.tree-box {
  max-height: 160px;
  overflow-y: auto;
}
</style>
