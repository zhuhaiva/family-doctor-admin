<!--
 * @Author: your name
 * @Date: 2022-03-01 11:08:55
 * @LastEditTime: 2022-03-24 14:13:46
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\views\systenant\list\addProduct.vue
-->
<template>
  <el-dialog
    title="添加角色"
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
      <el-form-item label="角色名称" prop="sysRoleSaveDto.roleName">
        <el-input
          v-model="form.sysRoleSaveDto.roleName"
          type="text"
          placeholder="请输入角色名称"
        />
      </el-form-item>
      <el-form-item label="产品名称">
        <el-select
          v-model="selectProduct"
          style="width: 100%"
          placeholder="请选择"
        >
          <el-option
            v-for="(item, index) in productList"
            :key="index"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item v-if="selectProduct !== undefined" label="权限列表" prop="">
        <div style="max-height: 180px; overflow-y: auto;">
          <el-tree
            ref="tree"
            :data="getThree()"
            show-checkbox
            default-expand-all
            node-key="id"
            highlight-current
            :check-strictly="systemNodeFlag"
            @check="getCheckedKeys"
          >
            <span slot-scope="{ data }" class="custom-tree-node">
              <div class="treeElement">
                <svg-icon :icon-class="data.children ? 'folder-2' : 'folder'" />
                {{ data.menuName }}
              </div>
            </span>
          </el-tree>
        </div>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer px-3">
      <el-button @click="dialogClose()">取 消</el-button>
      <el-button type="primary" @click="save">添 加</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { genTree } from '@/utils/common'
import { mapGetters } from 'vuex'
export default {
  name: 'AddRole',
  props: {
    value: {
      type: Boolean,
      default: false
    },
    saveProductExtend: {
      type: Function,
      default: () => {}
    },
    close: {
      type: Function,
      default: () => {}
    }
  },
  computed: {
    ...mapGetters(['product', 'user']),
    getThree() {
      return function() {
        const list = this.productList.find(
          (item) => this.selectProduct === item.id
        )
        return genTree('-1', list.sysMenuResDtos, 'parentId', 'id', 'orderNum')
      }
    }
  },
  watch: {
    value(flag) {
      if (flag) {
        this.$store.dispatch('product/getList').then((res) => {
          this.productList = res
        })
      }
    },
    selectProduct(id) {
      const current = this.productList.find((item) => item.id === id)
      this.form.roleProductMenuSaveDtos = [
        {
          sysProductId: current.id,
          menuIds: current.sysMenuIds
        }
      ]
    }
  },
  data() {
    return {
      productList: [],
      selectProduct: undefined,
      systemNodeFlag: false,
      form: {
        sysRoleSaveDto: {
          roleName: '',
          roleSort: 0,
          status: 'normal'
        },
        roleProductMenuSaveDtos: [{}]
      },
      rules: {
        'roleProductMenuSaveDtos.roleName': [
          {
            required: true,
            message: '请输入角色名称',
            trigger: 'blue'
          }
        ],
        roleProductMenuSaveDtos: [
          {
            required: true,
            message: '请选择产品',
            trigger: 'blur'
          }
        ]
      }
    }
  },
  mounted() {},
  methods: {
    save() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          const list = Object.assign({}, this.form)
          this.$store.dispatch('user/addRole', list).then((res) => {
            this.dialogClose()
          })
        }
      })
    },
    setCheckedKeys(list) {
      this.$refs.tree.setCheckedKeys(list)
    },
    getCheckedKeys() {
      const arr = this.$refs.tree
        .getCheckedKeys()
        .concat(this.$refs.tree.getHalfCheckedKeys())
      this.form.roleProductMenuSaveDtos[0].menuIds = arr
    },
    dialogClose() {
      this.$refs['form'].resetFields()
      this.$emit('close')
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
