<template>
  <div class="public-data-page">
    <div class="hero-section">
      <div class="hero-bg"></div>
      <div class="hero-content">
        <h1 class="hero-title">对外公开数据</h1>
        <p class="hero-description">向公众开放的所有标本和研究数据的展示平台</p>
      </div>
    </div>

    <div class="content-wrapper">
      <div v-if="mainTab === 'list'" class="page-content">
        <div class="view-switcher">
          <div class="search-bar">
            <el-input v-model="searchQuery" placeholder="搜索" clearable class="custom-search-input">
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
            <el-button type="primary" class="custom-search-btn">搜索</el-button>
            <el-button class="advanced-search-btn" @click="showAdvancedSearch = true">高级搜索</el-button>
          </div>
          <div class="filter-controls">
            <div class="category-tabs">
              <span class="category-label">分类：</span>
              <span 
                v-for="tab in categoryTabs" 
                :key="tab.value"
                :class="['category-tab', { active: dataTypeTab === tab.value }]"
                @click="dataTypeTab = tab.value"
              >
                {{ tab.label }}
              </span>
            </div>
            <div class="view-controls">
              <el-button :type="viewMode === 'grid' ? 'primary' : 'default'" class="view-btn" @click="viewMode = 'grid'">
                <el-icon><Grid /></el-icon>
                卡片视图
              </el-button>
              <el-button :type="viewMode === 'list' ? 'primary' : 'default'" class="view-btn" @click="viewMode = 'list'">
                <el-icon><List /></el-icon>
                列表视图
              </el-button>
            </div>
          </div>
        </div>

        <div v-if="viewMode === 'grid'" class="data-container grid">
          <div 
            v-for="item in paginatedData" 
            :key="item.id" 
            class="data-card"
            @click="viewDetail(dataTypeTab, item)"
          >
            <div class="card-image">
              <img :src="getImageUrl(item)" :alt="item.chineseName || item.strainNo || item.sampleNo" />
              <span class="tag">{{ getTagLabel(item) }}</span>
              <span v-if="item.isTypeSpecimen === '是'" class="tag type-specimen-tag">模式标本</span>
              <span class="click-indicator">点击查看</span>
            </div>
            <div class="card-content">
              <h3>{{ getItemTitle(item) }}</h3>
              <p class="latin-name">{{ getItemLatinName(item) }}</p>
              <div class="card-info">
                <div class="info-item">
                  <span class="info-label">采集号</span>
                  <span class="info-value">{{ item.collectionNumber || item.strainNo || item.sampleNo || '-' }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">采集人</span>
                  <span class="info-value">{{ item.collector || '-' }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">采集时间</span>
                  <span class="info-value">{{ item.collectDate || item.collectTime || '-' }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">采集地</span>
                  <span class="info-value">{{ item.location || '-' }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="pagination-container">
            <el-pagination
              v-model:current-page="currentPage"
              :page-size="pageSize"
              :total="syncedDataList.length"
              layout="prev, pager, next, jumper, total"
              background
              @current-change="handlePageChange"
            />
          </div>
        </div>

        <div v-else class="table-view">
          <el-table :data="syncedDataList" style="width: 100%" class="data-table" @row-click="viewDetail(dataTypeTab, $event)">
            <el-table-column label="图片" width="80">
              <template #default="{ row }">
                <img :src="getImageUrl(row)" class="table-thumbnail" />
              </template>
            </el-table-column>
            <el-table-column label="类型" width="120">
              <template #default="{ row }">
                <span class="table-tag">{{ getTagLabel(row).replace('标本', '') }}</span>
                <span v-if="row.isTypeSpecimen === '是'" class="table-tag type-specimen-tag">模式标本</span>
              </template>
            </el-table-column>
            <el-table-column prop="collectionNumber" label="采集号" width="150" />
            <el-table-column prop="chineseName" label="中文名" width="150" />
            <el-table-column prop="latinName" label="拉丁名" min-width="180">
              <template #default="{ row }">
                <span class="latin-text">{{ row.latinName || (row.genusName && row.speciesEpithet ? `${row.genusName} ${row.speciesEpithet}` : '-') }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="collector" label="采集人" width="120" />
            <el-table-column prop="collectDate" label="采集时间" width="150" />
            <el-table-column prop="location" label="采集地" min-width="180" />
            <el-table-column label="操作" width="100" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" size="small" @click.stop="viewDetail(dataTypeTab, row)">查看</el-button>
              </template>
            </el-table-column>
          </el-table>

          <div class="pagination-container">
            <el-pagination
              v-model:current-page="currentPage"
              :page-size="pageSize"
              :total="syncedDataList.length"
              layout="prev, pager, next, jumper, total"
              background
              @current-change="handlePageChange"
            />
          </div>
        </div>
      </div>

      <div v-else-if="mainTab === 'statistics'" class="page-content">
        <div class="statistics-section">
          <h3 class="section-title">分类统计</h3>
          
          <div class="stat-category">
            <h4 class="stat-category-title">物种统计</h4>
            <div class="stat-cards">
              <div class="stat-card">
                <div class="stat-card-content">
                  <div class="stat-icon">
                    <el-icon size="32"><Grid /></el-icon>
                  </div>
                  <div class="stat-info">
                    <div class="stat-value">{{ stats.totalSpecies }}</div>
                    <div class="stat-label">总物种数量</div>
                  </div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-card-content">
                  <div class="stat-icon edible">
                    <el-icon size="32"><Food /></el-icon>
                  </div>
                  <div class="stat-info">
                    <div class="stat-value">{{ stats.edibleSpecies }}</div>
                    <div class="stat-label">食用菌物种</div>
                  </div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-card-content">
                  <div class="stat-icon medicinal">
                    <el-icon size="32"><FirstAidKit /></el-icon>
                  </div>
                  <div class="stat-info">
                    <div class="stat-value">{{ stats.medicinalSpecies }}</div>
                    <div class="stat-label">药用真菌物种</div>
                  </div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-card-content">
                  <div class="stat-icon toxic">
                    <el-icon size="32"><Warning /></el-icon>
                  </div>
                  <div class="stat-info">
                    <div class="stat-value">{{ stats.toxicSpecies }}</div>
                    <div class="stat-label">有毒真菌物种</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="stat-category">
            <h4 class="stat-category-title">标本统计</h4>
            <div class="stat-cards">
              <div class="stat-card">
                <div class="stat-card-content">
                  <div class="stat-icon">
                    <el-icon size="32"><Document /></el-icon>
                  </div>
                  <div class="stat-info">
                    <div class="stat-value">{{ stats.totalSpecimens }}</div>
                    <div class="stat-label">总标本数量</div>
                  </div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-card-content">
                  <div class="stat-icon edible">
                    <el-icon size="32"><Food /></el-icon>
                  </div>
                  <div class="stat-info">
                    <div class="stat-value">{{ stats.edibleSpecimens }}</div>
                    <div class="stat-label">食用菌标本</div>
                  </div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-card-content">
                  <div class="stat-icon medicinal">
                    <el-icon size="32"><FirstAidKit /></el-icon>
                  </div>
                  <div class="stat-info">
                    <div class="stat-value">{{ stats.medicinalSpecimens }}</div>
                    <div class="stat-label">药用真菌标本</div>
                  </div>
                </div>
              </div>
              <div class="stat-card">
                <div class="stat-card-content">
                  <div class="stat-icon toxic">
                    <el-icon size="32"><Warning /></el-icon>
                  </div>
                  <div class="stat-info">
                    <div class="stat-value">{{ stats.toxicSpecimens }}</div>
                    <div class="stat-label">有毒真菌标本</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="statistics-section">
          <div class="section-header">
            <h3 class="section-title">科属分布统计</h3>
            <el-select v-model="familyTopN" @change="updateFamilyData" style="width: 120px">
              <el-option label="Top 10" :value="10" />
              <el-option label="Top 20" :value="20" />
              <el-option label="Top 30" :value="30" />
              <el-option label="Top 50" :value="50" />
            </el-select>
          </div>
          <div class="chart-container" ref="familyChartRef"></div>
        </div>

        <div class="statistics-section">
          <h3 class="section-title">趋势与分布统计</h3>
          <el-tabs v-model="trendTab" class="sub-tabs">
            <el-tab-pane label="月度采集趋势" name="monthly">
              <div class="chart-container" ref="monthlyChartRef"></div>
            </el-tab-pane>
            <el-tab-pane label="季节采集分布" name="seasonal">
              <div class="chart-container" ref="seasonalChartRef"></div>
            </el-tab-pane>
            <el-tab-pane label="海拔段分布" name="altitude">
              <div class="chart-container" ref="altitudeChartRef"></div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>

      <div v-else-if="mainTab === 'blast'" class="page-content">
        <div class="blast-section">
          <h3 class="section-title">序列比对</h3>
          
          <div class="blast-options">
            <el-radio-group v-model="blastType">
              <el-radio label="local">本地 BLAST</el-radio>
              <el-radio label="ncbi">在线 BLAST (NCBI)</el-radio>
            </el-radio-group>
          </div>

          <div v-if="blastType === 'local'" class="blast-form">
            <el-form label-position="top">
              <el-form-item label="输入序列">
                <el-input
                  v-model="blastSequence"
                  type="textarea"
                  :rows="8"
                  placeholder="请输入 FASTA 格式序列"
                />
              </el-form-item>
              
              <el-form-item label="选择数据库">
                <el-checkbox-group v-model="selectedDatabases">
                  <el-checkbox label="Fungi_ITS (2995 序列)" />
                  <el-checkbox label="Fungi_LSU (1245 序列)" />
                  <el-checkbox label="自定义数据库" />
                </el-checkbox-group>
              </el-form-item>

              <el-form-item>
                <el-button type="primary" @click="runLocalBlast">进行比对</el-button>
                <el-button @click="createCustomDatabase">创建自定义数据库</el-button>
              </el-form-item>
            </el-form>
          </div>

          <div v-else class="blast-form">
            <div class="blast-note">
              <el-icon><InfoFilled /></el-icon>
              <p>点击下方按钮将跳转至 NCBI 的在线 BLAST 服务</p>
            </div>
            <el-button type="primary" @click="goToNCBI">前往 NCBI BLAST</el-button>
          </div>

          <div v-if="showBlastResults" class="blast-results">
            <h4 class="results-title">比对结果</h4>
            <el-alert title="正在处理中..." type="info" description="这可能需要一些时间，取决于序列大小和数据库大小。">
              <template #icon>
                <el-icon class="is-loading"><Loading /></el-icon>
              </template>
            </el-alert>
            <div class="results-note">
              <p>页面将在 BLAST 完成后自动更新。您可以收藏此页面稍后回来查看，或分享链接给他人。</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 系统发育树模块 -->
      <div v-else-if="mainTab === 'phylogenetic'" class="page-content">
        <div class="phylogenetic-section">
          <h3 class="section-title">系统发育树</h3>
          <p class="section-description">基于序列数据生成系统发育树，用于分析物种进化关系</p>
          
          <div class="phylogenetic-content">
            <!-- 左侧：输入区域 -->
            <div class="input-section">
              <el-tabs v-model="inputMethod" class="phylogenetic-tabs">
                <el-tab-pane label="从数据库选择" name="database">
                  <div class="database-section">
                    <div class="sequence-list">
                      <el-checkbox-group v-model="selectedSequences">
                        <div v-for="seq in availableSequences" :key="seq.id" class="sequence-item">
                          <el-checkbox :value="seq.id">
                            <span class="seq-name">{{ seq.name }}</span>
                            <span class="seq-info">{{ seq.species }} | {{ seq.length }}bp</span>
                          </el-checkbox>
                        </div>
                      </el-checkbox-group>
                    </div>
                  </div>
                </el-tab-pane>
                <el-tab-pane label="粘贴FASTA序列" name="fasta">
                  <div class="fasta-section">
                    <el-input
                      v-model="fastaInput"
                      type="textarea"
                      :rows="15"
                      placeholder=">seq1
ATCGGCTA
>seq2
ATCGGCGA"
                      class="fasta-input"
                    />
                  </div>
                </el-tab-pane>
              </el-tabs>
              
              <div class="params-section">
                <h4>参数设置</h4>
                <el-form :model="treeParams" label-width="120px">
                  <el-form-item label="算法">
                    <el-select v-model="treeParams.algorithm" placeholder="选择算法">
                      <el-option label="邻接法(NJ)" value="nj" />
                      <el-option label="最大简约法(MP)" value="mp" />
                      <el-option label="最大似然法(ML)" value="ml" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="建树方法">
                    <el-select v-model="treeParams.method" placeholder="选择方法">
                      <el-option label="UPGMA" value="upgma" />
                      <el-option label="Neighbor-Joining" value="nj" />
                    </el-select>
                  </el-form-item>
                </el-form>
              </div>
              
              <div class="action-section">
                <el-button type="primary" size="large" @click="buildTree" :disabled="!canBuildTree">
                  构建系统发育树
                </el-button>
                <el-button size="large" @click="resetTree">重置</el-button>
              </div>
            </div>
            
            <!-- 右侧：结果展示 -->
            <div class="result-section">
              <div v-if="!treeBuilt" class="tree-placeholder">
                <el-icon size="80" color="#009B63"><Connection /></el-icon>
                <p class="placeholder-text">系统发育树可视化区域</p>
                <p class="placeholder-hint">选择序列数据后点击"构建系统发育树"</p>
              </div>
              <div v-else class="tree-result">
                <div class="tree-canvas">
                  <div class="tree-display">
                    <div class="tree-node root">
                      <div class="node-circle"></div>
                      <div class="node-label">Root</div>
                      <div class="node-children">
                        <div class="tree-node">
                          <div class="node-circle"></div>
                          <div class="node-label">Agaricus</div>
                          <div class="node-children">
                            <div class="tree-node leaf">
                              <div class="node-circle"></div>
                              <div class="node-label">A.bisporus</div>
                            </div>
                            <div class="tree-node leaf">
                              <div class="node-circle"></div>
                              <div class="node-label">A.campestris</div>
                            </div>
                          </div>
                        </div>
                        <div class="tree-node">
                          <div class="node-circle"></div>
                          <div class="node-label">Lentinus</div>
                          <div class="node-children">
                            <div class="tree-node leaf">
                              <div class="node-circle"></div>
                              <div class="node-label">L.edodes</div>
                            </div>
                            <div class="tree-node leaf">
                              <div class="node-circle"></div>
                              <div class="node-label">L.tigrinus</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="tree-actions">
                  <el-button type="primary" size="small">导出PNG</el-button>
                  <el-button size="small">导出SVG</el-button>
                  <el-button size="small">导出Newick</el-button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <el-dialog v-model="showAdvancedSearch" title="高级搜索" width="900px" :close-on-click-modal="false">
        <div class="advanced-search">
          <div class="search-rows">
            <div class="section-header">
              <span class="section-title">搜索条件</span>
              <el-button type="primary" size="small" @click="addSearchRow">
                <el-icon><Plus /></el-icon>
                添加条件
              </el-button>
            </div>

            <div class="search-rows-container">
              <div v-for="(row, index) in searchRows" :key="row.id" class="search-row">
                <div class="row-id">
                  <el-tag size="small" type="success">{{ row.id }}</el-tag>
                </div>

                <div class="logic-operator" v-if="index > 0">
                  <el-select v-model="row.logicOperator" size="small" placeholder="逻辑" style="width:100%">
                    <el-option label="And" value="AND" />
                    <el-option label="Or" value="OR" />
                    <el-option label="And Not" value="AND_NOT" />
                    <el-option label="Or Not" value="OR_NOT" />
                  </el-select>
                </div>
                <div class="logic-operator-placeholder" v-else></div>

                <div class="field-selector">
                  <el-select v-model="row.field" size="small" placeholder="选择字段" style="width:100%">
                    <el-option-group label="基础信息">
                      <el-option v-for="field in searchFields.basic" :key="field.value" :label="field.label" :value="field.value" />
                    </el-option-group>
                    <el-option-group label="项目信息">
                      <el-option v-for="field in searchFields.project" :key="field.value" :label="field.label" :value="field.value" />
                    </el-option-group>
                    <el-option-group label="分类信息">
                      <el-option v-for="field in searchFields.taxonomy" :key="field.value" :label="field.label" :value="field.value" />
                    </el-option-group>
                    <el-option-group label="地理环境">
                      <el-option v-for="field in searchFields.geography" :key="field.value" :label="field.label" :value="field.value" />
                    </el-option-group>
                    <el-option-group label="形态特征">
                      <el-option v-for="field in searchFields.morphology" :key="field.value" :label="field.label" :value="field.value" />
                    </el-option-group>
                    <el-option-group label="备注信息">
                      <el-option value="remarks" label="备注" />
                    </el-option-group>
                  </el-select>
                </div>

                <div class="operator-selector">
                  <el-select v-model="row.operator" size="small" placeholder="操作符" style="width:100%">
                    <el-option v-for="op in operators" :key="op.value" :label="op.label" :value="op.value" />
                  </el-select>
                </div>

                <div class="keyword-input">
                  <el-select v-if="row.field === 'isTypeSpecimen'" v-model="row.keyword" size="small" placeholder="选择" style="width:100%">
                    <el-option label="是" value="是" />
                    <el-option label="否" value="否" />
                  </el-select>
                  <el-input v-else v-model="row.keyword" size="small" placeholder="输入关键词" />
                </div>

                <div class="row-actions">
                  <el-button type="danger" size="small" circle @click="removeSearchRow(row.id)" v-if="searchRows.length > 1">
                    <el-icon><Delete /></el-icon>
                  </el-button>
                </div>
              </div>
            </div>
          </div>

          <div class="dialog-footer">
            <el-button @click="showAdvancedSearch = false">取消</el-button>
            <el-button type="primary" @click="executeSearch">
              <el-icon><Search /></el-icon>
              执行搜索
            </el-button>
          </div>
        </div>
      </el-dialog>

      <el-dialog v-model="showPhylogeneticTree" title="系统发育树" width="900px">
        <div class="tree-placeholder">
          <el-icon size="96" color="#009B63"><Connection /></el-icon>
          <p>系统发育树可视化区域</p>
          <el-button type="primary" style="margin-top: 16px">选择序列数据</el-button>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Search, Grid, List, DataLine, TrendCharts, PieChart, Histogram, Upload, Connection, Location, InfoFilled, Loading, Food, FirstAidKit, Warning, Document, Plus, Delete } from '@element-plus/icons-vue'
import * as echarts from 'echarts'

const router = useRouter()
const route = useRoute()

const mainTab = ref('list')
const dataTypeTab = ref('all')
const trendTab = ref('monthly')
const viewMode = ref('grid')

const categoryTabs = [
  { label: '全部', value: 'all' },
  { label: '真菌标本', value: 'fungi' },
  { label: '地衣标本', value: 'lichen' },
  { label: '菌种数据', value: 'strain' },
  { label: '扩增子数据', value: 'amplicon' }
]

const searchQuery = ref('')
const showAdvancedSearch = ref(false)

let searchRowCounter = 0
const operators = [
  { label: '包含', value: 'contains' },
  { label: '等于', value: 'equals' },
  { label: '不等于', value: 'notEquals' },
  { label: '开始于', value: 'startsWith' },
  { label: '结束于', value: 'endsWith' },
  { label: '大于', value: 'greaterThan' },
  { label: '小于', value: 'lessThan' }
]

const searchFields = {
  basic: [
    { label: '俗名', value: 'commonName' },
    { label: '馆藏号', value: 'collectionNumber' },
    { label: '采集地', value: 'collectionLocation' },
    { label: '采集人', value: 'collector' },
    { label: '采集编号', value: 'collectionID' },
    { label: '采集时间', value: 'collectionDate' },
    { label: '模式标本', value: 'isTypeSpecimen' }
  ],
  project: [
    { label: '项目级别', value: 'projectLevel' },
    { label: '项目类型', value: 'projectType' },
    { label: '项目负责人', value: 'projectLeader' },
    { label: '项目名称', value: 'projectName' },
    { label: '项目编号', value: 'projectNumber' },
    { label: '子课题名称', value: 'subTopicName' },
    { label: '子课题编号', value: 'subTopicNumber' },
    { label: '子课题负责人', value: 'subTopicLeader' }
  ],
  taxonomy: [
    { label: '门', value: 'phylum' },
    { label: '纲', value: 'class' },
    { label: '目', value: 'order' },
    { label: '科', value: 'family' },
    { label: '属', value: 'genus' },
    { label: '种', value: 'species' }
  ],
  geography: [
    { label: '海拔', value: 'elevation' },
    { label: '经度', value: 'longitude' },
    { label: '纬度', value: 'latitude' },
    { label: '生境', value: 'habitat' },
    { label: '树种', value: 'treeSpecies' },
    { label: '气候带', value: 'climateZone' }
  ],
  morphology: [
    { label: '菌盖', value: 'cap' },
    { label: '菌盖菌肉', value: 'capFlesh' },
    { label: '菌褶(管)', value: 'gills' },
    { label: '菌柄', value: 'stem' },
    { label: '菌柄菌肉', value: 'stemFlesh' },
    { label: '气味', value: 'smell' },
    { label: '其他', value: 'otherMorphology' }
  ]
}

const searchRows = ref([
  { id: 'S0', field: '', operator: 'contains', keyword: '', logicOperator: 'AND' }
])

const currentPage = ref(1)
const pageSize = ref(10)

const stats = ref({
  totalSpecies: 456,
  edibleSpecies: 128,
  medicinalSpecies: 98,
  toxicSpecies: 45,
  totalSpecimens: 1523,
  edibleSpecimens: 542,
  medicinalSpecimens: 387,
  toxicSpecimens: 135
})

const familyTopN = ref(20)

const familyChartRef = ref(null)
const monthlyChartRef = ref(null)
const seasonalChartRef = ref(null)
const altitudeChartRef = ref(null)
let familyChart = null
let monthlyChart = null
let seasonalChart = null
let altitudeChart = null

const familyData = [
  { name: '伞菌科', value: 128 },
  { name: '牛肝菌科', value: 87 },
  { name: '红菇科', value: 76 },
  { name: '口蘑科', value: 65 },
  { name: '蜡伞科', value: 48 },
  { name: '多孔菌科', value: 35 },
  { name: '鬼笔科', value: 28 },
  { name: '其他科', value: 89 }
]

const monthlyData = [
  { month: '1月', count: 35 },
  { month: '2月', count: 28 },
  { month: '3月', count: 45 },
  { month: '4月', count: 78 },
  { month: '5月', count: 125 },
  { month: '6月', count: 178 },
  { month: '7月', count: 225 },
  { month: '8月', count: 198 },
  { month: '9月', count: 145 },
  { month: '10月', count: 89 },
  { month: '11月', count: 52 },
  { month: '12月', count: 28 }
]

const seasonalData = [
  { name: '春季', value: 256 },
  { name: '夏季', value: 589 },
  { name: '秋季', value: 498 },
  { name: '冬季', value: 180 }
]

const altitudeData = [
  { range: '0-500m', count: 135 },
  { range: '500-1000m', count: 245 },
  { range: '1000-1500m', count: 387 },
  { range: '1500-2000m', count: 356 },
  { range: '2000-2500m', count: 208 },
  { range: '2500m以上', count: 92 }
]

const blastType = ref('local')
const blastSequence = ref('')
const selectedDatabases = ref(['Fungi_ITS (2995 序列)'])
const showBlastResults = ref(false)

const showPhylogeneticTree = ref(false)

// 系统发育树相关
const inputMethod = ref('database')
const selectedSequences = ref([])
const fastaInput = ref('')
const treeParams = ref({
  algorithm: 'nj',
  method: 'nj'
})
const treeBuilt = ref(false)

const availableSequences = ref([
  { id: 1, name: 'ITS_Seq_001', species: 'Tricholoma matsutake', length: 650 },
  { id: 2, name: 'ITS_Seq_002', species: 'Termitomyces albuminosus', length: 620 },
  { id: 3, name: 'ITS_Seq_003', species: 'Boletus edulis', length: 680 },
  { id: 4, name: 'ITS_Seq_004', species: 'Lentinus edodes', length: 640 },
  { id: 5, name: 'ITS_Seq_005', species: 'Agaricus bisporus', length: 630 },
  { id: 6, name: 'ITS_Seq_006', species: 'Agaricus campestris', length: 635 }
])

const canBuildTree = computed(() => {
  if (inputMethod.value === 'database') {
    return selectedSequences.value.length >= 2
  } else {
    return fastaInput.value.trim().split('>').filter(s => s.trim()).length >= 2
  }
})

const buildTree = () => {
  ElMessage.success('系统发育树构建中...')
  setTimeout(() => {
    treeBuilt.value = true
    ElMessage.success('系统发育树构建完成！')
  }, 1500)
}

const resetTree = () => {
  treeBuilt.value = false
  selectedSequences.value = []
  fastaInput.value = ''
}

const fungiList = ref([
  { id:1, collectionNumber:'PUB-FUNGI-2024-001', chineseName:'松茸', latinName:'Tricholoma matsutake', collector:'张三', collectDate:'2024-01-15', location:'云南昆明', status:'synced', isTypeSpecimen:'是' },
  { id:2, collectionNumber:'PUB-FUNGI-2024-002', chineseName:'鸡枞', latinName:'Termitomyces albuminosus', collector:'李四', collectDate:'2024-02-20', location:'云南大理', status:'synced', isTypeSpecimen:'否' },
  { id:3, collectionNumber:'PUB-FUNGI-2024-003', chineseName:'冬虫夏草', latinName:'Ophiocordyceps sinensis', collector:'王五', collectDate:'2024-03-10', location:'西藏拉萨', status:'synced', isTypeSpecimen:'是' },
  { id:4, collectionNumber:'PUB-FUNGI-2024-004', chineseName:'牛肝菌', latinName:'Boletus edulis', collector:'赵六', collectDate:'2024-04-05', location:'四川甘孜', status:'synced' },
  { id:5, collectionNumber:'PUB-FUNGI-2024-005', chineseName:'青头菌', latinName:'Russula virescens', collector:'钱七', collectDate:'2024-05-12', location:'贵州毕节', status:'synced' },
  { id:6, collectionNumber:'PUB-FUNGI-2024-006', chineseName:'香菇', latinName:'Lentinus edodes', collector:'孙八', collectDate:'2024-06-18', location:'浙江丽水', status:'synced' },
  { id:7, collectionNumber:'PUB-FUNGI-2024-007', chineseName:'木耳', latinName:'Auricularia auricula-judae', collector:'周九', collectDate:'2024-07-22', location:'黑龙江伊春', status:'synced' },
  { id:8, collectionNumber:'PUB-FUNGI-2024-008', chineseName:'银耳', latinName:'Tremella fuciformis', collector:'吴十', collectDate:'2024-08-08', location:'福建古田', status:'synced' },
  { id:9, collectionNumber:'PUB-FUNGI-2024-009', chineseName:'金针菇', latinName:'Flammulina filiformis', collector:'郑一', collectDate:'2024-09-15', location:'河北石家庄', status:'synced' },
  { id:10, collectionNumber:'PUB-FUNGI-2024-010', chineseName:'杏鲍菇', latinName:'Pleurotus eryngii', collector:'王二', collectDate:'2024-10-20', location:'山东济南', status:'synced' },
  { id:11, collectionNumber:'PUB-FUNGI-2024-011', chineseName:'茶树菇', latinName:'Agrocybe cylindracea', collector:'李三', collectDate:'2024-11-05', location:'江西广昌', status:'synced' },
  { id:12, collectionNumber:'PUB-FUNGI-2024-012', chineseName:'竹荪', latinName:'Dictyophora indusiata', collector:'张四', collectDate:'2024-12-12', location:'贵州织金', status:'synced' },
  { id:13, collectionNumber:'PUB-FUNGI-2025-001', chineseName:'羊肚菌', latinName:'Morchella esculenta', collector:'刘五', collectDate:'2025-01-08', location:'陕西商洛', status:'synced' },
  { id:14, collectionNumber:'PUB-FUNGI-2025-002', chineseName:'猴头菇', latinName:'Hericium erinaceus', collector:'陈六', collectDate:'2025-02-14', location:'吉林长白山', status:'synced' },
  { id:15, collectionNumber:'PUB-FUNGI-2025-003', chineseName:'竹黄', latinName:'Shiraia bambusicola', collector:'杨七', collectDate:'2025-03-20', location:'湖南益阳', status:'synced' },
  { id:16, collectionNumber:'PUB-FUNGI-2025-004', chineseName:'马勃', latinName:'Calvatia gigantea', collector:'黄八', collectDate:'2025-04-25', location:'内蒙古呼伦贝尔', status:'synced' },
  { id:17, collectionNumber:'PUB-FUNGI-2025-005', chineseName:'红菇', latinName:'Russula lepida', collector:'赵九', collectDate:'2025-05-30', location:'福建三明', status:'synced' },
  { id:18, collectionNumber:'PUB-FUNGI-2025-006', chineseName:'蘑菇', latinName:'Agaricus bisporus', collector:'周十', collectDate:'2025-06-15', location:'北京郊区', status:'synced' },
  { id:19, collectionNumber:'PUB-FUNGI-2025-007', chineseName:'鬼伞', latinName:'Coprinus comatus', collector:'吴一', collectDate:'2025-07-22', location:'天津蓟县', status:'synced' },
  { id:20, collectionNumber:'PUB-FUNGI-2025-008', chineseName:'灵芝', latinName:'Ganoderma lucidum', collector:'郑二', collectDate:'2025-08-10', location:'安徽霍山', status:'synced' }
])
const lichenList = ref([
  { id:1, collectionNumber:'PUB-LICHEN-2024-001', chineseName:'松萝', latinName:'Usnea diffracta', collector:'张三', collectDate:'2024-01-15', location:'云南大理', status:'synced' },
  { id:2, collectionNumber:'PUB-LICHEN-2024-002', chineseName:'石耳', latinName:'Umbilicaria esculenta', collector:'李四', collectDate:'2024-02-20', location:'四川阿坝', status:'synced' },
  { id:3, collectionNumber:'PUB-LICHEN-2024-003', chineseName:'梅衣', latinName:'Parmelia sulcata', collector:'王五', collectDate:'2024-03-10', location:'西藏林芝', status:'synced' },
  { id:4, collectionNumber:'PUB-LICHEN-2024-004', chineseName:'牛皮叶', latinName:'Sticta fuliginosa', collector:'赵六', collectDate:'2024-04-08', location:'云南丽江', status:'synced' },
  { id:5, collectionNumber:'PUB-LICHEN-2024-005', chineseName:'地卷', latinName:'Peltigera canina', collector:'钱七', collectDate:'2024-05-15', location:'新疆阿勒泰', status:'synced' },
  { id:6, collectionNumber:'PUB-LICHEN-2024-006', chineseName:'石蕊', latinName:'Cladonia rangiferina', collector:'孙八', collectDate:'2024-06-22', location:'内蒙古大兴安岭', status:'synced' },
  { id:7, collectionNumber:'PUB-LICHEN-2024-007', chineseName:'叶状地衣', latinName:'Lobaria pulmonaria', collector:'周九', collectDate:'2024-07-18', location:'四川峨眉山', status:'synced' },
  { id:8, collectionNumber:'PUB-LICHEN-2024-008', chineseName:'壳状地衣', latinName:'Crustose lichen', collector:'吴十', collectDate:'2024-08-25', location:'甘肃祁连山', status:'synced' },
  { id:9, collectionNumber:'PUB-LICHEN-2024-009', chineseName:'枝状地衣', latinName:'Fruticose lichen', collector:'郑一', collectDate:'2024-09-12', location:'青海玉树', status:'synced' },
  { id:10, collectionNumber:'PUB-LICHEN-2024-010', chineseName:'文字衣', latinName:'Graphis scripta', collector:'王二', collectDate:'2024-10-08', location:'广西桂林', status:'synced' },
  { id:11, collectionNumber:'PUB-LICHEN-2025-001', chineseName:'茶渍', latinName:'Lecanora', collector:'李三', collectDate:'2025-01-20', location:'湖北神农架', status:'synced' },
  { id:12, collectionNumber:'PUB-LICHEN-2025-002', chineseName:'网衣', latinName:'Lecidea', collector:'张四', collectDate:'2025-02-28', location:'广东丹霞山', status:'synced' }
])
const strainList = ref([
  { id:1, collectionNumber:'PUB-STRAIN-2024-001', strainNo:'PUB-STR2024001', chineseName:'酿酒酵母', genusName:'Saccharomyces', speciesEpithet:'cerevisiae', mediumName:'YPD培养基', collector:'张三', collectDate:'2024-01-15', location:'上海浦东', status:'synced' },
  { id:2, collectionNumber:'PUB-STRAIN-2024-002', strainNo:'PUB-STR2024002', chineseName:'黑曲霉', genusName:'Aspergillus', speciesEpithet:'niger', mediumName:'PDA培养基', collector:'李四', collectDate:'2024-02-20', location:'江苏南京', status:'synced' },
  { id:3, collectionNumber:'PUB-STRAIN-2024-003', chineseName:'灵芝', genusName:'Ganoderma', speciesEpithet:'lucidum', mediumName:'PDA培养基', collector:'王五', collectDate:'2024-03-10', location:'浙江杭州', status:'synced' },
  { id:4, collectionNumber:'PUB-STRAIN-2024-004', strainNo:'PUB-STR2024004', chineseName:'青霉', genusName:'Penicillium', speciesEpithet:'chrysogenum', mediumName:'Czapek-Dox培养基', collector:'赵六', collectDate:'2024-04-18', location:'北京海淀', status:'synced' },
  { id:5, collectionNumber:'PUB-STRAIN-2024-005', strainNo:'PUB-STR2024005', chineseName:'乳酸菌', genusName:'Lactobacillus', speciesEpithet:'plantarum', mediumName:'MRS培养基', collector:'钱七', collectDate:'2024-05-25', location:'河南郑州', status:'synced' },
  { id:6, collectionNumber:'PUB-STRAIN-2024-006', strainNo:'PUB-STR2024006', chineseName:'枯草芽孢杆菌', genusName:'Bacillus', speciesEpithet:'subtilis', mediumName:'LB培养基', collector:'孙八', collectDate:'2024-06-10', location:'广东广州', status:'synced' },
  { id:7, collectionNumber:'PUB-STRAIN-2024-007', strainNo:'PUB-STR2024007', chineseName:'大肠杆菌', genusName:'Escherichia', speciesEpithet:'coli', mediumName:'LB培养基', collector:'周九', collectDate:'2024-07-22', location:'四川成都', status:'synced' },
  { id:8, collectionNumber:'PUB-STRAIN-2024-008', strainNo:'PUB-STR2024008', chineseName:'酵母菌', genusName:'Candida', speciesEpithet:'albicans', mediumName:'YPD培养基', collector:'吴十', collectDate:'2024-08-08', location:'重庆', status:'synced' },
  { id:9, collectionNumber:'PUB-STRAIN-2024-009', strainNo:'PUB-STR2024009', chineseName:'放线菌', genusName:'Streptomyces', speciesEpithet:'coelicolor', mediumName:'R2YE培养基', collector:'郑一', collectDate:'2024-09-15', location:'辽宁沈阳', status:'synced' },
  { id:10, collectionNumber:'PUB-STRAIN-2024-010', strainNo:'PUB-STR2024010', chineseName:'白腐菌', genusName:'Phanerochaete', speciesEpithet:'chrysosporium', mediumName:'PDA培养基', collector:'王二', collectDate:'2024-10-20', location:'江西南昌', status:'synced' },
  { id:11, collectionNumber:'PUB-STRAIN-2025-001', strainNo:'PUB-STR2025001', chineseName:'木霉菌', genusName:'Trichoderma', speciesEpithet:'harzianum', mediumName:'PDA培养基', collector:'李三', collectDate:'2025-01-15', location:'湖北武汉', status:'synced' },
  { id:12, collectionNumber:'PUB-STRAIN-2025-002', strainNo:'PUB-STR2025002', chineseName:'毛霉菌', genusName:'Mucor', speciesEpithet:'circinelloides', mediumName:'PDA培养基', collector:'张四', collectDate:'2025-02-28', location:'陕西西安', status:'synced' }
])
const ampliconList = ref([
  { id:1, dataSource:'文献', sampleType:'土壤', collector:'张三', sampleNo:'PUB-Sample2024001', asvNo:'PUB-ASV001', collectTime:'2024-01-15', country:'中国', province:'云南省', city:'昆明市', district:'五华区', location:'云南昆明', longitude:'102.71', latitude:'25.04', altitude:'1900', habitat:'森林', speciesName:'松口蘑', genusLatin:'Tricholoma', genusChinese:'口蘑属', familyLatin:'Tricholomataceae', familyChinese:'口蘑科', orderLatin:'Agaricales', orderChinese:'伞菌目', classLatin:'Agaricomycetes', classChinese:'伞菌纲', phylumLatin:'Basidiomycota', phylumChinese:'担子菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' },
  { id:2, dataSource:'文献', sampleType:'土壤', collector:'李四', sampleNo:'PUB-Sample2024002', asvNo:'PUB-ASV002', collectTime:'2024-02-20', country:'中国', province:'云南省', city:'大理市', district:'大理市', location:'云南大理', longitude:'100.19', latitude:'25.60', altitude:'2000', habitat:'森林', speciesName:'鸡枞菌', genusLatin:'Termitomyces', genusChinese:'鸡枞属', familyLatin:'Lyophyllaceae', familyChinese:'离褶伞科', orderLatin:'Agaricales', orderChinese:'伞菌目', classLatin:'Agaricomycetes', classChinese:'伞菌纲', phylumLatin:'Basidiomycota', phylumChinese:'担子菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' },
  { id:3, dataSource:'文献', sampleType:'土壤', collector:'王五', sampleNo:'PUB-Sample2024003', asvNo:'PUB-ASV003', collectTime:'2024-03-10', country:'中国', province:'四川省', city:'甘孜州', district:'康定市', location:'四川甘孜', longitude:'101.96', latitude:'30.05', altitude:'3200', habitat:'森林', speciesName:'牛肝菌', genusLatin:'Boletus', genusChinese:'牛肝菌属', familyLatin:'Boletaceae', familyChinese:'牛肝菌科', orderLatin:'Boletales', orderChinese:'牛肝菌目', classLatin:'Agaricomycetes', classChinese:'伞菌纲', phylumLatin:'Basidiomycota', phylumChinese:'担子菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' },
  { id:4, dataSource:'文献', sampleType:'土壤', collector:'赵六', sampleNo:'PUB-Sample2024004', asvNo:'PUB-ASV004', collectTime:'2024-04-18', country:'中国', province:'贵州省', city:'毕节市', district:'七星关区', location:'贵州毕节', longitude:'105.29', latitude:'27.29', altitude:'1700', habitat:'森林', speciesName:'青头菌', genusLatin:'Russula', genusChinese:'红菇属', familyLatin:'Russulaceae', familyChinese:'红菇科', orderLatin:'Russulales', orderChinese:'红菇目', classLatin:'Agaricomycetes', classChinese:'伞菌纲', phylumLatin:'Basidiomycota', phylumChinese:'担子菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' },
  { id:5, dataSource:'文献', sampleType:'土壤', collector:'钱七', sampleNo:'PUB-Sample2024005', asvNo:'PUB-ASV005', collectTime:'2024-05-25', country:'中国', province:'浙江省', city:'丽水市', district:'莲都区', location:'浙江丽水', longitude:'119.92', latitude:'28.45', altitude:'300', habitat:'森林', speciesName:'香菇', genusLatin:'Lentinus', genusChinese:'香菇属', familyLatin:'Polyporaceae', familyChinese:'多孔菌科', orderLatin:'Polyporales', orderChinese:'多孔菌目', classLatin:'Agaricomycetes', classChinese:'伞菌纲', phylumLatin:'Basidiomycota', phylumChinese:'担子菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' },
  { id:6, dataSource:'文献', sampleType:'树叶', collector:'孙八', sampleNo:'PUB-Sample2024006', asvNo:'PUB-ASV006', collectTime:'2024-06-12', country:'中国', province:'黑龙江省', city:'伊春市', district:'伊春区', location:'黑龙江伊春', longitude:'128.92', latitude:'47.73', altitude:'200', habitat:'森林', speciesName:'木耳', genusLatin:'Auricularia', genusChinese:'木耳属', familyLatin:'Auriculariaceae', familyChinese:'木耳科', orderLatin:'Auriculariales', orderChinese:'木耳目', classLatin:'Agaricomycetes', classChinese:'伞菌纲', phylumLatin:'Basidiomycota', phylumChinese:'担子菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' },
  { id:7, dataSource:'文献', sampleType:'树叶', collector:'周九', sampleNo:'PUB-Sample2024007', asvNo:'PUB-ASV007', collectTime:'2024-07-20', country:'中国', province:'福建省', city:'宁德市', district:'古田县', location:'福建古田', longitude:'118.75', latitude:'26.59', altitude:'400', habitat:'森林', speciesName:'银耳', genusLatin:'Tremella', genusChinese:'银耳属', familyLatin:'Tremellaceae', familyChinese:'银耳科', orderLatin:'Tremellales', orderChinese:'银耳目', classLatin:'Tremellomycetes', classChinese:'银耳纲', phylumLatin:'Basidiomycota', phylumChinese:'担子菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' },
  { id:8, dataSource:'文献', sampleType:'土壤', collector:'吴十', sampleNo:'PUB-Sample2024008', asvNo:'PUB-ASV008', collectTime:'2024-08-08', country:'中国', province:'河北省', city:'石家庄市', district:'鹿泉区', location:'河北石家庄', longitude:'114.39', latitude:'38.04', altitude:'100', habitat:'森林', speciesName:'金针菇', genusLatin:'Flammulina', genusChinese:'金钱菌属', familyLatin:'Physalacriaceae', familyChinese:'膨瑚菌科', orderLatin:'Agaricales', orderChinese:'伞菌目', classLatin:'Agaricomycetes', classChinese:'伞菌纲', phylumLatin:'Basidiomycota', phylumChinese:'担子菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' },
  { id:9, dataSource:'文献', sampleType:'土壤', collector:'郑一', sampleNo:'PUB-Sample2024009', asvNo:'PUB-ASV009', collectTime:'2024-09-15', country:'中国', province:'山东省', city:'济南市', district:'历城区', location:'山东济南', longitude:'117.12', latitude:'36.65', altitude:'50', habitat:'森林', speciesName:'杏鲍菇', genusLatin:'Pleurotus', genusChinese:'侧耳属', familyLatin:'Pleurotaceae', familyChinese:'侧耳科', orderLatin:'Agaricales', orderChinese:'伞菌目', classLatin:'Agaricomycetes', classChinese:'伞菌纲', phylumLatin:'Basidiomycota', phylumChinese:'担子菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' },
  { id:10, dataSource:'文献', sampleType:'土壤', collector:'王二', sampleNo:'PUB-Sample2024010', asvNo:'PUB-ASV010', collectTime:'2024-10-22', country:'中国', province:'江西省', city:'抚州市', district:'广昌县', location:'江西广昌', longitude:'116.32', latitude:'26.84', altitude:'200', habitat:'森林', speciesName:'茶树菇', genusLatin:'Agrocybe', genusChinese:'田头菇属', familyLatin:'Strophariaceae', familyChinese:'球盖菇科', orderLatin:'Agaricales', orderChinese:'伞菌目', classLatin:'Agaricomycetes', classChinese:'伞菌纲', phylumLatin:'Basidiomycota', phylumChinese:'担子菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' },
  { id:11, dataSource:'文献', sampleType:'土壤', collector:'李三', sampleNo:'PUB-Sample2025001', asvNo:'PUB-ASV011', collectTime:'2025-01-10', country:'中国', province:'贵州省', city:'毕节市', district:'织金县', location:'贵州织金', longitude:'105.77', latitude:'26.65', altitude:'1300', habitat:'森林', speciesName:'竹荪', genusLatin:'Dictyophora', genusChinese:'竹荪属', familyLatin:'Phallaceae', familyChinese:'鬼笔科', orderLatin:'Phallales', orderChinese:'鬼笔目', classLatin:'Agaricomycetes', classChinese:'伞菌纲', phylumLatin:'Ascomycota', phylumChinese:'子囊菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' },
  { id:12, dataSource:'文献', sampleType:'土壤', collector:'张四', sampleNo:'PUB-Sample2025002', asvNo:'PUB-ASV012', collectTime:'2025-02-18', country:'中国', province:'陕西省', city:'商洛市', district:'商州区', location:'陕西商洛', longitude:'109.94', latitude:'33.87', altitude:'700', habitat:'森林', speciesName:'羊肚菌', genusLatin:'Morchella', genusChinese:'羊肚菌属', familyLatin:'Morchellaceae', familyChinese:'羊肚菌科', orderLatin:'Pezizales', orderChinese:'盘菌目', classLatin:'Pezizomycetes', classChinese:'盘菌纲', phylumLatin:'Ascomycota', phylumChinese:'子囊菌门', kingdomLatin:'Fungi', kingdomChinese:'真菌界', its1Sequence:'', its2Sequence:'', itsSequence:'', status:'synced' }
])

const currentDataList = computed(() => {
  if (dataTypeTab.value === 'all') {
    return [...fungiList.value, ...lichenList.value, ...strainList.value, ...ampliconList.value]
  }
  const lists = {
    fungi: fungiList.value,
    lichen: lichenList.value,
    strain: strainList.value,
    amplicon: ampliconList.value
  }
  return lists[dataTypeTab.value] || []
})

const syncedDataList = computed(() => {
  return currentDataList.value.filter(item => item.status === 'synced')
})

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return syncedDataList.value.slice(start, end)
})

const getImageUrl = (item) => {
  const baseUrl = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image'
  
  const getTypeLabel = () => {
    const labels = {
      fungi: '真菌标本',
      lichen: '地衣标本',
      strain: '菌种数据',
      amplicon: '扩增子数据'
    }
    return labels[dataTypeTab.value] || '真菌标本'
  }
  
  const chineseName = item.chineseName || item.speciesName || ''
  
  const prompts = {
    '冬虫夏草': `${chineseName} mushroom, Cordyceps sinensis, natural forest background, macro photography, scientific illustration style, high detail`,
    '松口蘑': `${chineseName} matsutake mushroom, Tricholoma matsutake, autumn forest, macro photography, natural lighting`,
    '梅衣': `${chineseName} lichen, Parmelia saxatilis, growing on tree bark, macro photography, natural environment`,
    '真菌标本': `fungi specimen, ${chineseName || 'mushroom'}, scientific photograph, macro, natural colors, high detail`,
    '地衣标本': `lichen specimen, ${chineseName || 'lichen'}, growing on rock or tree, macro photography`,
    '菌种数据': `microscopic fungi culture, scientific laboratory image, ${chineseName || 'fungal strain'}, petri dish`,
    '扩增子数据': `DNA sequence visualization, scientific data visualization, ${chineseName || 'genetic sequence'}, molecular biology`
  }
  
  const typeLabel = getTypeLabel()
  const prompt = prompts[chineseName] || prompts[typeLabel] || prompts['真菌标本']
  const encodedPrompt = encodeURIComponent(prompt)
  
  return `${baseUrl}?prompt=${encodedPrompt}&image_size=landscape_4_3`
}

const getTagLabel = (item) => {
  const labels = {
    fungi: '真菌标本',
    lichen: '地衣标本',
    strain: '菌种数据',
    amplicon: '扩增子数据'
  }
  return labels[dataTypeTab.value] || '标本'
}

const getItemTitle = (item) => {
  if (dataTypeTab.value === 'strain') {
    return item.chineseName || item.strainNo
  } else if (dataTypeTab.value === 'amplicon') {
    return item.speciesName || item.sampleNo
  }
  return item.chineseName || '未命名标本'
}

const getItemLatinName = (item) => {
  if (dataTypeTab.value === 'fungi' || dataTypeTab.value === 'lichen') {
    return item.latinName || '-'
  } else if (dataTypeTab.value === 'strain') {
    return item.genusName && item.speciesEpithet ? `${item.genusName} ${item.speciesEpithet}` : '-'
  } else if (dataTypeTab.value === 'amplicon') {
    return item.genusLatin && item.speciesName ? 
      (item.speciesName.includes(' ') ? item.speciesName : `${item.genusLatin} ${item.speciesName}`) : '-'
  }
  return '-'
}

const getItemInfoLabel = (item) => {
  if (dataTypeTab.value === 'fungi') return '采集人'
  if (dataTypeTab.value === 'lichen') return '采集人'
  if (dataTypeTab.value === 'strain') return '培养基'
  if (dataTypeTab.value === 'amplicon') return '样本类型'
  return '采集人'
}

const getItemInfoValue = (item) => {
  if (dataTypeTab.value === 'fungi') return item.collector || '-'
  if (dataTypeTab.value === 'lichen') return item.collector || '-'
  if (dataTypeTab.value === 'strain') return item.mediumName || '-'
  if (dataTypeTab.value === 'amplicon') return item.sampleType || '-'
  return '-'
}

const goToEntry = (type) => {
  router.push('/entry?type=' + type)
}

const generateRowId = () => {
  return 'S' + (++searchRowCounter)
}

const addSearchRow = () => {
  const newRow = {
    id: generateRowId(),
    field: '',
    operator: 'contains',
    keyword: '',
    logicOperator: 'AND'
  }
  searchRows.value.push(newRow)
}

const removeSearchRow = (id) => {
  const index = searchRows.value.findIndex(row => row.id === id)
  if (index !== -1) {
    searchRows.value.splice(index, 1)
  }
}

const executeSearch = () => {
  const validRows = searchRows.value.filter(row => row.field && row.keyword)
  if (validRows.length === 0) {
    ElMessage.warning('请至少添加一个有效的搜索条件')
    return
  }

  const searchData = {
    rows: validRows
  }

  console.log('Executing advanced search:', searchData)
  ElMessage.success('搜索条件已应用')
  showAdvancedSearch.value = false
}

const runLocalBlast = () => {
  if (!blastSequence.value) {
    ElMessage.warning('请输入序列')
    return
  }
  showBlastResults.value = true
}

const createCustomDatabase = () => {
  ElMessage.info('自定义数据库创建功能开发中')
}

const goToNCBI = () => {
  window.open('https://blast.ncbi.nlm.nih.gov/Blast.cgi', '_blank')
}

const getItemType = (item) => {
  if (item.strainNo || item.mediumName) return 'strain'
  if (item.asvNo || (item.sampleNo && item.speciesName)) return 'amplicon'
  if (item.collectionNumber && (item.chineseName?.includes('松萝') || item.chineseName?.includes('地衣') || item.chineseName?.includes('石耳') || item.chineseName?.includes('梅衣') || item.chineseName?.includes('牛皮叶') || item.chineseName?.includes('地卷') || item.chineseName?.includes('石蕊') || item.latinName?.includes('Usnea'))) return 'lichen'
  if (item.collectionNumber && !item.mediumName && !item.sampleNo) return 'fungi'
  return 'fungi'
}

const viewDetail = (type, row) => {
  const actualType = type === 'all' ? getItemType(row) : type
  router.push({
    path: '/open-detail',
    query: { type: actualType, id: row.id }
  })
}

const editItem = (row) => {
  ElMessage.info(`编辑 ${row.chineseName || row.strainNo || row.sampleNo}`)
}

const deleteItem = (row) => {
  ElMessage.info(`删除 ${row.chineseName || row.strainNo || row.sampleNo}`)
}

const handlePageChange = (page) => {
  currentPage.value = page
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const handleRouteQuery = () => {
  if (route.query.tab) {
    const validTabs = ['list', 'statistics', 'blast', 'phylogenetic']
    if (validTabs.includes(route.query.tab)) {
      mainTab.value = route.query.tab
    }
  }
}

const initFamilyChart = () => {
  if (!familyChartRef.value) return
  familyChart = echarts.init(familyChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: familyData.map(item => item.name),
      axisLabel: {
        rotate: 45
      }
    },
    yAxis: {
      type: 'value',
      name: '物种数'
    },
    series: [{
      name: '物种数',
      type: 'bar',
      data: familyData.map(item => item.value),
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#10b981' },
          { offset: 1, color: '#059669' }
        ])
      },
      barWidth: '60%'
    }]
  }
  familyChart.setOption(option)
}

