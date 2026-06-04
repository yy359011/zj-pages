<template>
  <div class="home">
    <div v-if="previewVisible" class="image-preview-modal" @click.self="closeImagePreview">
      <div class="preview-overlay" @click="closeImagePreview"></div>
      <div class="preview-content">
        <button class="preview-close" @click="closeImagePreview">
          <el-icon size="28"><Close /></el-icon>
        </button>
        <button class="preview-nav prev" @click="prevPreview" :disabled="previewIndex === 0">
          <el-icon size="32"><ArrowLeft /></el-icon>
        </button>
        <img :src="previewImages[previewIndex]" :alt="previewItem?.chineseName" class="preview-image" />
        <button class="preview-nav next" @click="nextPreview" :disabled="previewIndex === previewImages.length - 1">
          <el-icon size="32"><ArrowRight /></el-icon>
        </button>
        <div class="preview-counter">{{ previewIndex + 1 }} / {{ previewImages.length }}</div>
      </div>
    </div>

    <section class="hero-section" @mousemove="handleMouseMove">
      <div class="hero-bg" :style="{ transform: `translate(${mouseX * 0.1}px, ${mouseY * 0.1}px)` }"></div>
      <div class="hero-content" :style="{ transform: `translate(${mouseX * 0.3}px, ${mouseY * 0.3}px)` }">
        <h1 class="hero-title">{{ t('home.title') }}</h1>
        <p class="hero-description">真菌和地衣标本管理数据库致力于收录和管理真菌与地衣标本资源，为科研工作者提供专业的数据查询、统计分析和序列比对服务。</p>
      </div>
      <div class="hero-statistics" :style="{ transform: `translate(${mouseX * 0.15}px, ${mouseY * 0.15}px)` }">
        <div class="stat-card glass-card">
          <div class="stat-value">{{ statistics.totalSpecies }}</div>
          <div class="stat-label">总物种数</div>
        </div>
        <div class="stat-card glass-card">
          <div class="stat-value">{{ statistics.totalSpecimens }}</div>
          <div class="stat-label">总标本数</div>
        </div>
        <div class="stat-card glass-card">
          <div class="stat-value">{{ statistics.edible }}</div>
          <div class="stat-label">食用真菌</div>
        </div>
        <div class="stat-card glass-card">
          <div class="stat-value">{{ statistics.medicinal }}</div>
          <div class="stat-label">药用真菌</div>
        </div>
        <div class="stat-card glass-card">
          <div class="stat-value">{{ statistics.toxic }}</div>
          <div class="stat-label">有毒真菌</div>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">{{ t('home.quickEntry') }}</h2>
      <div class="quick-entry-grid">
        <div class="entry-card glass-card" @click="goToEntry('fungi')">
          <div class="icon-wrapper fungi-icon">
            <svg viewBox="0 0 64 64" class="entry-icon">
              <defs>
                <radialGradient id="fungiGlow" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stop-color="#009B63" stop-opacity="0.4"/>
                  <stop offset="100%" stop-color="#009B63" stop-opacity="0"/>
                </radialGradient>
              </defs>
              <ellipse cx="32" cy="20" rx="18" ry="8" fill="#009B63" opacity="0.9"/>
              <path d="M14 20 Q20 35 20 45 Q20 55 32 58 Q44 55 44 45 Q44 35 50 20" fill="#009B63" opacity="0.8"/>
              <ellipse cx="32" cy="18" rx="16" ry="6" fill="#00B873" opacity="0.6"/>
              <ellipse cx="32" cy="35" rx="8" ry="12" fill="url(#fungiGlow)"/>
            </svg>
          </div>
          <h3>{{ t('home.fungiEntry') }}</h3>
          <p>采集/馆藏/文献标本录入</p>
        </div>
        <div class="entry-card glass-card" @click="goToEntry('lichen')">
          <div class="icon-wrapper lichen-icon">
            <svg viewBox="0 0 64 64" class="entry-icon">
              <defs>
                <radialGradient id="lichenGlow" cx="70%" cy="30%" r="70%">
                  <stop offset="0%" stop-color="#6B8E4E" stop-opacity="0.4"/>
                  <stop offset="100%" stop-color="#6B8E4E" stop-opacity="0"/>
                </radialGradient>
              </defs>
              <path d="M15 55 Q20 45 25 50 Q30 40 35 48 Q40 38 45 48 Q50 35 55 50" stroke="#6B8E4E" stroke-width="3" fill="none" opacity="0.9"/>
              <ellipse cx="25" cy="48" rx="8" ry="12" fill="#6B8E4E" opacity="0.4"/>
              <ellipse cx="38" cy="45" rx="6" ry="10" fill="#8BAF6B" opacity="0.5"/>
              <ellipse cx="48" cy="46" rx="7" ry="11" fill="#6B8E4E" opacity="0.35"/>
              <circle cx="28" cy="35" r="4" fill="#A8C58A" opacity="0.6"/>
              <circle cx="42" cy="38" r="3" fill="#8BAF6B" opacity="0.5"/>
              <ellipse cx="38" cy="40" rx="15" ry="20" fill="url(#lichenGlow)"/>
            </svg>
          </div>
          <h3>{{ t('home.lichenEntry') }}</h3>
          <p>地衣标本数据录入</p>
        </div>
        <div class="entry-card glass-card" @click="goToEntry('strain')">
          <div class="icon-wrapper strain-icon">
            <svg viewBox="0 0 64 64" class="entry-icon">
              <defs>
                <radialGradient id="strainGlow" cx="50%" cy="70%" r="70%">
                  <stop offset="0%" stop-color="#5B8FF9" stop-opacity="0.4"/>
                  <stop offset="100%" stop-color="#5B8FF9" stop-opacity="0"/>
                </radialGradient>
              </defs>
              <rect x="18" y="20" width="28" height="35" rx="4" fill="#5B8FF9" opacity="0.25"/>
              <rect x="20" y="22" width="24" height="31" rx="3" fill="#FFFFFF" opacity="0.8"/>
              <circle cx="32" cy="35" r="8" fill="#5B8FF9" opacity="0.35"/>
              <circle cx="32" cy="35" r="5" fill="#5B8FF9" opacity="0.6"/>
              <path d="M28 35 L32 30 L36 35 L32 40 Z" fill="#5B8FF9" opacity="0.8"/>
              <rect x="22" y="50" width="20" height="3" rx="1" fill="#5B8FF9" opacity="0.5"/>
              <ellipse cx="32" cy="35" rx="12" ry="15" fill="url(#strainGlow)"/>
            </svg>
          </div>
          <h3>{{ t('home.strainEntry') }}</h3>
          <p>菌种数据管理录入</p>
        </div>
        <div class="entry-card glass-card" @click="goToEntry('amplicon')">
          <div class="icon-wrapper amplicon-icon">
            <svg viewBox="0 0 64 64" class="entry-icon">
              <defs>
                <radialGradient id="ampliconGlow" cx="50%" cy="50%" r="70%">
                  <stop offset="0%" stop-color="#E67E22" stop-opacity="0.4"/>
                  <stop offset="100%" stop-color="#E67E22" stop-opacity="0"/>
                </radialGradient>
              </defs>
              <path d="M16 32 Q24 24 32 32 Q40 40 48 32" stroke="#E67E22" stroke-width="3" fill="none" opacity="0.9"/>
              <circle cx="16" cy="32" r="5" fill="#E67E22" opacity="0.7"/>
              <circle cx="32" cy="32" r="5" fill="#E67E22" opacity="0.7"/>
              <circle cx="48" cy="32" r="5" fill="#E67E22" opacity="0.7"/>
              <path d="M16 18 L16 46" stroke="#E67E22" stroke-width="2" opacity="0.4"/>
              <path d="M32 14 L32 50" stroke="#E67E22" stroke-width="2" opacity="0.4"/>
              <path d="M48 18 L48 46" stroke="#E67E22" stroke-width="2" opacity="0.4"/>
              <ellipse cx="32" cy="32" rx="18" ry="18" fill="url(#ampliconGlow)"/>
            </svg>
          </div>
          <h3>扩增子数据</h3>
          <p>扩增子数据管理录入</p>
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">{{ t('home.publicData') }}</h2>
      <div class="view-switcher">
        <div class="search-bar">
          <el-input v-model="searchQuery" :placeholder="t('common.search')" size="large" clearable class="custom-search-input">
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <el-button type="primary" size="large" @click="handleSearch" class="custom-search-btn">{{ t('common.search') }}</el-button>
          <el-button size="large" @click="showAdvancedSearch = true" class="advanced-search-btn">{{ t('common.advancedSearch') }}</el-button>
        </div>
        <div class="filter-controls">
          <div class="category-tabs">
            <span class="category-label">分类：</span>
            <span 
              v-for="cat in categories" 
              :key="cat"
              :class="['category-tab', { active: selectedCategory === cat }]"
              @click="selectedCategory = cat"
            >
              {{ cat }}
            </span>
          </div>
          <div class="view-controls">
            <el-button :type="viewMode === 'grid' ? 'primary' : 'default'" size="small" @click="viewMode = 'grid'" class="view-btn">
              <el-icon><Grid /></el-icon>
              卡片视图
            </el-button>
            <el-button :type="viewMode === 'list' ? 'primary' : 'default'" size="small" @click="viewMode = 'list'" class="view-btn">
              <el-icon><List /></el-icon>
              列表视图
            </el-button>
          </div>
        </div>
      </div>

      <div v-if="viewMode === 'grid'" class="data-container grid">
        <div v-for="item in paginatedData" :key="item.id" class="data-card" @click="goToDetail(item.id)">
          <div class="card-image">
            <img :src="getImageUrl(item.chineseName, item.type)" :alt="item.chineseName" @click.stop="openImagePreview(item)" />
            <span class="tag">{{ item.type.replace('标本', '') }}</span>
            <span v-if="item.isTypeSpecimen === '是'" class="tag type-specimen-tag">模式标本</span>
            <span class="click-indicator">点击放大</span>
          </div>
          <div class="card-content">
            <h3>{{ item.chineseName }}</h3>
            <p class="latin-name">{{ item.latinName }}</p>
            <div class="card-info">
              <div class="info-item">
                <span class="info-label">采集号</span>
                <span class="info-value">{{ item.collectionNumber }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">采集人</span>
                <span class="info-value">{{ item.collector }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">采集时间</span>
                <span class="info-value">{{ item.collectDate }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">采集地</span>
                <span class="info-value">{{ item.location }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <el-table v-else :data="paginatedData" style="width: 100%" class="data-table" @row-click="goToDetail">
        <el-table-column label="图片" width="80">
          <template #default="{ row }">
            <img :src="getImageUrl(row.chineseName, row.type)" :alt="row.chineseName" class="table-thumbnail" />
          </template>
        </el-table-column>
        <el-table-column prop="type" label="类型" width="120">
          <template #default="{ row }">
            <span class="table-tag">{{ row.type.replace('标本', '') }}</span>
            <span v-if="row.isTypeSpecimen === '是'" class="table-tag type-specimen-tag">模式标本</span>
          </template>
        </el-table-column>
        <el-table-column prop="collectionNumber" label="采集号" width="120" />
        <el-table-column prop="chineseName" label="中文名" width="150" />
        <el-table-column prop="latinName" label="拉丁名" min-width="180">
          <template #default="{ row }">
            <span class="latin-text">{{ row.latinName }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="collector" label="采集人" width="120" />
        <el-table-column prop="collectDate" label="采集时间" width="150" />
        <el-table-column prop="location" label="采集地" min-width="180" />
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click.stop="goToDetail(row.id)">查看</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          :page-size="pageSize"
          :total="filteredData.length"
          layout="prev, pager, next, jumper, total"
          background
          @current-change="handlePageChange"
        />
      </div>
    </section>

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
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useLocaleStore } from '@/stores/locale'
import { Search, Grid, List, Plus, Delete, Close, ArrowLeft, ArrowRight, Picture } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const localeStore = useLocaleStore()
const t = (key) => localeStore.t(key)

const searchQuery = ref('')
const showAdvancedSearch = ref(false)
const viewMode = ref('grid')
const mouseX = ref(0)
const mouseY = ref(0)

const previewVisible = ref(false)
const previewItem = ref(null)
const previewImages = ref([])
const previewIndex = ref(0)

const handleMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  mouseX.value = ((e.clientX - rect.left) / rect.width - 0.5) * 20
  mouseY.value = ((e.clientY - rect.top) / rect.height - 0.5) * 20
}

const statistics = ref({
  totalSpecies: 12580,
  totalSpecimens: 45620,
  edible: 2350,
  medicinal: 1890,
  toxic: 420
})

const categories = ['全部', '真菌标本', '地衣标本', '菌种数据', '扩增子数据']
const selectedCategory = ref('全部')

watch(selectedCategory, () => {
  currentPage.value = 1
})

const publicData = ref([
  {
    id: 1,
    collectionNumber: 'FUNGI-2024-001',
    chineseName: '冬虫夏草',
    latinName: 'Ophiocordyceps sinensis',
    type: '真菌标本',
    isTypeSpecimen: '是',
    collector: '张三',
    collectDate: '2024-05-15',
    location: '云南省香格里拉市',
    team: '真菌多样性研究组',
    projectName: '中国真菌资源多样性调查',
    country: '中国',
    provinceZh: '云南省',
    prefectureZh: '迪庆州',
    districtZh: '香格里拉市',
    smallLocation: '普达措国家公园',
    latitude: '27.79N',
    longitude: '99.83E',
    altitude: '3200',
    habitat: '高山草甸',
    substrate: '蝙蝠蛾幼虫',
    habit: '寄生',
    value: '药用'
  },
  {
    id: 2,
    collectionNumber: 'FUNGI-2024-002',
    chineseName: '松口蘑',
    latinName: 'Tricholoma matsutake',
    type: '真菌标本',
    isTypeSpecimen: '否',
    collector: '李四',
    collectDate: '2024-04-20',
    location: '四川省甘孜州',
    team: '大型真菌研究组',
    projectName: '西南真菌资源调查',
    country: '中国',
    provinceZh: '四川省',
    prefectureZh: '甘孜州',
    districtZh: '康定市',
    smallLocation: '贡嘎山自然保护区',
    latitude: '29.60N',
    longitude: '101.90E',
    altitude: '2800',
    habitat: '针阔混交林',
    substrate: '土壤',
    habit: '外生菌根',
    value: '食用'
  },
  {
    id: 3,
    collectionNumber: 'LICHEN-2024-001',
    chineseName: '梅衣',
    latinName: 'Parmelia saxatilis',
    type: '地衣标本',
    isTypeSpecimen: '否',
    collector: '王五',
    collectDate: '2024-03-10',
    location: '浙江省杭州市',
    team: '地衣多样性研究组',
    projectName: '华东地衣资源调查',
    country: '中国',
    provinceZh: '浙江省',
    prefectureZh: '杭州市',
    districtZh: '西湖区',
    smallLocation: '西湖风景区',
    latitude: '30.27N',
    longitude: '120.15E',
    altitude: '150',
    habitat: '阔叶林',
    substrate: '树皮',
    habit: '附生',
    value: '药用'
  },
  {
    id: 4,
    collectionNumber: 'FUNGI-2024-003',
    chineseName: '羊肚菌',
    latinName: 'Morchella esculenta',
    type: '真菌标本',
    isTypeSpecimen: '否',
    collector: '赵六',
    collectDate: '2024-02-15',
    location: '云南省丽江市',
    team: '真菌多样性研究组',
    projectName: '中国真菌资源多样性调查',
    country: '中国',
    provinceZh: '云南省',
    prefectureZh: '丽江市',
    districtZh: '玉龙县',
    smallLocation: '玉龙雪山',
    latitude: '27.05N',
    longitude: '100.25E',
    altitude: '2400',
    habitat: '针叶林',
    substrate: '腐木',
    habit: '腐生',
    value: '食用'
  },
  {
    id: 5,
    collectionNumber: 'FUNGI-2024-004',
    chineseName: '鸡枞菌',
    latinName: 'Termitomyces albuminosus',
    type: '真菌标本',
    isTypeSpecimen: '否',
    collector: '孙七',
    collectDate: '2024-01-20',
    location: '贵州省贵阳市',
    team: '热带真菌研究组',
    projectName: '西南真菌资源调查',
    country: '中国',
    provinceZh: '贵州省',
    prefectureZh: '贵阳市',
    districtZh: '花溪区',
    smallLocation: '青岩古镇',
    latitude: '26.35N',
    longitude: '106.70E',
    altitude: '1100',
    habitat: '阔叶林',
    substrate: '白蚁巢',
    habit: '共生',
    value: '食用'
  },
  {
    id: 6,
    collectionNumber: 'FUNGI-2023-001',
    chineseName: '牛肝菌',
    latinName: 'Boletus edulis',
    type: '真菌标本',
    isTypeSpecimen: '是',
    collector: '周八',
    collectDate: '2023-12-10',
    location: '四川省雅安市',
    team: '大型真菌研究组',
    projectName: '西南真菌资源调查',
    country: '中国',
    provinceZh: '四川省',
    prefectureZh: '雅安市',
    districtZh: '雨城区',
    smallLocation: '碧峰峡',
    latitude: '30.00N',
    longitude: '103.00E',
    altitude: '1200',
    habitat: '阔叶林',
    substrate: '土壤',
    habit: '外生菌根',
    value: '食用'
  },
  {
    id: 7,
    collectionNumber: 'LICHEN-2023-001',
    chineseName: '花耳',
    latinName: 'Dacrymyces stillatus',
    type: '地衣标本',
    isTypeSpecimen: '否',
    collector: '吴九',
    collectDate: '2023-11-15',
    location: '安徽省黄山市',
    team: '地衣多样性研究组',
    projectName: '华东地衣资源调查',
    country: '中国',
    provinceZh: '安徽省',
    prefectureZh: '黄山市',
    districtZh: '黄山区',
    smallLocation: '黄山风景区',
    latitude: '30.15N',
    longitude: '118.10E',
    altitude: '1500',
    habitat: '针叶林',
    substrate: '腐木',
    habit: '腐生',
    value: '其他'
  },
  {
    id: 8,
    collectionNumber: 'LICHEN-2023-002',
    chineseName: '鳞网衣',
    latinName: 'Psora decipiens',
    type: '地衣标本',
    isTypeSpecimen: '否',
    collector: '郑十',
    collectDate: '2023-10-20',
    location: '甘肃省兰州市',
    team: '地衣多样性研究组',
    projectName: '西北地衣资源调查',
    country: '中国',
    provinceZh: '甘肃省',
    prefectureZh: '兰州市',
    districtZh: '城关区',
    smallLocation: '白塔山',
    latitude: '36.05N',
    longitude: '103.80E',
    altitude: '1500',
    habitat: '草原',
    substrate: '岩石',
    habit: '石生',
    value: '其他'
  },
  {
    id: 9,
    collectionNumber: 'STRAIN-2023-001',
    chineseName: '酿酒酵母',
    latinName: 'Saccharomyces cerevisiae',
    type: '菌种数据',
    isTypeSpecimen: '否',
    collector: '王十一',
    collectDate: '2023-09-10',
    location: '上海市浦东新区',
    team: '微生物资源研究组',
    projectName: '工业微生物资源库',
    country: '中国',
    provinceZh: '上海市',
    prefectureZh: '浦东新区',
    districtZh: '张江',
    smallLocation: '张江高科技园区',
    latitude: '31.23N',
    longitude: '121.50E',
    altitude: '10',
    habitat: '人工培养',
    substrate: '培养基',
    habit: '兼性厌氧',
    value: '工业'
  },
  {
    id: 10,
    collectionNumber: 'STRAIN-2023-002',
    chineseName: '枯草芽孢杆菌',
    latinName: 'Bacillus subtilis',
    type: '菌种数据',
    isTypeSpecimen: '否',
    collector: '李十二',
    collectDate: '2023-08-15',
    location: '江苏省南京市',
    team: '微生物资源研究组',
    projectName: '农业微生物资源库',
    country: '中国',
    provinceZh: '江苏省',
    prefectureZh: '南京市',
    districtZh: '玄武区',
    smallLocation: '紫金山',
    latitude: '32.05N',
    longitude: '118.80E',
    altitude: '150',
    habitat: '土壤',
    substrate: '土壤',
    habit: '好氧',
    value: '农业'
  },
  {
    id: 11,
    collectionNumber: 'STRAIN-2023-003',
    chineseName: '大肠杆菌',
    latinName: 'Escherichia coli',
    type: '菌种数据',
    isTypeSpecimen: '否',
    collector: '张十三',
    collectDate: '2023-07-20',
    location: '北京市海淀区',
    team: '微生物资源研究组',
    projectName: '模式菌株资源库',
    country: '中国',
    provinceZh: '北京市',
    prefectureZh: '海淀区',
    districtZh: '中关村',
    smallLocation: '中科院微生物所',
    latitude: '39.98N',
    longitude: '116.30E',
    altitude: '50',
    habitat: '肠道',
    substrate: '培养基',
    habit: '兼性厌氧',
    value: '科研'
  },
  {
    id: 12,
    collectionNumber: 'AMPLICON-2023-001',
    chineseName: '土壤真菌群落',
    latinName: 'Soil fungal community',
    type: '扩增子数据',
    isTypeSpecimen: '否',
    collector: '刘十四',
    collectDate: '2023-06-10',
    location: '山东省济南市',
    team: '微生物生态研究组',
    projectName: '土壤微生物多样性',
    country: '中国',
    provinceZh: '山东省',
    prefectureZh: '济南市',
    districtZh: '历城区',
    smallLocation: '千佛山',
    latitude: '36.65N',
    longitude: '117.05E',
    altitude: '280',
    habitat: '森林土壤',
    substrate: '土壤',
    habit: '多样',
    value: '科研'
  },
  {
    id: 13,
    collectionNumber: 'AMPLICON-2023-002',
    chineseName: '森林细菌群落',
    latinName: 'Forest bacterial community',
    type: '扩增子数据',
    isTypeSpecimen: '否',
    collector: '陈十五',
    collectDate: '2023-05-15',
    location: '吉林省长春市',
    team: '微生物生态研究组',
    projectName: '森林微生物多样性',
    country: '中国',
    provinceZh: '吉林省',
    prefectureZh: '长春市',
    districtZh: '净月区',
    smallLocation: '净月潭',
    latitude: '43.85N',
    longitude: '125.45E',
    altitude: '230',
    habitat: '针阔混交林',
    substrate: '土壤',
    habit: '多样',
    value: '科研'
  },
  {
    id: 14,
    collectionNumber: 'AMPLICON-2023-003',
    chineseName: '根际微生物',
    latinName: 'Rhizosphere microbiota',
    type: '扩增子数据',
    isTypeSpecimen: '否',
    collector: '杨十六',
    collectDate: '2023-04-20',
    location: '河南省郑州市',
    team: '微生物生态研究组',
    projectName: '农业微生物组',
    country: '中国',
    provinceZh: '河南省',
    prefectureZh: '郑州市',
    districtZh: '金水区',
    smallLocation: '黄河滩区',
    latitude: '34.75N',
    longitude: '113.65E',
    altitude: '100',
    habitat: '农田',
    substrate: '根际土壤',
    habit: '多样',
    value: '农业'
  },
  {
    id: 15,
    collectionNumber: 'FUNGI-2023-002',
    chineseName: '竹荪',
    latinName: 'Dictyophora indusiata',
    type: '真菌标本',
    isTypeSpecimen: '否',
    collector: '黄十七',
    collectDate: '2023-03-25',
    location: '福建省南平市',
    team: '热带真菌研究组',
    projectName: '华南真菌资源调查',
    country: '中国',
    provinceZh: '福建省',
    prefectureZh: '南平市',
    districtZh: '武夷山市',
    smallLocation: '武夷山国家公园',
    latitude: '27.75N',
    longitude: '117.65E',
    altitude: '500',
    habitat: '竹林',
    substrate: '腐竹',
    habit: '腐生',
    value: '食用'
  },
  {
    id: 16,
    collectionNumber: 'FUNGI-2023-003',
    chineseName: '灵芝',
    latinName: 'Ganoderma lucidum',
    type: '真菌标本',
    isTypeSpecimen: '否',
    collector: '林十八',
    collectDate: '2023-02-28',
    location: '安徽省六安市',
    team: '药用真菌研究组',
    projectName: '药用真菌资源库',
    country: '中国',
    provinceZh: '安徽省',
    prefectureZh: '六安市',
    districtZh: '金寨县',
    smallLocation: '天堂寨',
    latitude: '31.55N',
    longitude: '115.85E',
    altitude: '800',
    habitat: '阔叶林',
    substrate: '腐木',
    habit: '腐生',
    value: '药用'
  },
  {
    id: 17,
    collectionNumber: 'LICHEN-2023-003',
    chineseName: '叶生地衣',
    latinName: 'Foliose lichen',
    type: '地衣标本',
    isTypeSpecimen: '否',
    collector: '何十九',
    collectDate: '2023-01-30',
    location: '湖北省神农架',
    team: '地衣多样性研究组',
    projectName: '华中地衣资源调查',
    country: '中国',
    provinceZh: '湖北省',
    prefectureZh: '神农架林区',
    districtZh: '松柏镇',
    smallLocation: '神农顶',
    latitude: '31.75N',
    longitude: '110.35E',
    altitude: '2800',
    habitat: '高山草甸',
    substrate: '岩石',
    habit: '石生',
    value: '其他'
  },
  {
    id: 18,
    collectionNumber: 'LICHEN-2022-001',
    chineseName: '枝状地衣',
    latinName: 'Fruticose lichen',
    type: '地衣标本',
    isTypeSpecimen: '是',
    collector: '罗二十',
    collectDate: '2022-12-25',
    location: '陕西省西安市',
    team: '地衣多样性研究组',
    projectName: '西北地衣资源调查',
    country: '中国',
    provinceZh: '陕西省',
    prefectureZh: '西安市',
    districtZh: '长安区',
    smallLocation: '秦岭',
    latitude: '33.85N',
    longitude: '108.95E',
    altitude: '1500',
    habitat: '针叶林',
    substrate: '树枝',
    habit: '附生',
    value: '其他'
  },
  {
    id: 19,
    collectionNumber: 'STRAIN-2022-001',
    chineseName: '乳酸菌',
    latinName: 'Lactic acid bacteria',
    type: '菌种数据',
    isTypeSpecimen: '否',
    collector: '谢二十一',
    collectDate: '2022-11-20',
    location: '广东省广州市',
    team: '微生物资源研究组',
    projectName: '食品微生物资源库',
    country: '中国',
    provinceZh: '广东省',
    prefectureZh: '广州市',
    districtZh: '天河区',
    smallLocation: '珠江新城',
    latitude: '23.13N',
    longitude: '113.35E',
    altitude: '10',
    habitat: '发酵食品',
    substrate: '培养基',
    habit: '厌氧',
    value: '食品'
  },
  {
    id: 20,
    collectionNumber: 'AMPLICON-2022-001',
    chineseName: '水体微生物组',
    latinName: 'Aquatic microbiome',
    type: '扩增子数据',
    isTypeSpecimen: '否',
    collector: '韩二十二',
    collectDate: '2022-10-15',
    location: '浙江省宁波市',
    team: '微生物生态研究组',
    projectName: '水生微生物多样性',
    country: '中国',
    provinceZh: '浙江省',
    prefectureZh: '宁波市',
    districtZh: '海曙区',
    smallLocation: '东钱湖',
    latitude: '29.85N',
    longitude: '121.55E',
    altitude: '5',
    habitat: '淡水湖泊',
    substrate: '水体',
    habit: '多样',
    value: '科研'
  }
])

const filteredData = computed(() => {
  if (selectedCategory.value === '全部') {
    return publicData.value
  }
  return publicData.value.filter(item => item.type === selectedCategory.value)
})

const currentPage = ref(1)
const pageSize = 12

const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  const end = start + pageSize
  return filteredData.value.slice(start, end)
})

const totalPages = computed(() => {
  return Math.ceil(filteredData.value.length / pageSize)
})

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

const goToEntry = (type) => {
  router.push({ path: '/entry', query: { type } })
}

const goToDetail = (row, column, event) => {
  const item = typeof row === 'object' && row !== null ? row : publicData.value.find(d => d.id === row)
  if (item) {
    router.push({
      path: '/public-detail',
      query: {
        id: item.id,
        chineseName: item.chineseName,
        latinName: item.latinName,
        type: item.type,
        collector: item.collector,
        collectDate: item.collectDate,
        location: item.location
      }
    })
  }
}

const handlePageChange = (page) => {
  currentPage.value = page
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

const handleSearch = () => {
  console.log('Searching:', searchQuery.value)
}

const getImageUrl = (chineseName, type) => {
  const baseUrl = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image'
  
  const prompts = {
    '冬虫夏草': `${chineseName} mushroom, Cordyceps sinensis, natural forest background, macro photography, scientific illustration style, high detail`,
    '松口蘑': `${chineseName} matsutake mushroom, Tricholoma matsutake, autumn forest, macro photography, natural lighting`,
    '梅衣': `${chineseName} lichen, Parmelia saxatilis, growing on tree bark, macro photography, natural environment`,
    '真菌标本': `fungi specimen, ${chineseName || 'mushroom'}, scientific photograph, macro, natural colors, high detail`,
    '地衣标本': `lichen specimen, ${chineseName || 'lichen'}, growing on rock or tree, macro photography`,
    '菌种数据': `microscopic fungi culture, scientific laboratory image, ${chineseName || 'fungal strain'}, petri dish`,
    '扩增子数据': `DNA sequence visualization, scientific data visualization, ${chineseName || 'genetic sequence'}, molecular biology`
  }
  
  const prompt = prompts[chineseName] || prompts[type] || prompts['真菌标本']
  const encodedPrompt = encodeURIComponent(prompt)
  
  return `${baseUrl}?prompt=${encodedPrompt}&image_size=landscape_4_3`
}

const openImagePreview = (item) => {
  previewItem.value = item
  previewImages.value = [1, 2, 3, 4].map(i => getImageUrl(item.chineseName, item.type))
  previewIndex.value = 0
  previewVisible.value = true
  document.body.style.overflow = 'hidden'
}

const closeImagePreview = () => {
  previewVisible.value = false
  document.body.style.overflow = ''
}

const prevPreview = () => {
  if (previewIndex.value > 0) {
    previewIndex.value--
  }
}

const nextPreview = () => {
  if (previewIndex.value < previewImages.value.length - 1) {
    previewIndex.value++
  }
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
  ElMessage.success('搜索已执行（演示模式）')
  showAdvancedSearch.value = false
}
</script>

<style scoped lang="scss">
.home {
  min-height: 100vh;
}

.hero-section {
  position: relative;
  height: 750px;
  padding: 60px 40px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  color: white;
  overflow: hidden;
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
  transition: transform 0.15s ease-out;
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

.hero-statistics {
  position: relative;
  z-index: 3;
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  transition: transform 0.15s ease-out;
}

.hero-content {
  position: relative;
  z-index: 3;
  max-width: 600px;
  padding-top: 0;
  padding-bottom: 0;
  margin-top: 200px;
  margin-bottom: 200px;
  transition: transform 0.1s ease-out;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  margin-top: 30px;
  margin-bottom: 30px;
  line-height: 1.2;
}

.hero-description {
  font-size: 15px;
  opacity: 0.9;
  line-height: 1.8;
  margin-top: 0;
  margin-bottom: 0;
}

.hero-statistics .stat-card {
  padding: 16px 28px;
  border-radius: 50px;
  text-align: center;
  min-width: 110px;
  background: rgba(0, 87, 54, 0.2);
  backdrop-filter: saturate(200%) blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.hero-statistics .stat-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    45deg,
    transparent 30%,
    rgba(255, 255, 255, 0.1) 50%,
    transparent 70%
  );
  transform: rotate(45deg);
  animation: lightSweep 8s infinite;
}

@keyframes lightSweep {
  0% {
    transform: translateX(-100%) rotate(45deg);
  }
  100% {
    transform: translateX(100%) rotate(45deg);
  }
}

.hero-statistics .stat-card:hover {
  background: rgba(0, 87, 54, 0.55);
  transform: scale(1.05);
}

.hero-statistics .stat-card .stat-value {
  font-size: 28px;
  font-weight: 800;
  color: white;
  margin-bottom: 4px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.hero-statistics .stat-card .stat-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
  letter-spacing: 0.5px;
}

.section-title {
  font-size: 28px;
  font-weight: 600;
  color: #333;
  margin-bottom: 32px;
  text-align: center;
}

.quick-entry-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 28px;
}

.entry-card {
  padding: 36px 24px;
  border-radius: 24px;
  text-align: center;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: saturate(180%) blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.entry-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    45deg,
    transparent 30%,
    rgba(255, 255, 255, 0.2) 50%,
    transparent 70%
  );
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 0.4s;
}

