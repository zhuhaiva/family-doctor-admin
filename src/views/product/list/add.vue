<!--
 * @Author: your name
 * @Date: 2022-02-22 15:34:29
 * @LastEditTime: 2022-03-23 16:23:32
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \yzb-manage\src\views\product\add.vue
-->
<template>
  <el-dialog
    title="添加产品"
    :visible="value"
    width="650px"
    @close="dialogClose"
  >
    <el-form
      ref="form"
      :model="form"
      :rules="product_rules"
      label-width="120px"
    >
      <el-form-item label="产品名称" prop="name">
        <el-input v-model="form.name" />
      </el-form-item>
      <el-form-item label="产品状态">
        <el-radio-group v-model="form.productStatus">
          <el-radio label="off">关闭</el-radio>
          <el-radio label="normal">正常</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="简介" prop="memo">
        <el-input
          v-model="form.memo"
          type="textarea"
          :rows="5"
          placeholder="请输入简介内容"
        />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogClose()">取 消</el-button>
      <el-button type="primary" @click="saveProduct">添 加</el-button>
    </div>
  </el-dialog>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  name: 'AddProduct',
  props: {
    value: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    ...mapGetters(['product'])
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
      product_rules: {
        name: [
          {
            required: true,
            message: '请输入产品名称',
            trigger: 'blur'
          },
          {
            max: 20,
            message: '字符长度不能超过20个',
            trigger: 'blur'
          }
        ]
      }
    }
  },
  methods: {
    saveProduct() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.$store
            .dispatch('product/addProduct', this.form)
            .then((res) => {
              this.dialogClose()
            })
        }
      })
    },
    dialogClose() {
      this.$refs['form'].resetFields()
      this.$emit('close')
    }
  }
}
</script>

<style></style>
