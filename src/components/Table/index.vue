<template>
  <div v-loading="loading" class="see-tablewarp">
    <!--头部信息-->
    <div
      v-if="tableSettings.showHeader"
      class="see-table-header flex justify-between pb-3"
    >
      <!-- <div class="see-table__title"> -->
      <!-- <slot name="title" /> -->
      <!-- </div> -->
      <div class="see-table__left">
        <!--搜索框-->
        <div v-if="tableSettings.isSearch" class="fittle-list">
          <el-form :inline="true" size="small" class="demo-form-inline">
            <el-form-item>
              <el-select v-model="filter" placeholder="请选择" style="width: 120px;">
                <el-option label="全部" value="shanghai"></el-option>
                <el-option label="区域二" value="beijing"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-input
                v-model="searchText"
                clearable
                placeholder="请输入搜索条件"
                @keyup="tableSearch"
              >
                <i slot="prefix" class="el-input__icon el-icon-search" />
              </el-input>
            </el-form-item>
          </el-form>
        </div>
      </div>
      <!--功能按钮-->
      <div class="btn-group">
        <el-button
          v-if="tableSettings.downfileformat"
          size="small"
          icon="el-icon-document"
          @click="downfile"
        >下载数据</el-button>
        <el-button
          v-if="tableSettings.needrefresh"
          size="small"
          icon="el-icon-refresh-left"
          @click="refresh()"
        >刷新</el-button>
        <slot name="button" />
      </div>
    </div>
    <div
      v-if="tableSettings.ishighfittle || tableSettings.isSearch"
      class="flex justify-between padding-top-sm padding-bottom-sm"
    >
      <!--高级过滤筛选-->
      <div v-if="tableSettings.ishighfittle" class="fittle-more bg-gray">
        <slot name="highfittle" />
      </div>
      <div v-else />
    </div>
    <!--选项卡内容区-->
    <slot name="tabs" />
    <!--表格内容区-->
    <slot name="table" />
    <!--分页区-->
    <div v-if="tableSettings.pagination" class="pagination mt-3 text-right">
      <pagination
        :total="total"
        :page.sync="listQuery.page"
        :limit.sync="listQuery.limit"
        @pagination="changePage"
      />
    </div>
  </div>
</template>

<script>
import Pagination from '@/components/Pagination'
const _settings = {
  showHeader: true, // 显示顶部按钮栏
  downfileformat: false, // 导出数据格式，允许下载和打印数据
  isSearch: true, // 启用搜索
  ishighfittle: false, // 启用高级过滤
  pagination: true, // 使用分页功能
  needrefresh: true // 刷新按钮
}
export default {
  name: 'Table',
  components: { Pagination },
  props: {
    total: {
      type: Number,
      defalut: 0
    },
    settings: {
      type: Object,
      defalut: _settings
    },
    update: {
      type: Function,
      defalut: () => {}
    }
  },
  data() {
    return {
      listQuery: {
        page: 1,
        limit: 10
      },
      loading: false,
      tableSettings: {},
      searchText: '',
      filter:''
    }
  },
  watch: {
    settings: {
      immediate: true,
      handler() {
        this.tableSettings = Object.assign({}, _settings, this.settings)
      }
    }
  },
  methods: {
    changePage(page, limit) {
      // 分页改变
      this.$emit('update', {
        pageSize: limit,
        start: page,
        searchText: this.searchText
      })
    },
    refresh() {
      this.$emit('update', {
        pageSize: this.listQuery.limit,
        start: this.listQuery.page,
        searchText: this.searchText
      })
    },
    tableSearch() {},
    downfile() {
      // 下载数据
      const _list = this.tableSettings.downfileformat
      const _nameArr = Object.keys(_list)
      const title = '数据下载'
      const $a = document.createElement('a')
      const downTableList = []
      for (var item in _list) {
        if (typeof _list[item] === 'object') {
          downTableList.push(_list[item].title)
        } else {
          downTableList.push(_list[item])
        }
      }
      this.tableData.forEach((element) => {
        _nameArr.forEach((item, index) => {
          downTableList.push(
            (index == 0 ? '\n' : '') + this.format(_list[item], element[item])
          )
        })
      })
      const tableStr = encodeURIComponent(downTableList.join(','))
      $a.setAttribute('download', title + '.csv')
      $a.setAttribute('href', `data:text/csv;charset=utf-8,\ufeff${tableStr}`)
      $a.click()
    }
  }
}
</script>

<style lang="scss" scoped>
.see-tablewarp {
  .fittle-list .el-form-item {
    margin-bottom: 0;
  }
  ::v-deep table th {
    background-color: #eff3f8;
  }
  .see-table__title {
    font-weight: 500;
    font-size: 15px;
    line-height: 32px;
    color: #161823;
  }
  .see-table-header {
    border-bottom: 1px solid #f2f2f2;
  }
  ::v-deep .el-tabs__nav-wrap::after {
    height: 0px;
  }
  ::v-deep .el-tabs__header {
    margin: 3px 0 12px 0;
  }
  ::v-deep .el-tabs__item.is-active {
    color: var(--el-color-primary);
  }
  ::v-deep .el-tabs__item {
    color: #16182380;
    padding: 0 15px;
  }
  .pagination {
    display: inline-block;
    width: 100%;
  }
}
</style>
