<!--
 * @Author: your name
 * @Date: 2022-03-24 16:10:57
 * @LastEditTime: 2022-03-24 16:13:16
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \family-doctor-admin\src\views\empty\index.vue
-->
<template>
  <div>
    <h1 class="text-4xl">{{ title }}</h1>
  </div>
</template>

<script>
export default {
  data() {
    return {
      title: ''
    }
  },
  computed: {},
  watch: {},
  mounted() {
    this.title = this.$route.meta.title
  },
  methods: {}
}
</script>

<style scoped></style>