const initMonthlyChart = () => {
  if (!monthlyChartRef.value) return
  monthlyChart = echarts.init(monthlyChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: monthlyData.map(item => item.month)
    },
    yAxis: {
      type: 'value',
      name: '采集数'
    },
    series: [{
      name: '采集数',
      type: 'line',
      data: monthlyData.map(item => item.count),
      smooth: true,
      itemStyle: { color: '#009B63' },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(0, 155, 99, 0.3)' },
          { offset: 1, color: 'rgba(0, 155, 99, 0.05)' }
        ])
      }
    }]
  }
  monthlyChart.setOption(option)
}

const initSeasonalChart = () => {
  if (!seasonalChartRef.value) return
  seasonalChart = echarts.init(seasonalChartRef.value)
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [{
      name: '季节分布',
      type: 'pie',
      radius: ['40%', '70%'],
      data: seasonalData.map(item => ({
        name: item.name,
        value: item.value
      })),
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      },
      itemStyle: {
        borderRadius: 8,
        borderColor: '#fff',
        borderWidth: 2
      },
      color: ['#009B63', '#10b981', '#34d399', '#6ee7b7']
    }]
  }
  seasonalChart.setOption(option)
}

const initAltitudeChart = () => {
  if (!altitudeChartRef.value) return
  altitudeChart = echarts.init(altitudeChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: altitudeData.map(item => item.range)
    },
    yAxis: {
      type: 'value',
      name: '标本数'
    },
    series: [{
      name: '标本数',
      type: 'bar',
      data: altitudeData.map(item => item.count),
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#34d399' },
          { offset: 1, color: '#009B63' }
        ]),
        borderRadius: [8, 8, 0, 0]
      },
      barWidth: '60%'
    }]
  }
  altitudeChart.setOption(option)
}

