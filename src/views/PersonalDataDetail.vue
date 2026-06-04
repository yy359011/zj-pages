<template>
  <div class="personal-detail-page">
    <div class="hero-section">
      <div class="hero-bg"></div>
      <div class="breadcrumb-wrapper">
        <el-breadcrumb separator="/" class="breadcrumb">
          <el-breadcrumb-item :to="{ path: '/personal' }">
            <a>个人数据管理</a>
          </el-breadcrumb-item>
          <el-breadcrumb-item>{{ data.chineseName || '标本详情' }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
      <div class="hero-content">
        <h1 class="hero-title">{{ data.chineseName || '标本详情' }}</h1>
        <p class="hero-latin">{{ data.latinName || '-' }}</p>
      </div>
    </div>

    <div v-if="previewVisible" class="image-preview-modal" @click.self="closeImagePreview">
      <div class="preview-overlay" @click="closeImagePreview"></div>
      <div class="preview-content">
        <button class="preview-close" @click="closeImagePreview">
          <el-icon size="28"><Close /></el-icon>
        </button>
        <button class="preview-nav prev" @click="prevPreview" :disabled="previewIndex === 0">
          <el-icon size="32"><ArrowLeft /></el-icon>
        </button>
        <img :src="previewImages[previewIndex]" :alt="data.chineseName" class="preview-image" />
        <button class="preview-nav next" @click="nextPreview" :disabled="previewIndex === previewImages.length - 1">
          <el-icon size="32"><ArrowRight /></el-icon>
        </button>
        <div class="preview-counter">{{ previewIndex + 1 }} / {{ previewImages.length }}</div>
      </div>
    </div>

    <div class="content-wrapper">
      <!-- 真菌标本详情 -->
      <div v-if="type === 'fungi'" class="main-content">
        <div class="image-section">
          <div class="image-carousel">
            <div class="carousel-main">
              <img :src="displayImages[currentIndex]" :alt="data.chineseName" class="main-img" @click="openImagePreview" />
              <div class="carousel-nav">
                <button class="nav-btn prev" @click="prevImage" :disabled="currentIndex === 0">
                  <el-icon size="24"><ArrowLeft /></el-icon>
                </button>
                <button class="nav-btn next" @click="nextImage" :disabled="currentIndex === displayImages.length - 1">
                  <el-icon size="24"><ArrowRight /></el-icon>
                </button>
              </div>
              <div class="image-counter">{{ currentIndex + 1 }} / {{ displayImages.length }}</div>
            </div>
            <div class="carousel-thumbs">
              <div 
                v-for="(img, idx) in displayImages" 
                :key="idx" 
                :class="['thumb-item', { active: idx === currentIndex }]"
                @click="currentIndex = idx"
              >
                <img :src="img" :alt="`缩略图 ${idx + 1}`" />
              </div>
            </div>
          </div>
        </div>

        <div class="info-section">
          <div class="info-block">
            <h3 class="block-title">基础信息</h3>
            <div class="info-list">
              <div class="info-item">
                <span class="info-label">标本类型</span>
                <span class="info-value">{{ data.specimenType || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">采集号</span>
                <span class="info-value">{{ data.collectionNumber || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">中文名</span>
                <span class="info-value">{{ data.chineseName || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">拉丁学名</span>
                <span class="info-value latin">{{ data.latinName || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">状态</span>
                <span :class="['info-value', data.status === 'synced' ? 'status-synced' : 'status-pending']">
                  {{ data.status === 'synced' ? '已同步' : '待同步' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="type === 'fungi'" class="info-block">
        <h3 class="block-title">采集地信息</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">国家</span>
            <span class="info-value">{{ data.country || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">省/自治区/直辖市</span>
            <span class="info-value">{{ data.province || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">市/州</span>
            <span class="info-value">{{ data.city || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">县/区</span>
            <span class="info-value">{{ data.county || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">乡/镇</span>
            <span class="info-value">{{ data.township || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">小地点</span>
            <span class="info-value">{{ data.smallLocation || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">经度</span>
            <span class="info-value">{{ data.longitude || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">纬度</span>
            <span class="info-value">{{ data.latitude || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">海拔</span>
            <span class="info-value">{{ data.altitude || '-' }} m</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'fungi'" class="info-block">
        <h3 class="block-title">生境/基物/习性/价值</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">生境</span>
            <span class="info-value">{{ data.habitat || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">生境详细信息</span>
            <span class="info-value">{{ data.habitatDetail || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">基物</span>
            <span class="info-value">{{ data.substrate || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">基物详细信息</span>
            <span class="info-value">{{ data.substrateDetail || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">生长习性</span>
            <span class="info-value">{{ data.growthHabit || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">生长习性详细信息</span>
            <span class="info-value">{{ data.growthHabitDetail || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">价值</span>
            <span class="info-value">{{ data.value || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">价值详细信息</span>
            <span class="info-value">{{ data.valueDetail || '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'fungi'" class="info-block">
        <h3 class="block-title">标本形态特征</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">菌盖</span>
            <span class="info-value">{{ data.cap || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">菌盖菌肉</span>
            <span class="info-value">{{ data.capFlesh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">菌褶(管)</span>
            <span class="info-value">{{ data.gillsPores || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">菌环</span>
            <span class="info-value">{{ data.annulus || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">菌柄</span>
            <span class="info-value">{{ data.stipe || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">菌柄基部</span>
            <span class="info-value">{{ data.stipeBase || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">菌柄菌肉</span>
            <span class="info-value">{{ data.stipeFlesh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">气味味道</span>
            <span class="info-value">{{ data.odorTaste || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">其他</span>
            <span class="info-value">{{ data.otherMorphology || '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'fungi'" class="info-block">
        <h3 class="block-title">野外记录名</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">野外记录名-物种拉丁名</span>
            <span class="info-value latin">{{ data.fieldSpeciesLat || data.latinName || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">野外记录名-物种中文名</span>
            <span class="info-value">{{ data.fieldSpeciesZh || data.chineseName || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">野外记录</span>
            <span class="info-value">{{ data.fieldNotes || '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'fungi'" class="info-block">
        <h3 class="block-title">标本保存类型</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">标本保存类型</span>
            <span class="info-value">{{ data.preservationType || '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'fungi'" class="info-block">
        <h3 class="block-title">野外备注</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">野外备注</span>
            <span class="info-value">{{ data.fieldRemarks || '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'fungi'" class="info-block">
        <h3 class="block-title">分类地位</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">界</span>
            <span class="info-value">{{ data.kingdom || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">门</span>
            <span class="info-value">{{ data.phylum || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">纲</span>
            <span class="info-value">{{ data.class || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">目</span>
            <span class="info-value">{{ data.order || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">科</span>
            <span class="info-value">{{ data.family || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">属</span>
            <span class="info-value">{{ data.genus || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">种</span>
            <span class="info-value">{{ data.species || '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'fungi'" class="info-block">
        <h3 class="block-title">物种形态描述</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">物种形态描述</span>
            <span class="info-value">{{ data.speciesDescription || '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'fungi'" class="info-block">
        <h3 class="block-title">DNA序列信息</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">分子片段</span>
            <span class="info-value">{{ data.molecularFragment || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">ITS序列</span>
            <span class="info-value mono">{{ data.itsSequence || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">nrLSU序列</span>
            <span class="info-value mono">{{ data.nrlsuSequence || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">tef1序列</span>
            <span class="info-value mono">{{ data.tef1Sequence || '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'fungi'" class="info-block">
        <h3 class="block-title">其他属性</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">分布区域</span>
            <span class="info-value">{{ data.distribution || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">特有性</span>
            <span class="info-value">{{ data.endemic || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">红色名录评估等级</span>
            <span class="info-value">{{ data.redListStatus || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">红色名录评估依据文献</span>
            <span class="info-value">{{ data.redListReference || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">备注(生成备注文本)</span>
            <span class="info-value">{{ data.generalRemarks || '-' }}</span>
          </div>
        </div>
      </div>

      <!-- 地衣标本详情 -->
      <div v-if="type === 'lichen'" class="main-content">
        <div class="image-section">
          <div class="image-carousel">
            <div class="carousel-main">
              <img :src="displayImages[currentIndex]" :alt="data.chineseName" class="main-img" @click="openImagePreview" />
              <div class="carousel-nav">
                <button class="nav-btn prev" @click="prevImage" :disabled="currentIndex === 0">
                  <el-icon size="24"><ArrowLeft /></el-icon>
                </button>
                <button class="nav-btn next" @click="nextImage" :disabled="currentIndex === displayImages.length - 1">
                  <el-icon size="24"><ArrowRight /></el-icon>
                </button>
              </div>
              <div class="image-counter">{{ currentIndex + 1 }} / {{ displayImages.length }}</div>
            </div>
            <div class="carousel-thumbs">
              <div 
                v-for="(img, idx) in displayImages" 
                :key="idx" 
                :class="['thumb-item', { active: idx === currentIndex }]"
                @click="currentIndex = idx"
              >
                <img :src="img" :alt="`缩略图 ${idx + 1}`" />
              </div>
            </div>
          </div>
        </div>

        <div class="info-section">
          <div class="info-block">
            <h3 class="block-title">基础信息</h3>
            <div class="info-list">
              <div class="info-item">
                <span class="info-label">采集号</span>
                <span class="info-value">{{ data.collectionNumber || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">中文名</span>
                <span class="info-value">{{ data.chineseName || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">拉丁学名</span>
                <span class="info-value latin">{{ data.latinName || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">状态</span>
                <span :class="['info-value', data.status === 'synced' ? 'status-synced' : 'status-pending']">
                  {{ data.status === 'synced' ? '已同步' : '待同步' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="type === 'lichen'" class="info-block">
        <h3 class="block-title">采集信息</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">采集人</span>
            <span class="info-value">{{ data.collector || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">采集日期</span>
            <span class="info-value">{{ data.collectDate || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">采集地</span>
            <span class="info-value">{{ data.location || '-' }}</span>
          </div>
        </div>
      </div>

      <!-- 菌种数据详情 -->
      <div v-if="type === 'strain'" class="main-content">
        <div class="image-section">
          <div class="image-carousel">
            <div class="carousel-main">
              <img :src="displayImages[currentIndex]" :alt="data.chineseName" class="main-img" @click="openImagePreview" />
              <div class="carousel-nav">
                <button class="nav-btn prev" @click="prevImage" :disabled="currentIndex === 0">
                  <el-icon size="24"><ArrowLeft /></el-icon>
                </button>
                <button class="nav-btn next" @click="nextImage" :disabled="currentIndex === displayImages.length - 1">
                  <el-icon size="24"><ArrowRight /></el-icon>
                </button>
              </div>
              <div class="image-counter">{{ currentIndex + 1 }} / {{ displayImages.length }}</div>
            </div>
            <div class="carousel-thumbs">
              <div 
                v-for="(img, idx) in displayImages" 
                :key="idx" 
                :class="['thumb-item', { active: idx === currentIndex }]"
                @click="currentIndex = idx"
              >
                <img :src="img" :alt="`缩略图 ${idx + 1}`" />
              </div>
            </div>
          </div>
        </div>

        <div class="info-section">
          <div class="info-block">
            <h3 class="block-title">基础信息</h3>
            <div class="info-list">
              <div class="info-item">
                <span class="info-label">采集号</span>
                <span class="info-value">{{ data.collectionNumber || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">中文名</span>
                <span class="info-value">{{ data.chineseName || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">拉丁学名</span>
                <span class="info-value latin">{{ data.genusName && data.speciesEpithet ? `${data.genusName} ${data.speciesEpithet}` : '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">状态</span>
                <span :class="['info-value', data.status === 'synced' ? 'status-synced' : 'status-pending']">
                  {{ data.status === 'synced' ? '已同步' : '待同步' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="type === 'strain'" class="info-block">
        <h3 class="block-title">采集信息</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">采集人</span>
            <span class="info-value">{{ data.collector || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">采集日期</span>
            <span class="info-value">{{ data.collectDate || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">采集地</span>
            <span class="info-value">{{ data.location || '-' }}</span>
          </div>
        </div>
      </div>

      <!-- 扩增子数据详情 -->
      <div v-if="type === 'amplicon'" class="main-content">
        <div class="image-section">
          <div class="image-carousel">
            <div class="carousel-main">
              <img :src="displayImages[currentIndex]" :alt="data.chineseName" class="main-img" @click="openImagePreview" />
              <div class="carousel-nav">
                <button class="nav-btn prev" @click="prevImage" :disabled="currentIndex === 0">
                  <el-icon size="24"><ArrowLeft /></el-icon>
                </button>
                <button class="nav-btn next" @click="nextImage" :disabled="currentIndex === displayImages.length - 1">
                  <el-icon size="24"><ArrowRight /></el-icon>
                </button>
              </div>
              <div class="image-counter">{{ currentIndex + 1 }} / {{ displayImages.length }}</div>
            </div>
            <div class="carousel-thumbs">
              <div 
                v-for="(img, idx) in displayImages" 
                :key="idx" 
                :class="['thumb-item', { active: idx === currentIndex }]"
                @click="currentIndex = idx"
              >
                <img :src="img" :alt="`缩略图 ${idx + 1}`" />
              </div>
            </div>
          </div>
        </div>

        <div class="info-section">
          <div class="info-block">
            <h3 class="block-title">基础信息</h3>
            <div class="info-list">
              <div class="info-item">
                <span class="info-label">采集号</span>
                <span class="info-value">{{ data.collectionNumber || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">中文名</span>
                <span class="info-value">{{ data.chineseName || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">拉丁学名</span>
                <span class="info-value latin">{{ data.latinName || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">状态</span>
                <span :class="['info-value', data.status === 'synced' ? 'status-synced' : 'status-pending']">
                  {{ data.status === 'synced' ? '已同步' : '待同步' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="type === 'amplicon'" class="info-block">
        <h3 class="block-title">采集信息</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">采集人</span>
            <span class="info-value">{{ data.collector || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">采集日期</span>
            <span class="info-value">{{ data.collectDate || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">采集地</span>
            <span class="info-value">{{ data.location || '-' }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ArrowLeft, ArrowRight, Close } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

const type = ref(route.query.type || 'fungi')
const id = ref(route.query.id)

const data = ref({})
const currentIndex = ref(0)
const previewVisible = ref(false)
const previewImages = ref([])
const previewIndex = ref(0)

const displayImages = computed(() => {
  const baseUrl = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image'
  const typePrompts = {
    fungi: `beautiful ${data.value.chineseName || 'mushroom'} in forest, macro photography, scientific illustration, high detail`,
    lichen: `${data.value.chineseName || 'lichen'} growing on tree bark, macro photography, natural environment`,
    strain: `microscopic fungi culture, scientific laboratory image, ${data.value.chineseName || 'fungal strain'}, petri dish`,
    amplicon: `DNA sequence visualization, scientific data visualization, genetic sequence, molecular biology`
  }
  const prompt = encodeURIComponent(typePrompts[type.value] || typePrompts.fungi)
  return [1, 2, 3, 4].map(i => `${baseUrl}?prompt=${prompt}&image_size=landscape_4_3`)
})

onMounted(() => {
  // 模拟数据加载，实际项目中应该从API获取
  const mockData = {
    fungi: {
      chineseName: '松茸',
      latinName: 'Tricholoma matsutake',
      specimenType: '真菌标本',
      collectionNumber: 'FUNGI-2024-001',
      affiliatedUnit: '浙江大学',
      affiliatedTeam: '真菌多样性研究团队',
      affiliatedProject: '中国西南大型真菌多样性调查',
      country: '中国',
      province: '云南省',
      city: '昆明市',
      county: '盘龙区',
      township: '双龙乡',
      smallLocation: '黄龙箐',
      longitude: '102.845',
      latitude: '25.123',
      altitude: '1890',
      habitat: '针叶林',
      habitatDetail: '云南松针阔叶混交林中，海拔1800-2000m，郁闭度0.7',
      substrate: '土',
      substrateDetail: '腐殖质层，pH值5.8-6.2',
      growthHabit: '散生',
      growthHabitDetail: '单生或数个簇生于云南松根系周围',
      value: '食用、药用',
      valueDetail: '著名食用菌，有研究表明具有抗癌功效',
      cap: '菌盖直径5-15cm，扁半球形至近平展，污白色，具黄褐色至栗褐色平伏的纤毛状鳞片，干燥。',
      capFlesh: '菌肉白色，厚，致密，受伤时不变色或稍变浅褐色。',
      gillsPores: '菌褶弯生，白色，稠密，不等长，褶缘完整。',
      annulus: '无',
      stipe: '菌柄圆柱形，长4-12cm，直径1.5-3cm，白色，光滑或具纤毛状鳞片，内部实心。',
      stipeBase: '菌柄基部略膨大，具白色绒毛状菌丝。',
      stipeFlesh: '菌柄菌肉白色，纤维质，实心。',
      odorTaste: '气味香浓，味鲜美。',
      otherMorphology: '孢子印白色。孢子无色，光滑，椭圆形，5.5-7×4-5μm。',
      fieldSpeciesLat: 'Tricholoma matsutake',
      fieldSpeciesZh: '松茸',
      fieldNotes: '在云南松针阔叶混交林中发现，群生或散生，生长于海拔1800-2000m的山区，与云南松形成外生菌根。',
      preservationType: '烘干标本',
      fieldRemarks: '此次采集获得5份标本，均为成熟子实体，标本状态良好。',
      kingdom: '真菌界',
      phylum: '担子菌门',
      class: '伞菌纲',
      order: '伞菌目',
      family: '口蘑科',
      genus: '口蘑属',
      species: '松口蘑',
      speciesDescription: '子实体中等至较大。菌盖直径5-15cm，扁半球形至近平展，污白色，具黄褐色至栗褐色平伏的纤毛状鳞片，干燥。菌肉白色，厚，致密。菌褶弯生，白色，稠密，不等长。菌柄圆柱形，长4-12cm，直径1.5-3cm，白色，光滑或具纤毛状鳞片，内部实心。孢子印白色。孢子无色，光滑，椭圆形。',
      molecularFragment: 'ITS + nrLSU',
      itsSequence: 'GTGCCCTTCGGGATGACCCCAATCGACGTTTCTCGCGCTCGCGAGTCCGCTGTTCACGCGCCGTCTCGTTCAACCGCGTATCGGTCCGTAGCGACAAGCAGATCCAGCATGGTTTGCAAACCGCGCTGGTGCATTTGCAGACGCAGCCCGTCCGAGCGAGGGCGCGAGGCCCGTGGTGGCCGCAAAGCGCCCGGTTACGGTCGGAGCGCTGATGAAGAACGCAGCGAAATGCGATAAGTAATGTGAATTGCAGAATTCAGTGAATCATCGAATCTTTGAACGCACATTGCGCCCTTTGGTATTCCAAAGGCATGCCTGTTTGAGTGTCATAAATTCTCGAGCGATACAAGCGCTGTAGATTGTGCGTCCCGACCCCGAGTAGGGGGCGAGAGTCAGCGCCTTTTGGGGTCGTCTGTGCCGGAGGTCC',
      nrlsuSequence: 'ACCCGTCGACGGTATCGAGTCTTTGAACGCAAGTTGCGCCCGAGGCCCGTGGTCGGGCGGCCGGCTGAAGAACGCCGAGAACGCAGCGAAATGCGATAAGTAATGTGAATTGCAGAATTCAGTGAATCATCGAATCTTTGAACGCACATTGCGCCCTTTGGTATTCC',
      tef1Sequence: 'ATGTCTGGTGGTGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAAGAA',
      distribution: '中国西南地区、日本、朝鲜半岛',
      endemic: '非特有',
      redListStatus: '易危(VU)',
      redListReference: '中国生物多样性红色名录-大型真菌卷，2020年',
      generalRemarks: '该物种为著名食用菌，由于过度采集和栖息地破坏，种群数量下降，需加强保护。',
      status: 'synced'
    },
    lichen: {
      collectionNumber: 'LICHEN-2024-001',
      chineseName: '松萝',
      latinName: 'Usnea diffracta',
      collector: '张三',
      collectDate: '2024-01-15',
      location: '云南大理',
      status: 'synced'
    },
    strain: {
      collectionNumber: 'STRAIN-2024-001',
      chineseName: '酿酒酵母',
      genusName: 'Saccharomyces',
      speciesEpithet: 'cerevisiae',
      collector: '张三',
      collectDate: '2024-01-15',
      location: '上海浦东',
      status: 'synced'
    },
    amplicon: {
      collectionNumber: 'AMPLICON-2024-001',
      chineseName: '松口蘑',
      latinName: 'Tricholoma matsutake',
      collector: '张三',
      collectDate: '2024-01-15',
      location: '云南昆明',
      status: 'synced'
    }
  }
  data.value = mockData[type.value] || mockData.fungi
})

const prevImage = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const nextImage = () => {
  if (currentIndex.value < displayImages.value.length - 1) {
    currentIndex.value++
  }
}

const openImagePreview = () => {
  previewImages.value = displayImages.value
  previewIndex.value = currentIndex.value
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
</script>

<style scoped lang="scss">
.personal-detail-page {
  min-height: 100vh;
  background: #F8FAFC;
}

.hero-section {
  position: relative;
  height: 400px;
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

.breadcrumb-wrapper {
  position: absolute;
  bottom: 30px;
  left: 0;
  right: 0;
  z-index: 3;
  width: 100%;
  max-width: 1200px;
  padding: 0 24px;
  margin: 0 auto;
}

.breadcrumb {
  background: transparent;
  padding: 0;
  box-shadow: none;
}

:deep(.el-breadcrumb__item) {
  .el-breadcrumb__inner {
    color: white;
    font-weight: 500;
    a {
      color: white;
      &:hover { color: #86efac; }
    }
  }
  .el-breadcrumb__separator { color: rgba(255, 255, 255, 0.7); }
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
}

.hero-title { font-size: 40px; font-weight: 700; margin-bottom: 16px; }
.hero-latin { font-size: 20px; font-style: italic; opacity: 0.9; font-family: Georgia, 'Times New Roman', serif; }

.content-wrapper {
  max-width: 1200px;
  margin: -40px auto 0;
  padding: 0 24px 60px;
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.main-content {
  display: grid;
  grid-template-columns: 400px 1fr;
  gap: 24px;
}

.image-section {
  background: white;
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.image-carousel { display: flex; flex-direction: column; gap: 16px; }

.carousel-main {
  position: relative;
  width: 100%;
  padding-bottom: 75%;
  border-radius: 12px;
  overflow: hidden;
  background: #f8fafc;
}

.main-img { 
  position: absolute;
  top: 0;
  left: 0;
  width: 100%; 
  height: 100%; 
  object-fit: cover; 
}

.carousel-nav {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  justify-content: space-between;
  padding: 0 12px;
  pointer-events: none;
}

.nav-btn {
  pointer-events: auto;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  
  &:hover:not(:disabled) { background: white; transform: scale(1.1); }
  &:disabled { opacity: 0.4; cursor: not-allowed; }
  
  :deep(.el-icon) { color: #333; }
}

.image-counter {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 500;
}

.carousel-thumbs {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding-bottom: 8px;
  
  &::-webkit-scrollbar { height: 6px; }
  &::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 3px; }
  &::-webkit-scrollbar-thumb { background: #ccc; border-radius: 3px; }
}

.thumb-item {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  border: 3px solid transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover { border-color: #009B63; transform: scale(1.05); }
  &.active { border-color: #009B63; box-shadow: 0 0 0 2px rgba(0, 155, 99, 0.2); }
  
  img { width: 100%; height: 100%; object-fit: cover; }
}

.info-section { display: flex; flex-direction: column; gap: 20px; }

.info-block {
  background: white;
  border-radius: 20px;
  padding: 28px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.block-title {
  font-size: 18px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid #009B63;
  display: inline-block;
}

.info-list { display: flex; flex-direction: column; gap: 14px; }

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f3f4f6;
  
  &:last-child { border-bottom: none; }
}

.info-label { color: #6b7280; font-size: 14px; font-weight: 500; }

.info-value {
  color: #374151;
  font-size: 15px;
  font-weight: 600;
  text-align: right;
  max-width: 60%;
  
  &.latin { font-style: italic; color: #009B63; font-family: Georgia, 'Times New Roman', serif; }
  &.status-synced { color: #059669; }
  &.status-pending { color: #d97706; }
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

@media (max-width: 960px) {
  .main-content { grid-template-columns: 1fr; }
  .carousel-main { height: 300px; }
}

@media (max-width: 768px) {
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

@media (max-width: 640px) {
  .hero-section { height: 300px; }
  .hero-title { font-size: 28px; }
  .hero-latin { font-size: 16px; }
  .content-wrapper { padding: 0 16px 40px; margin-top: -40px; }
  .carousel-main { height: 250px; }
  .thumb-item { width: 60px; height: 60px; }
}
</style>