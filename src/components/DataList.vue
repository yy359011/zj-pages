<template>
  <div class="data-list-container">
    <div class="search-bar">
      <el-input
        v-model="searchQuery"
        placeholder="搜索"
        clearable
        style="width: 300px"
      >
        <template #prefix>
          <el-icon><Search /></el-icon>
        </template>
      </el-input>
      <el-button type="primary">高级搜索</el-button>
      <el-button type="primary" style="margin-left: auto">新增数据</el-button>
    </div>

    <el-table :data="tableData" style="width: 100%" class="data-table">
      <el-table-column prop="id" label="编号" width="80" />
      <el-table-column prop="chineseName" label="中文名" />
      <el-table-column prop="latinName" label="拉丁名" />
      <el-table-column prop="collector" label="采集人" width="120" />
      <el-table-column prop="collectDate" label="采集时间" width="120" />
      <el-table-column prop="location" label="采集地" />
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="scope">
          <el-button size="small" type="primary">查看</el-button>
          <el-button size="small">编辑</el-button>
          <el-button size="small" type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :page-sizes="[10, 20, 50, 100]"
      :total="total"
      layout="total, sizes, prev, pager, next, jumper"
      style="margin-top: 24px; justify-content: center"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Search } from '@element-plus/icons-vue'

const props = defineProps({
  type: String
})

const searchQuery = ref('')
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(100)

const tableData = ref([
  {
    id: 1,
    chineseName: '冬虫夏草',
    latinName: 'Ophiocordyceps sinensis',
    collector: '张三',
    collectDate: '2024-05-15',
    location: '云南省香格里拉市'
  },
  {
    id: 2,
    chineseName: '松口蘑',
    latinName: 'Tricholoma matsutake',
    collector: '李四',
    collectDate: '2024-04-20',
    location: '四川省甘孜州'
  },
  {
    id: 3,
    chineseName: '灵芝',
    latinName: 'Ganoderma lucidum',
    collector: '王五',
    collectDate: '2024-03-10',
    location: '浙江省杭州市'
  },
  {
    id: 4,
    chineseName: '木耳',
    latinName: 'Auricularia auricula-judae',
    collector: '赵六',
    collectDate: '2024-02-28',
    location: '福建省龙岩市'
  }
])
</script>

<style scoped lang="scss">
.search-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
  align-items: center;
}

.data-table {
  border-radius: 8px;
  overflow: hidden;
}
</style>