const updateFamilyData = () => {
  ElMessage.success(`已更新为 Top ${familyTopN.value} 科属分布`)
  if (familyChart) {
    const newData = [...familyData].slice(0, Math.min(familyTopN.value, familyData.length))
    const option = {
      xAxis: {
        data: newData.map(item => item.name)
      },
      series: [{
        data: newData.map(item => item.value)
      }]
    }
    familyChart.setOption(option)
  }
}

const initCharts = () => {
  nextTick(() => {
    if (mainTab.value === 'statistics') {
      initFamilyChart()
      if (trendTab.value === 'monthly') {
        initMonthlyChart()
      } else if (trendTab.value === 'seasonal') {
        initSeasonalChart()
      } else if (trendTab.value === 'altitude') {
        initAltitudeChart()
      }
    }
  })
}

watch(mainTab, (newTab) => {
  if (newTab === 'statistics') {
    nextTick(() => {
      setTimeout(() => {
        initFamilyChart()
        if (trendTab.value === 'monthly') {
          initMonthlyChart()
        } else if (trendTab.value === 'seasonal') {
          initSeasonalChart()
        } else if (trendTab.value === 'altitude') {
          initAltitudeChart()
        }
      }, 50)
    })
  }
})

watch(trendTab, (newTab) => {
  if (mainTab.value === 'statistics') {
    nextTick(() => {
      setTimeout(() => {
        if (newTab === 'monthly') {
          initMonthlyChart()
        } else if (newTab === 'seasonal') {
          initSeasonalChart()
        } else if (newTab === 'altitude') {
          initAltitudeChart()
        }
      }, 50)
    })
  }
})