.entry-card:hover {
  transform: translateY(-8px) scale(1.03);
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: saturate(200%) blur(25px);
  box-shadow: 
    0 20px 40px rgba(0, 0, 0, 0.1),
    0 10px 20px rgba(0, 155, 99, 0.08);
}

.entry-card:hover::before {
  opacity: 1;
  animation: lightSweep 3s infinite;
}

.entry-card .icon-wrapper {
  width: 90px;
  height: 90px;
  margin: 0 auto 20px;
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.entry-card:hover .icon-wrapper {
  transform: scale(1.15);
}

.fungi-icon {
  background: radial-gradient(ellipse at center, rgba(0, 155, 99, 0.2) 0%, rgba(0, 155, 99, 0.05) 70%, transparent 100%);
  color: #009B63;
  box-shadow: 
    0 8px 32px rgba(0, 155, 99, 0.2),
    inset 0 0 30px rgba(0, 155, 99, 0.1);
}

.lichen-icon {
  background: radial-gradient(ellipse at center, rgba(107, 142, 78, 0.2) 0%, rgba(107, 142, 78, 0.05) 70%, transparent 100%);
  color: #6B8E4E;
  box-shadow: 
    0 8px 32px rgba(107, 142, 78, 0.2),
    inset 0 0 30px rgba(107, 142, 78, 0.1);
}

.strain-icon {
  background: radial-gradient(ellipse at center, rgba(91, 143, 249, 0.2) 0%, rgba(91, 143, 249, 0.05) 70%, transparent 100%);
  color: #5B8FF9;
  box-shadow: 
    0 8px 32px rgba(91, 143, 249, 0.2),
    inset 0 0 30px rgba(91, 143, 249, 0.1);
}

.amplicon-icon {
  background: radial-gradient(ellipse at center, rgba(230, 126, 34, 0.2) 0%, rgba(230, 126, 34, 0.05) 70%, transparent 100%);
  color: #E67E22;
  box-shadow: 
    0 8px 32px rgba(230, 126, 34, 0.2),
    inset 0 0 30px rgba(230, 126, 34, 0.1);
}

.entry-icon {
  width: 55px;
  height: 55px;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
}

.entry-card h3 {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.entry-card p {
  color: #666;
  font-size: 14px;
}

.search-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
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
  background-color: #f2f2f2;
  
  &:hover {
    background: rgba(0, 155, 99, 0.1);
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 155, 99, 0.15);
  }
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

.view-switcher .search-bar {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
  padding-top: 0;
  padding-bottom: 0;
  margin-top: 0;
  margin-bottom: 0;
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

.view-switcher .view-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.view-switcher .view-label {
  font-size: 14px;
  color: #666;
  font-weight: 500;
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

.view-switcher .view-controls .view-btn.el-button--default {
  background-color: #F2F2F2 !important;
  color: #606266 !important;
  border-color: #F2F2F2 !important;
}

.data-container.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
}

.data-table {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.data-table :deep(.el-table__header-wrapper th) {
  background-color: #F8FAFC;
  color: #333;
  font-weight: 600;
}

.data-table :deep(.el-table__row) {
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.data-table :deep(.el-table__row:hover) {
  background-color: rgba(0, 155, 99, 0.05);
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

.type-specimen-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 6px;
  background-color: #FFF0F0;
  color: #C53030;
  border: 1px solid #E53E3E;
  font-size: 12px;
  font-weight: 600;
  margin-left: 8px;
}

.table-thumbnail {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  object-fit: cover;
}

.no-image {
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  border-radius: 8px;
}

.latin-text {
  font-family: 'Times New Roman', Georgia, serif;
  font-style: italic;
  color: #666;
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

.card-image .tag.type-specimen-tag {
  top: 16px;
  left: 100px;
  right: auto;
  background: #FFF0F0;
  color: #C53030;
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
}

.card-actions {
  display: flex;
  justify-content: flex-end;
}

.card-actions .el-button {
  border-radius: 8px;
}

.advanced-search .section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.advanced-search .section-header .section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  text-align: left;
  margin-bottom: 0;
}

.advanced-search .search-rows {
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid #eee;
}

.advanced-search .search-rows-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.advanced-search .search-row {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  background: #f8fafc;
  border-radius: 12px;
}

.advanced-search .search-row .row-id {
  width: 60px;
  flex-shrink: 0;
}

.advanced-search .search-row .field-selector {
  flex: 0 0 180px;
}

.advanced-search .search-row .operator-selector {
  flex: 0 0 120px;
}

.advanced-search .search-row .keyword-input {
  flex: 1;
}

.advanced-search .search-row .row-actions {
  width: 40px;
  flex-shrink: 0;
}

.advanced-search .search-row .logic-operator {
  flex: 0 0 100px;
}

.advanced-search .search-row .logic-operator-placeholder {
  flex: 0 0 100px;
}

.advanced-search .dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 40px;
  padding: 20px 0;
}

.pagination-container :deep(.el-pagination) {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pagination-container :deep(.el-pagination.is-background .el-pager li:not(.disabled).active) {
  background-color: #009B63;
}

.pagination-container :deep(.el-pagination.is-background .el-pager li:not(.disabled):hover) {
  color: #009B63;
}

.pagination-container :deep(.el-pagination__total),
.pagination-container :deep(.el-pagination__jump) {
  font-weight: 500;
  color: #666;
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

.image-preview-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
}

.preview-content {
  position: relative;
  z-index: 1;
  max-width: 90vw;
  max-height: 90vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-image {
  max-width: 100%;
  max-height: 85vh;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.preview-close {
  position: absolute;
  top: -50px;
  right: 0;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.15);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.25);
    transform: scale(1.1);
  }
}

.preview-nav {
  position: absolute;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.15);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 2;
  
  &:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.25);
    transform: scale(1.1);
  }
  
  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
  
  &.prev { left: -80px; }
  &.next { right: -80px; }
  
  :deep(.el-icon) { color: white; }
}

