<!--
 * @Author: your name
 * @Date: 2022-02-21 17:33:54
 * @LastEditTime: 2022-02-28 13:37:35
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\views\menu\index.vue
-->
<template>
  <div>
    <el-row :gutter="20">
      <el-col
        :span="6"
      ><div class="bg-white p-5">
        <div class="tree">
          <el-scrollbar style="height: 100%">
            <el-tree
              :data="menu.tree"
              node-key="id"
              :highlight-current="true"
              :default-expanded-keys="[currentId]"
              :expand-on-click-node="false"
              @node-click="ontreeClick"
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
          </el-scrollbar>
        </div>
      </div>
      </el-col>
      <el-col
        :span="18"
      ><div class="bg-white p-5">
        <div class="menu-bar mb-2">
          <el-button
            type="success"
            size="small"
            icon="el-icon-plus"
            @click="addMenu"
          >添加菜单</el-button>
        </div>
        <el-table
          :data="menu.menuTableData"
          row-key="id"
          stripe
          :header-cell-style="{ background: '#f5f7fa', color: '#606266' }"
          style="width: 100%"
          default-expand-all
          :tree-props="{ children: 'children' }"
        >
          >

          <el-table-column
            prop="menuType"
            label="菜单类型"
            width="120"
            align="center"
          >
            <template slot-scope="scope">
              {{ scope.row.menuType === 'catalog' ? '目录' : '资源' }}
            </template>
          </el-table-column>
          <el-table-column prop="menuName" label="菜单名称" width="140" />
          <el-table-column prop="antPath" label="菜单地址" />
          <el-table-column label="上级菜单" width="140">
            <template slot-scope="scope">{{
              reParentName(scope.row.parentId)
            }}</template>
          </el-table-column>
          <el-table-column
            prop="menuType"
            label="状态"
            width="120"
            align="center"
          >
            <template slot-scope="scope">
              {{
                scope.row.status === 'normal'
                  ? '正常'
                  : scope.row.status === 'hide'
                    ? '隐藏'
                    : '废弃'
              }}
            </template>
          </el-table-column>
          <el-table-column fixed="right" label="操作" width="120">
            <template slot-scope="scope">
              <el-button
                type="text"
                size="mini"
                @click="editMenu(scope.row)"
              >编辑</el-button>
              <el-popconfirm
                title="确定要移除当前菜单吗?"
                @onConfirm="deleteMenu(scope.row.id)"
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
      </div></el-col>
    </el-row>
    <add-menu-form v-model="addformDialog" @close="addformDialog = false" />
    <edit-menu-form
      v-model="editformDialog"
      :current="current"
      @close="editformDialog = false"
    />
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import AddMenuForm from './add.vue'
import EditMenuForm from './edit.vue'
export default {
  components: { AddMenuForm, EditMenuForm },
  data() {
    return {
      addformDialog: false,
      editformDialog: false,
      current: {},
      currentId: ''
    }
  },
  computed: {
    ...mapGetters(['menu']),
    reParentName() {
      return function(parentId) {
        const list = this.menu.list.find((item) => item.id === parentId)

        if (list !== undefined) {
          return list.menuName
        } else {
          return '顶级菜单'
        }
      }
    }
  },
  watch: {
    'menu.tree'() {
      this.filterTree()
    },
    currentId() {
      this.filterTree()
    }
  },
  mounted() {
    this.$store.dispatch('menu/getList')
  },
  methods: {
    filterTree() {
      const arr = []
      this.menu.tree.forEach((item) => {
        if (item.id === this.currentId) {
          arr.push(item)
        } else if (item.children) {
          item.children.forEach((k) => {
            if (k.id === this.currentId) {
              arr.push(k)
            }
          })
        }
      })
      this.$store.dispatch('menu/menuTableData', arr)
    },
    ontreeClick(data) {
      /* 树形菜单点击展开 */
      this.currentId = data.id
    },
    // 添加菜单
    addMenu() {
      this.addformDialog = true
    },
    // 打开编辑
    editMenu(item) {
      this.editformDialog = true
      this.current = item
    },
    // 移除菜单
    deleteMenu(id) {
      this.$store.dispatch('menu/deleteMenu', id)
    }
  }
}
</script>

<style scoped></style>