onMounted(() => {
  handleRouteQuery()
  setTimeout(() => {
    initCharts()
  }, 200)
})

watch(() => route.query.tab, () => {
  handleRouteQuery()
  setTimeout(() => {
    initCharts()
  }, 200)
})
</script>

<style scoped lang="scss">
.advanced-search {
  .search-rows {
    margin-bottom: 24px;
    padding-bottom: 24px;
    border-bottom: 1px solid #eee;
  }
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }
  
  .section-title {
    font-size: 16px;
    font-weight: 600;
    color: #333;
  }
  
  .search-rows-container {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  
  .search-row {
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 12px;
    background: #f8fafc;
    border-radius: 12px;
  }
  
  .row-id {
    width: 60px;
    flex-shrink: 0;
  }
  
  .logic-operator {
    width: 100px;
    flex-shrink: 0;
  }
  
  .logic-operator-placeholder {
    width: 100px;
    flex-shrink: 0;
  }
  
  .field-selector {
    width: 180px;
    flex-shrink: 0;
  }
  
  .operator-selector {
    width: 120px;
    flex-shrink: 0;
  }
  
  .keyword-input {
    flex: 1;
  }
  
  .row-actions {
    width: 40px;
    flex-shrink: 0;
    display: flex;
    justify-content: center;
  }
  
  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
  }
}
.public-data-page {
  min-height: 100vh;
  background: #F8FAFC;
}

