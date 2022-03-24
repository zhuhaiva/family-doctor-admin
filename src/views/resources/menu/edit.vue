<!--
 * @Author: your name
 * @Date: 2022-02-22 15:34:29
 * @LastEditTime: 2022-02-28 09:28:43
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\views\menu\add.vue
-->
<template>
  <el-dialog
    title="添加菜单"
    :visible="value"
    width="650px"
    @close="dialogClose"
  >
    <el-form ref="form" :model="form" :rules="menu_rules" label-width="120px">
      <el-form-item label="父级菜单" prop="parentId">
        <el-select
          v-model="form.parentId"
          placeholder="请选择"
          style="width: 100%"
        >
          <el-option label="顶级菜单" value="-1" />
          <template  v-for="(item, index) in reperant()">
            <el-option           
            :key="index"
            :label="item.menuName"
            :value="item.id"
            v-if="item.id !== form.parentId"
          />
          </template>
          
        </el-select>
      </el-form-item>
      <el-form-item label="菜单名称" prop="menuName">
        <el-input v-model="form.menuName" />
      </el-form-item>
      <el-form-item label="序号" prop="orderNum">
        <el-input v-model="form.orderNum" />
      </el-form-item>
      <el-form-item label="图标">
        <el-input v-model="form.icon" />
      </el-form-item>

      <el-form-item label="菜单类型">
        <el-radio-group v-model="form.menuType">
          <el-radio
            v-for="item in menuTypeOption"
            :key="item.value"
            :label="item.value"
          >{{ item.label }}</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="菜单状态">
        <el-radio-group v-model="form.status">
          <el-radio
            v-for="item in menuStateOption"
            :key="item.value"
            :label="item.value"
          >{{ item.label }}</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="地址" prop="antPath">
        <el-input v-model="form.antPath" />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogClose()">取 消</el-button>
      <el-button type="primary" @click="saveMenu">添 加</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  name: 'AddMenu',
  props: {
    value: {
      type: Boolean,
      default: false
    },
    current: {
      type: Object,
      default: () => {}
    },
    close: {
      type: Function,
      default: () => {}
    }
  },
  watch: {
    current(list) {
      this.form = { ...list }
      delete this.form.children
      delete this.form.parentMenu
    }
  },
  computed: {
    ...mapGetters(['menu']),
    reperant() {
      return function() {
        if (this.menu.menuTableData.length > 0) {
          const list = this.menu.menuTableData[0]
          const arr = [
            {
              menuName: list.menuName,
              id: list.id
            }
          ]
          if (list.children) {
            list.children.forEach((item) => {
              arr.push({ menuName: item.menuName, id: item.id })
            })
          }
          return arr
        } else {
          return []
        }
      }
    }
  },
  data() {
    return {
      form: {
        antPath: '',
        parentId: '',
        menuName: '',
        orderNum: '',
        icon: '',
        menuType: 'catalog',
        status: 'normal',
        icon: ''
      },
      menu_rules: {
        orderNum: [
          {
            required: true,
            message: '请输入序号',
            trigger: 'blur'
          }
        ],
        menuName: [
          {
            required: true,
            message: '请输入菜单名称',
            trigger: 'blur'
          },
          {
            max: 20,
            message: '字符长度不能超过20个',
            trigger: 'blur'
          }
        ],
        menuType: [
          {
            required: true,
            message: '请选择菜单类型',
            trigger: 'blur'
          }
        ],
        parentId: [
          {
            required: true,
            message: '请输入父菜单',
            trigger: 'blur'
          }
          // {
          //   max: 11,
          //   message: "字符长度不能超过11个",
          //   trigger: "blur",
          // },
        ],
        antPath: [
          {
            required: true,
            message: '请输入菜单指向url',
            trigger: 'blur'
          },
          {
            max: 40,
            message: '字符长度不能超过40个',
            trigger: 'blur'
          }
        ]
      },
      menuTypeOption: [
        {
          label: '目录',
          value: 'catalog'
        },
        {
          label: '资源',
          value: 'resources'
        }
      ],
      menuStateOption: [
        {
          label: '正常',
          value: 'normal'
        },
        {
          label: '隐藏',
          value: 'hide'
        },
        {
          label: '作废',
          value: 'abandon '
        }
      ]
    }
  },
  methods: {
    saveMenu() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.$store.dispatch('menu/updateMenu', this.form).then((res) => {
            this.dialogClose()
          })
        }
      })
    },
    dialogClose() {
      this.$emit('close')
    }
  }
}
</script>

<style></style>
