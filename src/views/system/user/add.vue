<!--
 * @Author: your name
 * @Date: 2022-03-01 11:08:55
 * @LastEditTime: 2022-03-24 14:48:13
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\views\systenant\list\addProduct.vue
-->
<template>
  <el-dialog
    title="添加用户"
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
      <el-form-item label="用户昵称" prop="sysUserSaveDto.nickName">
        <el-input
          v-model="form.sysUserSaveDto.nickName"
          placeholder="请输入用户昵称"
        />
      </el-form-item>
      <el-form-item label="手机号码" prop="sysUserSaveDto.phoneNumber">
        <el-input
          v-model="form.sysUserSaveDto.phoneNumber"
          placeholder="请输入手机号码"
        />
      </el-form-item>
      <el-form-item label="用户角色" prop="sysRoleIds">
        <el-select
          v-model="form.sysRoleIds"
          multiple
          collapse-tags
          placeholder="请选择"
          style="width: 100%"
        >
          <el-option
            v-for="(item, index) in user.roles"
            :key="index"
            :label="item.roleName"
            :value="item.sysRoleId"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="性别" prop="sex">
        <el-radio-group v-model="form.sysUserSaveDto.sex">
          <el-radio label="male">男</el-radio>
          <el-radio label="female">女</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input
          v-model="form.sysUserSaveDto.email"
          placeholder="请输入邮箱"
        />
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
  name: 'AddUser',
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
        sysUserSaveDto: {
          nickName: '',
          email: '',
          phoneNumber: '',
          sex: 'male',
          status: 'normal'
        },
        sysRoleIds: [],
        userRoleExtendSaveDtos: []
      },
      rules: {
        'sysUserSaveDto.nickName': [
          {
            required: true,
            message: '请输入用户昵称',
            trigger: 'blur'
          }
        ],
        'sysUserSaveDto.phoneNumber': [
          {
            required: true,
            message: '请输入手机号码',
            trigger: 'blur'
          }
        ],
        sysRoleIds: [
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
    save() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          const list = Object.assign({}, this.form)
          this.$store.dispatch('user/createUser', list).then(() => {
            this.dialogClose()
          })
        }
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