.hero-section {
  position: relative;
  height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  overflow: hidden;
  padding-top: 60px;
}

.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20mushroom%20forest%20landscape%20with%20lichen%20and%20fungi%20macro%20photography%20nature%20scene%20green%20environment&image_size=landscape_16_9');
  background-size: cover;
  background-position: center;
  z-index: 0;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to top, rgba(0, 59, 38, 0.95) 0%, rgba(0, 107, 68, 0.4) 50%, transparent 100%);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
}

.hero-title {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 16px;
}

.hero-description {
  font-size: 15px;
  opacity: 0.95;
  line-height: 1.8;
}

.content-wrapper {
  max-width: 1200px;
  margin: 40px auto 0;
  padding: 0 24px 60px;
  position: relative;
  z-index: 10;
}

.page-content {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  min-height: 500px;
}

.view-switcher {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(0, 155, 99, 0.1);
}

.search-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 0;
  flex-wrap: wrap;
  align-items: center;
}

.search-bar .custom-search-input {
  flex: 1;
  min-width: 200px;
  
  :deep(.el-input__wrapper) {
    background: #ffffff;
    border: 1px solid #e8e8e8;
    border-radius: 12px;
    height: 40px;
    
    &:focus {
      border-color: #009B63;
      box-shadow: 0 0 0 2px rgba(0, 155, 99, 0.1);
    }
  }
  
  :deep(.el-input__inner) {
    border: none;
    background: transparent;
  }
}

