<!--
 * @Author: your name
 * @Date: 2022-02-22 15:34:29
 * @LastEditTime: 2022-02-22 18:39:26
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\views\product\authorize.vue
-->
<template>
  <el-dialog
    title="权限编辑"
    :visible="value"
    width="650px"
    @close="dialogClose"
  >
    <el-tree
      ref="tree"
      :data="getThree(menu.list)"
      show-checkbox
      default-expand-all
      node-key="id"
      highlight-current
      :props="defaultProps"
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
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogClose()">取 消</el-button>
      <el-button type="primary" @click="saveProduct">更 新</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { genTree } from '@/utils/common'
import { mapGetters } from 'vuex'
export default {
  name: 'SaveAuthorize',
  props: {
    value: {
      type: Boolean,
      default: false
    },
    current: {
      type: Object,
      default: () => {}
    }
  },
  computed: {
    ...mapGetters(['menu', 'product']),
    getThree() {
      return function(list) {
        return genTree('-1', list, 'parentId', 'id', 'orderNum')
      }
    }
  },
  watch: {
    current(list) {
      this.form = { ...list }
      this.systemNodeFlag = true
      this.$nextTick(() => {
        this.$refs.tree.setCheckedKeys(this.form.sysMenuIds)
        this.systemNodeFlag = false
      })
      delete this.form.createTime
      delete this.form.updateTime
      delete this.form.children
      delete this.form.parentMenu
    }
  },
  data() {
    return {
      form: {
        name: '',
        sysMenuIds: [],
        memo: '',
        relateDto: '',
        productStatus: 'off' // off,normal
      },
      defaultProps: {
        children: 'children',
        label: 'menuName'
      },
      systemNodeFlag: false
    }
  },
  mounted() {
    this.$store.dispatch('menu/getList')
  },
  methods: {
    saveProduct() {
      this.$store.dispatch('product/updateProduct', this.form).then((res) => {
        this.dialogClose()
      })
    },
    dialogClose() {
      this.$emit('close')
      this.systemNodeFlag = true
    },
    getCheckedKeys() {
      const arr = this.$refs.tree
        .getCheckedKeys()
        .concat(this.$refs.tree.getHalfCheckedKeys())
      this.form.sysMenuIds = arr
      console.log(this.form.sysMenuIds)
    }
  }
}
</script>

<style></style>
