<!--
 * @Author: your name
 * @Date: 2022-02-23 13:57:03
 * @LastEditTime: 2022-03-10 17:50:35
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\views\system\product\index.vue
-->
<template>
  <div class="bg-white p-5">
    <Table :settings="{isSearch: true,ishighfittle: true}">
      <template #filter></template>
      <template #button>
        <el-button
          type="success"
          size="small"
          icon="el-icon-plus"
          @click="addProduct"
        >添加</el-button>
      </template>
      <template #table>
        <el-table
          :data="product.list"
          stripe
          :header-cell-style="{ background: '#f5f7fa', color: '#606266' }"
          style="width: 100%"
        >
          <el-table-column type="index" label="序号" width="80" align="center" />
          <el-table-column prop="name" label="产品名称" width="180" />
          <el-table-column prop="productStatus" label="状态" width="180">
            <template slot-scope="scope">
              <el-tag type="success">{{
                formmatStatus(scope.row.productStatus)
              }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="" label="权限" />
          <el-table-column fixed="right" label="操作" width="120">
            <template slot-scope="scope">
              <el-button
                type="text"
                size="mini"
                @click="editProduct(scope.row)"
              >编辑</el-button>
              <el-button
                type="text"
                size="mini"
                @click="saveAuthorize(scope.row)"
              >权限</el-button>
              <el-popconfirm
                title="确定要移除当前产品吗?"
                @onConfirm="deleteProduct(scope.row.id)"
              >
                <el-button
                  slot="reference"
                  type="text"
                  size="mini"
                  class="text-red-500 ml-2"
                >删除</el-button>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </Table>
    <add-product-form v-model="addformDialog" @close="addformDialog = false" />
    <edit-product-form
      v-model="editformDialog"
      :current="current"
      @close="editformDialog = false"
    />
    <authorize-form
      v-model="authorizeformDialog"
      :current="current"
      @close="authorizeformDialog = false"
    />
  </div>
</template>

<script>
import Table from '@/components/Table'
import { mapGetters } from 'vuex'
import AddProductForm from './add.vue'
import editProductForm from './edit.vue'
import authorizeForm from './authorize.vue'

export default {
  components: { Table, AddProductForm, editProductForm, authorizeForm },
  data() {
    return {
      addformDialog: false,
      editformDialog: false,
      authorizeformDialog: false,
      current: {},
      form: {
        name: ''
      }
    }
  },
  computed: {
    ...mapGetters(['product']),
    formmatStatus() {
      return function(val) {
        const obj = { off: '关闭', normal: '正常' }
        return obj[val]
      }
    }
  },
  watch: {},
  mounted() {
    this.$store.dispatch('product/getList')
  },
  methods: {
    // 添加产品
    addProduct() {
      this.addformDialog = true
    },
    // 打开编辑
    editProduct(item) {
      this.editformDialog = true
      this.current = item
    },
    // 授权
    saveAuthorize(item) {
      this.authorizeformDialog = true
      this.current = item
    },
    // 移除产品
    deleteProduct(id) {
      this.$store.dispatch('product/deleteProduct', id)
    }
  }
}
</script>

<style scoped></style>
