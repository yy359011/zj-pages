<template>
  <div class="entry-detail-page">
    <div class="hero-section">
      <div class="hero-bg"></div>
      <div class="breadcrumb-wrapper">
        <el-breadcrumb separator="/" class="breadcrumb">
          <el-breadcrumb-item :to="{ path: '/entry' }">
            <a>标本信息录入</a>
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

      <div class="info-block">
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
          <div class="info-item">
            <span class="info-label">省(中文)</span>
            <span class="info-value">{{ data.provinceZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">市(中文)</span>
            <span class="info-value">{{ data.cityZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">乡镇(中文)</span>
            <span class="info-value">{{ data.townZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">省(英文)</span>
            <span class="info-value">{{ data.provinceEn || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">市(英文)</span>
            <span class="info-value">{{ data.cityEn || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">乡镇(英文)</span>
            <span class="info-value">{{ data.townEn || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">海拔</span>
            <span class="info-value">{{ data.altitude || '-' }} m</span>
          </div>
          <div class="info-item">
            <span class="info-label">生境</span>
            <span class="info-value">{{ data.habitat || '-' }}</span>
          </div>
        </div>
      </div>

      <div class="info-block">
        <h3 class="block-title">形态特征</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">形态描述</span>
            <span class="info-value">{{ data.morphology || '-' }}</span>
          </div>
        </div>
      </div>

      <div class="info-block">
        <h3 class="block-title">野外记录</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">野外记录名-物种拉丁名</span>
            <span class="info-value latin">{{ data.fieldRecordLatin || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">野外记录名-物种中文名</span>
            <span class="info-value">{{ data.fieldRecordZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">野外记录</span>
            <span class="info-value">{{ data.fieldNotes || '-' }}</span>
          </div>
        </div>
      </div>

      <div class="info-block">
        <h3 class="block-title">鉴定信息</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">鉴定方式</span>
            <span class="info-value">{{ data.identificationMethod || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">鉴定人</span>
            <span class="info-value">{{ data.identifier || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">鉴定日期</span>
            <span class="info-value">{{ data.identificationDate || '-' }}</span>
          </div>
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
          <div class="info-item">
            <span class="info-label">分子片段</span>
            <span class="info-value mono">{{ data.molecularFragment || '-' }}</span>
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
                <span class="info-label">馆藏号</span>
                <span class="info-value">{{ data.collectionNo || '-' }}</span>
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
          <div class="info-item">
            <span class="info-label">省(中文)</span>
            <span class="info-value">{{ data.provinceZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">市(中文)</span>
            <span class="info-value">{{ data.cityZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">乡镇(中文)</span>
            <span class="info-value">{{ data.townZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">省(英文)</span>
            <span class="info-value">{{ data.provinceEn || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">市(英文)</span>
            <span class="info-value">{{ data.cityEn || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">乡镇(英文)</span>
            <span class="info-value">{{ data.townEn || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">海拔</span>
            <span class="info-value">{{ data.altitude || '-' }} m</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'lichen'" class="info-block">
        <h3 class="block-title">其他信息</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">生境</span>
            <span class="info-value">{{ data.habitat || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">分子材料</span>
            <span class="info-value">{{ data.molecularMaterial ? '有' : '无' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">鉴定人</span>
            <span class="info-value">{{ data.identifier || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">鉴定日期</span>
            <span class="info-value">{{ data.identificationDate || '-' }}</span>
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
                <span class="info-label">菌株编号</span>
                <span class="info-value">{{ data.strainNo || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">中文名</span>
                <span class="info-value">{{ data.chineseName || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">属名</span>
                <span class="info-value latin">{{ data.genusName || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">种名加词</span>
                <span class="info-value latin">{{ data.speciesEpithet || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">状态</span>
                <span :class="['info-value', data.status === 'synced' ? 'status-synced' : 'status-pending']">
                  {{ data.status === 'synced' ? '已同步' : '待同步' }}
                </span>
              </div>
              <div class="info-item">
                <span class="info-label">是否模式菌株</span>
                <span class="info-value">{{ data.isTypeStrain ? '是' : '否' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="type === 'strain'" class="info-block">
        <h3 class="block-title">培养信息</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">培养基</span>
            <span class="info-value">{{ data.mediumName || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">培养温度</span>
            <span class="info-value">{{ data.cultureTemp || '-' }} °C</span>
          </div>
          <div class="info-item">
            <span class="info-label">保存方法</span>
            <span class="info-value">{{ data.preservationMethod || '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'strain'" class="info-block">
        <h3 class="block-title">特征特性</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">特征描述</span>
            <span class="info-value">{{ data.characteristic || '-' }}</span>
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
            <span class="info-label">采集地</span>
            <span class="info-value">{{ data.location || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">采集日期</span>
            <span class="info-value">{{ data.collectDate || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">分离人</span>
            <span class="info-value">{{ data.isolator || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">分离日期</span>
            <span class="info-value">{{ data.isolationDate || '-' }}</span>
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
                <span class="info-label">数据源</span>
                <span class="info-value">{{ data.dataSource || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">样本类型</span>
                <span class="info-value">{{ data.sampleType || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">样本编号</span>
                <span class="info-value">{{ data.sampleNo || '-' }}</span>
              </div>
              <div class="info-item">
                <span class="info-label">ASV号</span>
                <span class="info-value">{{ data.asvNo || '-' }}</span>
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
        <h3 class="block-title">分类信息</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">界(拉丁)</span>
            <span class="info-value latin">{{ data.kingdomLat || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">界(中文)</span>
            <span class="info-value">{{ data.kingdomZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">门(拉丁)</span>
            <span class="info-value latin">{{ data.phylumLat || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">门(中文)</span>
            <span class="info-value">{{ data.phylumZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">纲(拉丁)</span>
            <span class="info-value latin">{{ data.classLat || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">纲(中文)</span>
            <span class="info-value">{{ data.classZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">目(拉丁)</span>
            <span class="info-value latin">{{ data.orderLat || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">目(中文)</span>
            <span class="info-value">{{ data.orderZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">科(拉丁)</span>
            <span class="info-value latin">{{ data.familyLat || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">科(中文)</span>
            <span class="info-value">{{ data.familyZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">属(拉丁)</span>
            <span class="info-value latin">{{ data.genusLat || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">属(中文)</span>
            <span class="info-value">{{ data.genusZh || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">种(拉丁)</span>
            <span class="info-value latin">{{ data.speciesLat || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">种(中文)</span>
            <span class="info-value">{{ data.speciesZh || '-' }}</span>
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
          <div class="info-item">
            <span class="info-label">生境</span>
            <span class="info-value">{{ data.habitat || '-' }}</span>
          </div>
        </div>
      </div>

      <div v-if="type === 'amplicon'" class="info-block">
        <h3 class="block-title">序列信息</h3>
        <div class="info-list">
          <div class="info-item">
            <span class="info-label">ITS1序列</span>
            <span class="info-value mono">{{ data.its1 || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">ITS2序列</span>
            <span class="info-value mono">{{ data.its2 || '-' }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">完整ITS序列</span>
            <span class="info-value mono">{{ data.itsFull || '-' }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Picture, ArrowLeft, ArrowRight, Close } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

const type = ref(route.query.type || 'fungi')
const id = ref(route.query.id)

const pageTitle = computed(() => {
  const titles = {
    fungi: '真菌标本详情',
    lichen: '地衣标本详情',
    strain: '菌种数据详情',
    amplicon: '扩增子数据详情'
  }
  return titles[type.value] || '标本详情'
})

const data = ref({})
const currentIndex = ref(0)
const previewVisible = ref(false)
const previewImages = ref([])
const previewIndex = ref(0)

const displayImages = computed(() => {
  const baseUrl = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image'
  const prompts = {
    fungi: `beautiful ${data.value.chineseName || 'mushroom'} in forest, macro photography, scientific illustration, high detail`,
    lichen: `${data.value.chineseName || 'lichen'} growing on tree bark, macro photography, natural environment`,
    strain: `microscopic fungi culture, scientific laboratory image, ${data.value.chineseName || 'fungal strain'}, petri dish`,
    amplicon: `DNA sequence visualization, scientific data visualization, genetic sequence, molecular biology`
  }
  const prompt = encodeURIComponent(prompts[type.value] || prompts.fungi)
  return [1, 2, 3, 4].map(i => `${baseUrl}?prompt=${prompt}&image_size=landscape_4_3`)
})

onMounted(() => {
  const mockData = {
    fungi: {
      specimenType: '采集标本录入',
      chineseName: '松茸',
      latinName: 'Tricholoma matsutake',
      collector: '张三',
      collectDate: '2024-01-15',
      location: '云南省昆明市',
      provinceZh: '云南省',
      cityZh: '昆明市',
      townZh: '盘龙区',
      provinceEn: 'Yunnan Province',
      cityEn: 'Kunming City',
      townEn: 'Panlong District',
      altitude: 1890,
      habitat: '云南松林下',
      morphology: '子实体中等至较大。菌盖直径5-15cm，扁半球形至近平展，污白色，具黄褐色至栗褐色平伏的纤毛状鳞片，干燥。',
      fieldRecordLatin: 'Tricholoma matsutake',
      fieldRecordZh: '松茸',
      fieldNotes: '在云南松针阔叶混交林中发现，群生或散生。',
      identificationMethod: '形态学鉴定',
      identifier: '李四',
      identificationDate: '2024-01-20',
      kingdom: '真菌界',
      phylum: '担子菌门',
      class: '伞菌纲',
      order: '伞菌目',
      family: '口蘑科',
      genus: '口蘑属',
      species: '松口蘑',
      molecularFragment: '>g-FXP870TTGAGCAAGCAGACAATCCAATGGCGTAGATAATTATCACACCAATAGACAAAGTCAAAAGTCAACCAAGCTAATGCATTTCAAGGGAGTTGACTTTCACCAACAAAACCCTCACATCCAAAAAAAA',
      status: 'synced',
      uploadedImage: '',
      specimenImages: []
    },
    lichen: {
      collectionNo: 'LC2024001',
      chineseName: '松萝',
      latinName: 'Usnea diffracta',
      collector: '张三',
      collectDate: '2024-02-10',
      location: '四川省阿坝藏族羌族自治州',
      provinceZh: '四川省',
      cityZh: '阿坝州',
      townZh: '松潘县',
      provinceEn: 'Sichuan Province',
      cityEn: 'Aba Prefecture',
      townEn: 'Songpan County',
      altitude: 3200,
      habitat: '冷杉树干附生',
      molecularMaterial: true,
      identifier: '王五',
      identificationDate: '2024-02-15',
      status: 'pending',
      uploadedImage: '',
      specimenImages: []
    },
    strain: {
      strainNo: 'STR2024001',
      chineseName: '酿酒酵母',
      genusName: 'Saccharomyces',
      speciesEpithet: 'cerevisiae',
      isTypeStrain: false,
      characteristic: '革兰氏阳性，椭圆形至球形，通过出芽方式无性繁殖。',
      mediumName: 'YPD培养基',
      cultureTemp: 30,
      preservationMethod: '-80℃甘油保藏',
      collector: '赵六',
      location: '陕西省西安市',
      collectDate: '2024-03-01',
      isolator: '钱七',
      isolationDate: '2024-03-05',
      status: 'synced',
      uploadedImage: '',
      specimenImages: []
    },
    amplicon: {
      dataSource: '文献',
      sampleType: '土壤样本',
      sampleNo: 'Sample2024001',
      asvNo: 'ASV001',
      kingdomLat: 'Fungi',
      kingdomZh: '真菌界',
      phylumLat: 'Basidiomycota',
      phylumZh: '担子菌门',
      classLat: 'Agaricomycetes',
      classZh: '伞菌纲',
      orderLat: 'Agaricales',
      orderZh: '伞菌目',
      familyLat: 'Tricholomataceae',
      familyZh: '口蘑科',
      genusLat: 'Tricholoma',
      genusZh: '口蘑属',
      speciesLat: 'Tricholoma matsutake',
      speciesZh: '松口蘑',
      collector: '张三',
      collectDate: '2024-04-01',
      location: '云南省大理白族自治州',
      longitude: 100.22,
      latitude: 25.60,
      altitude: 2100,
      habitat: '栎树林下',
      its1: 'GTGCCCTTCGGGATGACCCCAATCGACGTTTCTCGCGCTCGCGAGTCCGCTGTTCACGCGCCGTCTCGTTCAACCGCGTATCGGTCCGTAGCGACAAGCAGATCCAGCATGGTTTGCAAACCGCGCTGGTGCATTTGCAGACGCAGCCCGTCCGAGCGAGGGCGCGAGGCCCGTGGTGGCCGCAAAGCGCCCGGTTACGGTCGGAGCG',
      its2: 'CTGATGAAGAACGCAGCGAAATGCGATAAGTAATGTGAATTGCAGAATTCAGTGAATCATCGAATCTTTGAACGCACATTGCGCCCTTTGGTATTCCAAAGGCATGCCTGTTTGAGTGTCATAAATTCTCGAGCGATACAAGCGCTGTAGATTGTGCGTCCCGACCCCGAGTAGGGGGCGAGAGTCAGCGCCTTTTGGGGTCGTCTGTGCCGGAGGTCC',
      itsFull: 'GTGCCCTTCGGGATGACCCCAATCGACGTTTCTCGCGCTCGCGAGTCCGCTGTTCACGCGCCGTCTCGTTCAACCGCGTATCGGTCCGTAGCGACAAGCAGATCCAGCATGGTTTGCAAACCGCGCTGGTGCATTTGCAGACGCAGCCCGTCCGAGCGAGGGCGCGAGGCCCGTGGTGGCCGCAAAGCGCCCGGTTACGGTCGGAGCGCTGATGAAGAACGCAGCGAAATGCGATAAGTAATGTGAATTGCAGAATTCAGTGAATCATCGAATCTTTGAACGCACATTGCGCCCTTTGGTATTCCAAAGGCATGCCTGTTTGAGTGTCATAAATTCTCGAGCGATACAAGCGCTGTAGATTGTGCGTCCCGACCCCGAGTAGGGGGCGAGAGTCAGCGCCTTTTGGGGTCGTCTGTGCCGGAGGTCC',
      status: 'pending',
      uploadedImage: '',
      specimenImages: []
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
.entry-detail-page {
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
  &.mono { font-family: 'Courier New', monospace; font-size: 12px; word-break: break-all; color: #4b5563; text-align: left; }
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