.search-bar .custom-search-btn {
  border-radius: 12px;
  padding: 0 28px;
  font-weight: 600;
  width: 86px;
  height: 40px;
  background-color: #009B63 !important;
  border-color: #009B63 !important;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 155, 99, 0.3);
  }
}

.search-bar .advanced-search-btn {
  border: none;
  border-radius: 12px;
  margin-left: 0px;
  padding: 0 28px;
  font-weight: 600;
  height: 40px;
  background-color: #f2f2f2 !important;
  color: #606266 !important;
  
  &:hover {
    background: rgba(0, 155, 99, 0.1) !important;
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 155, 99, 0.15);
  }
}

.view-switcher .filter-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  padding-bottom: 12px;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  gap: 16px;
  flex-wrap: wrap;
}

.view-switcher .category-tabs {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}

.view-switcher .category-label {
  font-size: 14px;
  color: #666;
  font-weight: 500;
}

.view-switcher .category-tab {
  padding: 8px 20px;
  border-radius: 8px;
  background-color: #F2F2F2;
  color: #606266;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: rgba(0, 155, 99, 0.1);
    color: #009B63;
  }
  
  &.active {
    background-color: #009B63;
    color: #ffffff;
  }
}

.view-switcher .view-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.view-switcher .view-btn {
  border-radius: 8px;
  padding: 6px 16px;
  font-weight: 500;
  transition: all 0.3s ease;
  height: 32px;
  
  &:hover {
    transform: translateY(-1px);
  }
}