.preview-counter {
  position: absolute;
  bottom: -40px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, 0.2);
  color: white;
  padding: 6px 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
}

@media (max-width: 768px) {
  .hero-section {
    padding: 40px 20px;
    height: 600px;
  }

  .hero-title {
    font-size: 32px;
  }

  .hero-subtitle {
    font-size: 18px;
  }

  .section-title {
    font-size: 22px;
  }

  .hero-statistics {
    gap: 12px;
  }

  .hero-statistics .stat-card {
    min-width: 90px;
    padding: 12px 20px;
  }

  .hero-statistics .stat-card .stat-value {
    font-size: 22px;
  }

  .hero-statistics .stat-card .stat-label {
    font-size: 10px;
  }

  .advanced-search .search-row {
    flex-wrap: wrap;
  }

  .advanced-search .search-row .logic-operator {
    flex: 0 0 100px;
  }

  .advanced-search .search-row .logic-operator-placeholder {
    flex: 0 0 100px;
  }

  .advanced-search .search-row .field-selector {
    flex: 1 1 120px;
  }

  .advanced-search .search-row .operator-selector {
    flex: 0 0 100px;
  }

  .advanced-search .search-row .keyword-input {
    flex: 1 1 100%;
  }

  .data-container.list .data-card {
    flex-direction: column;
    
    .card-image {
      width: 100%;
      border-radius: 20px 20px 0 0;
    }
    
    .card-content {
      border-radius: 0 0 20px 20px;
    }
  }

  .preview-nav {
    width: 50px;
    height: 50px;
    
    &.prev { left: 10px; }
    &.next { right: 10px; }
  }
  
  .preview-close {
    top: -45px;
    right: -10px;
    width: 45px;
    height: 45px;
  }
  
  .preview-image {
    max-height: 75vh;
  }
}
</style>
