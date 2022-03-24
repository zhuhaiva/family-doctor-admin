<!--
 * @Author: your name
 * @Date: 2022-03-08 15:03:38
 * @LastEditTime: 2022-03-24 10:14:09
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\views\system\roles\setrole.vue
-->
<template>
  <el-dialog
    title="权限编辑"
    :visible="value"
    width="650px"
    @close="dialogClose"
  >
    <el-row :gutter="5">
      <el-col :span="8">
        <el-card
          shadow="never"
          :body-style="{
            height: '390px',
            overflow: 'hidden',
            'overflow-y': 'auto'
          }"
        >
          <div slot="header" class="clearfix">
            <span>产品名称</span>
          </div>
          <div class="">
            <el-tree
              :data="tableData"
              :props="defaultProps"
              highlight-current
              @node-click="ProductClick"
            >
              <span slot-scope="{ data }" class="custom-tree-node">
                <div class="treeElement">
                  <svg-icon icon-class="file" />
                  {{ data.name }}
                </div>
              </span>
            </el-tree>
          </div>
        </el-card>
      </el-col>
      <el-col :span="16">
        <el-card
          shadow="never"
          :body-style="{
            height: '390px',
            overflow: 'hidden',
            'overflow-y': 'auto'
          }"
        >
          <div slot="header" class="clearfix">
            <span>用户产品权限设置</span>
          </div>
          <div class="">
            <el-tree
              ref="tree"
              :data="getThree(menuList1)"
              show-checkbox
              default-expand-all
              node-key="id"
              highlight-current
              :check-strictly="systemNodeFlag"
              @check="getCheckedKeys"
            >
              <span slot-scope="{ data }" class="custom-tree-node">
                <div class="treeElement">
                  <svg-icon
                    :icon-class="data.children ? 'folder-2' : 'folder'"
                  />
                  {{ data.menuName }}
                </div>
              </span>
            </el-tree>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <div slot="footer" class="dialog-footer px-3">
      <el-button @click="dialogClose()">取 消</el-button>
      <el-button type="primary" @click="save">更 新</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { genTree } from '@/utils/common'
import { mapGetters } from 'vuex'
export default {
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
  data() {
    return {
      tableData: [],
      selectProduct: [],
      form: {
        sysTenantRoleUpdateDto: {
          roleName: '',
          roleSort: 0,
          status: 'normal'
        },
        roleProductMenuUpdateDtos: [
          {
            sysTenantRoleProductMenuId: 0,
            sysProductId: 0,
            menuIds: [],
            status: 'normal'
          }
        ]
      },
      menuList: [],
      menuList1: [],
      productList: [],
      systemNodeFlag: false,
      defaultProps: {
        label: 'name'
      },
      sysProductId: '' // 当前点击的产品id
    }
  },
  computed: {
    ...mapGetters(['menu', 'product', 'user']),
    getThree() {
      return function(list) {
        return genTree('-1', list, 'parentId', 'id', 'orderNum')
      }
    }
  },
  watch: {
    menuList(val) {
      this.menuList1 = this.menu.list.filter((item) =>
        val.some((ele) => ele === item.id)
      )
    },
    selectProduct(list) {
      const arr = list.map((val) => {
        const current = this.productList.find(
          (item) => item.sysProductId === val.sysProductId
        )
        return {
          name: current.name,
          sysProductId: current.sysProductId,
          menuIds: val.menuIds,
          sysTenantRoleProductMenuId: val.sysTenantRoleProductMenuId,
          status: val.status
        }
      })
      this.tableData = arr
      this.form.roleProductMenuUpdateDtos = arr
    }
  },
  mounted() {
    // this.$store
    //   .dispatch('systenant/getTenantProduct', { tenantId: this.user.tenantId })
    //   .then((res) => {
    //     this.productList = res
    //   })
    this.$store.dispatch('menu/getList')
  },
  methods: {
    openEdit(row) {
      // this.form = Object.assign({}, row)
      this.form.sysTenantRoleUpdateDto.roleName = row.roleName
      this.form.sysTenantRoleUpdateDto.roleSort = row.roleSort
      this.form.sysTenantRoleUpdateDto.status = row.status
      this.form.sysTenantRoleUpdateDto.sysTenantRoleId = row.sysTenantRoleId
      this.selectProduct = row.roleProductMenuSaveDtos
    },
    ProductClick(data) {
      console.log(data)
      this.menuList = data.menuIds
      this.sysProductId = data.sysProductId
      this.setCheckedKeys(data.menuIds)
    },
    save() {
      const list = Object.assign({ }, this.form)
      this.$store.dispatch('user/updateRole', list).then((res) => {
        this.dialogClose()
      })
    },
    dialogClose() {
      // this.$refs['form'].resetFields()
      this.tableData = []
      this.menuList1 = []
      this.$emit('close')
    },
    setCheckedKeys(list) {
      this.$refs.tree.setCheckedKeys(list)
    },
    getCheckedKeys() {
      console.log(this.form)
      const arr = this.$refs.tree
        .getCheckedKeys()
        .concat(this.$refs.tree.getHalfCheckedKeys())
      const index = this.form.roleProductMenuUpdateDtos.findIndex(item => {
        return item.sysProductId === this.sysProductId
      })
      this.form.roleProductMenuUpdateDtos[index].menuIds = arr
      delete this.form.roleProductMenuUpdateDtos[index].name
    }
  }
}
</script>

<style scoped></style>