.view-switcher .view-controls .view-btn.el-button--primary {
  background-color: #009B63 !important;
  color: #ffffff !important;
  border-color: #009B63 !important;
}

.search-bar {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}

.data-container.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
}

.data-card {
  border-radius: 24px;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  cursor: pointer;
}

.data-card:hover {
  transform: translateY(-8px);
  border-color: transparent;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
}

.card-image {
  position: relative;
  height: 260px;
  overflow: hidden;
  border-radius: 0;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.data-card:hover .card-image img {
  transform: scale(1.08);
}

.card-image .tag {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.95);
  color: #009B63;
  backdrop-filter: blur(10px);
  border: none;
}

.card-image .click-indicator {
  position: absolute;
  bottom: 16px;
  right: 16px;
  padding: 6px 14px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  backdrop-filter: blur(10px);
  opacity: 0;
  transition: all 0.3s ease;
}

.data-card:hover .card-image .click-indicator {
  opacity: 1;
}

.card-content {
  padding: 24px;
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.96) 50%, rgba(255, 255, 255, 0.0) 100%);
  border-radius: 24px 24px 0 0;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.data-card:hover .card-content {
  background: linear-gradient(to top, rgba(248, 250, 248, 0.98) 0%, rgba(240, 253, 244, 0.95) 40%, rgba(255, 255, 255, 0.8) 100%);
  backdrop-filter: blur(16px);
}

.card-content h3 {
  font-size: 22px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 8px;
  transition: color 0.3s ease;
}

.data-card:hover .card-content h3 {
  color: #009B63;
}

.latin-name {
  font-family: 'Georgia', 'Times New Roman', serif;
  font-style: italic;
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 0;
  letter-spacing: 0.3px;
}

.card-info {
  margin-top: 0;
  padding-top: 0;
  border-top: none;
  max-height: 0;
  overflow: hidden;
  opacity: 0;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.data-card:hover .card-info {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(0, 155, 99, 0.15);
  max-height: 200px;
  opacity: 1;
}

.card-info .info-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: none;
}

.card-info .info-item .info-label {
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
}

.card-info .info-item .info-value {
  color: #1f2937;
  font-size: 14px;
  font-weight: 600;
  
  &.status-synced { color: #059669; }
  &.status-pending { color: #d97706; }
}

.card-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 12px;
}

.card-actions .el-button {
  border-radius: 8px;
}

.table-view {
  .data-table {
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
    
    :deep(.el-table__header-wrapper th) {
      background-color: #F8FAFC;
      color: #333;
      font-weight: 600;
    }
    
    :deep(.el-table__row) {
      cursor: pointer;
      transition: background-color 0.2s ease;
      
      &:hover {
        background-color: rgba(0, 155, 99, 0.05);
      }
    }
  }
}

.latin-text {
  font-family: 'Times New Roman', Georgia, serif;
  font-style: italic;
  color: #666;
}

.table-thumbnail {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  object-fit: cover;
}

.table-tag {
  display: inline-block;
  padding: 2px 12px;
  border-radius: 12px;
  background-color: #F2F2F2;
  color: #606266;
  font-size: 12px;
  margin-right: 4px;
}

.type-specimen-tag {
  background-color: #FFF0F0;
  color: #C53030;
  border: none;
}

.card-image .tag.type-specimen-tag {
  top: 16px;
  left: 100px;
  right: auto;
  background: #FFF0F0;
  color: #C53030;
  margin-left: 8px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 40px;
  padding: 20px 0;
  
  :deep(.el-pagination.is-background .el-pager li:not(.disabled).active) {
    background-color: #009B63;
  }
  
  :deep(.el-pagination.is-background .el-pager li:not(.disabled):hover) {
    color: #009B63;
  }
}

.pagination {
  margin-top: 24px;
  justify-content: center;
}

.statistics-section {
  margin-bottom: 48px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 28px;
  padding-left: 16px;
  border-left: 4px solid #009B63;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.stat-category {
  margin-bottom: 32px;
  
  &:last-child {
    margin-bottom: 0;
  }
}

.stat-category-title {
  font-size: 16px;
  font-weight: 600;
  color: #4b5563;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(0, 155, 99, 0.1);
}

.stat-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.stat-card {
  padding: 24px;
  border-radius: 16px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0, 155, 99, 0.12);
    border-color: rgba(0, 155, 99, 0.25);
  }
}

.stat-card-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  width: 64px;
  height: 64px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
  color: #009B63;
  flex-shrink: 0;
  
  &.edible {
    background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
    color: #d97706;
  }
  
  &.medicinal {
    background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
    color: #3b82f6;
  }
  
  &.toxic {
    background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
    color: #ef4444;
  }
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 6px;
  line-height: 1.1;
  display: block;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
  font-weight: 500;
  display: block;
}

.chart-container {
  height: 380px;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 16px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  width: 100%;
}

.sub-tabs {
  :deep(.el-tabs__header) {
    margin-bottom: 24px;
    border-bottom: 1px solid rgba(148, 163, 184, 0.2);
  }
  
  :deep(.el-tabs__item) {
    font-size: 15px;
    font-weight: 500;
    color: #6b7280;
    padding: 0 24px;
  }
  
  :deep(.el-tabs__item:hover) {
    color: #009B63;
  }
  
  :deep(.el-tabs__item.is-active) {
    color: #009B63;
  }
  
  :deep(.el-tabs__active-bar) {
    background: linear-gradient(90deg, #009B63, #10b981);
    height: 3px;
  }
}

.blast-section {
  .blast-options {
    margin-bottom: 24px;
  }
  .blast-form {
    max-width: 700px;
    padding: 24px;
    background: #f8fafc;
    border-radius: 12px;
  }
  .blast-note {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 20px;
    background: #f0f9ff;
    border-radius: 12px;
    margin-bottom: 20px;
    p {
      margin: 0;
      color: #0e7490;
    }
  }
}

.blast-results {
  margin-top: 32px;
  padding: 24px;
  background: #f8fafc;
  border-radius: 12px;
  .results-title {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 16px;
  }
  .results-note {
    margin-top: 16px;
    p {
      font-size: 14px;
      color: #666;
    }
  }
}

.section-description {
  font-size: 15px;
  color: #6b7280;
  margin-bottom: 32px;
  margin-top: -12px;
  padding-left: 20px;
}

.phylogenetic-section,
.survey-route-section {
  .phylogenetic-content,
  .survey-route-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
  
  .tree-placeholder,
  .upload-area,
  .map-placeholder-large {
    background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
    border-radius: 16px;
    border: 2px dashed rgba(0, 155, 99, 0.2);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 40px;
    min-height: 400px;
    transition: all 0.3s ease;
    
    &:hover {
      border-color: rgba(0, 155, 99, 0.4);
      background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%);
    }
  }
  
  .placeholder-text {
    margin-top: 20px;
    font-size: 16px;
    color: #6b7280;
    font-weight: 500;
  }
  
  .phylogenetic-info {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  
  .info-box {
    background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%);
    border: 1px solid rgba(0, 155, 99, 0.15);
    border-radius: 16px;
    padding: 28px;
    
    h4 {
      font-size: 18px;
      font-weight: 600;
      color: #009B63;
      margin: 0 0 16px 0;
    }
    
    ul {
      margin: 0;
      padding-left: 20px;
      
      li {
        font-size: 15px;
        color: #374151;
        line-height: 1.8;
        margin-bottom: 10px;
        
        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }
  
  .route-upload {
    width: 100%;
    
    .upload-text {
      font-size: 16px;
      color: #374151;
      margin: 16px 0 0 0;
      
      em {
        color: #009B63;
        font-style: normal;
        font-weight: 600;
      }
    }
  }
}

.tree-placeholder,
.map-placeholder {
  height: 400px;
  background: #f8fafc;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #999;
}

.route-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.glass-card {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: saturate(180%) blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

@media (max-width: 900px) {
  .phylogenetic-section,
  .survey-route-section {
    .phylogenetic-content,
    .survey-route-content {
      grid-template-columns: 1fr;
    }
  }
}

@media (max-width: 1024px) {
  .stat-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stat-cards {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  
  .stat-card {
    padding: 16px;
  }
  
  .stat-icon {
    width: 52px;
    height: 52px;
    border-radius: 12px;
    
    .el-icon {
      font-size: 26px !important;
    }
  }
  
  .stat-value {
    font-size: 26px;
  }
  
  .analysis-section .analysis-cards {
    grid-template-columns: 1fr;
  }
  
  .phylogenetic-section,
  .survey-route-section {
    .tree-placeholder,
    .upload-area,
    .map-placeholder-large {
      padding: 40px 24px;
      min-height: 300px;
    }
  }
}

@media (max-width: 480px) {
  .stat-cards {
    grid-template-columns: 1fr;
  }
  
  .stat-card-content {
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .hero-section {
    height: 250px;
  }
  
  .hero-title {
    font-size: 26px;
  }
  
  .content-wrapper {
    padding: 0 16px 40px;
    margin-top: 40px;
  }
  
  .page-content {
    padding: 20px;
  }
  
  .stat-cards {
    grid-template-columns: 1fr;
  }
  
  .view-switcher .filter-controls {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-bar {
    justify-content: flex-start;
  }
}

/* 系统发育树新样式 */
.phylogenetic-content {
  display: flex;
  gap: 24px;
  height: 700px;
}

.input-section {
  width: 450px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.phylogenetic-tabs {
  flex: 0 0 auto;
}

.database-section,
.fasta-section {
  flex: 1;
  min-height: 0;
}

.sequence-list {
  max-height: 350px;
  overflow-y: auto;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
}

.sequence-item {
  padding: 12px;
  border-bottom: 1px solid #f3f4f6;
  cursor: pointer;
  transition: background 0.2s;
}

.sequence-item:last-child {
  border-bottom: none;
}

.sequence-item:hover {
  background: #f9fafb;
}

.seq-name {
  display: block;
  font-weight: 500;
  color: #1f2937;
  margin-bottom: 4px;
}

.seq-info {
  display: block;
  font-size: 13px;
  color: #6b7280;
}

.fasta-input {
  font-family: 'Courier New', monospace;
}

.params-section {
  background: #f9fafb;
  border-radius: 8px;
  padding: 20px;
}

.params-section h4 {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 16px;
}

.action-section {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.result-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  background: #f9fafb;
  padding: 24px;
}

.tree-placeholder {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.placeholder-hint {
  font-size: 14px;
  color: #9ca3af;
}

.tree-result {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tree-canvas {
  flex: 1;
  background: #ffffff;
  border-radius: 8px;
  padding: 24px;
  overflow: auto;
}

.tree-display {
  position: relative;
  min-height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tree-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.tree-node::before {
  content: '';
  position: absolute;
  top: -20px;
  width: 2px;
  height: 20px;
  background: #d1d5db;
}

.tree-node.root::before {
  display: none;
}

.node-circle {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #009B63;
  margin-bottom: 8px;
}

.node-label {
  font-size: 13px;
  color: #374151;
  text-align: center;
}

.node-children {
  display: flex;
  gap: 40px;
  margin-top: 20px;
  position: relative;
}

.node-children::before {
  content: '';
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 40px);
  height: 2px;
  background: #d1d5db;
}

.tree-node.leaf .node-circle {
  background: #10b981;
}

.tree-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}
</style>
