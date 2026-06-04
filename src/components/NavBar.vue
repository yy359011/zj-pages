<template>
  <nav class="navbar glass-effect soft-shadow">
    <div class="navbar-bg"></div>
    <div class="navbar-container">
      <div class="navbar-logo">
        <router-link to="/">
          <span class="logo-text">真菌和地衣标本管理数据库</span>
        </router-link>
      </div>

      <div class="navbar-right">
        <div class="navbar-menu" :class="{ 'mobile-show': isMobileMenuOpen }">
          <div class="desktop-menu">
            <router-link to="/" class="nav-link">{{ t('nav.home') }}</router-link>
            <router-link to="/entry" class="nav-link">标本信息录入</router-link>
            <el-dropdown trigger="hover" class="nav-dropdown">
              <span class="nav-link nav-dropdown-link">{{ t('nav.personal') }}</span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="navigateToPersonal('list')">数据列表</el-dropdown-item>
                  <el-dropdown-item @click="navigateToPersonal('statistics')">数据统计</el-dropdown-item>
                  <el-dropdown-item @click="navigateToPersonal('blast')">序列比对</el-dropdown-item>
                  <el-dropdown-item @click="navigateToPersonal('phylogenetic')">系统发育树</el-dropdown-item>
                  <el-dropdown-item @click="navigateToPersonal('surveyRoute')">调查路线</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
            <el-dropdown trigger="hover" class="nav-dropdown">
              <span class="nav-link nav-dropdown-link">{{ t('nav.shared') }}</span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="navigateToShared('list')">数据列表</el-dropdown-item>
                  <el-dropdown-item @click="navigateToShared('statistics')">数据统计</el-dropdown-item>
                  <el-dropdown-item @click="navigateToShared('blast')">序列比对</el-dropdown-item>
                  <el-dropdown-item @click="navigateToShared('phylogenetic')">系统发育树</el-dropdown-item>
                  <el-dropdown-item @click="navigateToShared('surveyRoute')">调查路线</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
            <el-dropdown trigger="hover" class="nav-dropdown">
              <span class="nav-link nav-dropdown-link">{{ t('nav.public') }}</span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item @click="navigateToPublic('list')">数据列表</el-dropdown-item>
                  <el-dropdown-item @click="navigateToPublic('statistics')">数据统计</el-dropdown-item>
                  <el-dropdown-item @click="navigateToPublic('blast')">序列比对</el-dropdown-item>
                  <el-dropdown-item @click="navigateToPublic('phylogenetic')">系统发育树</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
          <div class="mobile-menu">
            <router-link to="/" class="nav-link" @click="toggleMobileMenu()">{{ t('nav.home') }}</router-link>
            <router-link to="/entry" class="nav-link" @click="toggleMobileMenu()">标本信息录入</router-link>
            <div class="mobile-nav-item">
              <div class="nav-link">个人数据</div>
              <div class="mobile-submenu">
                <div class="mobile-submenu-item" @click="navigateToPersonal('list'); toggleMobileMenu()">数据列表</div>
                <div class="mobile-submenu-item" @click="navigateToPersonal('statistics'); toggleMobileMenu()">数据统计</div>
                <div class="mobile-submenu-item" @click="navigateToPersonal('blast'); toggleMobileMenu()">序列比对</div>
                <div class="mobile-submenu-item" @click="navigateToPersonal('phylogenetic'); toggleMobileMenu()">系统发育树</div>
                <div class="mobile-submenu-item" @click="navigateToPersonal('surveyRoute'); toggleMobileMenu()">调查路线</div>
              </div>
            </div>
            <div class="mobile-nav-item">
              <div class="nav-link">{{ t('nav.shared') }}</div>
              <div class="mobile-submenu">
                <div class="mobile-submenu-item" @click="navigateToShared('list'); toggleMobileMenu()">数据列表</div>
                <div class="mobile-submenu-item" @click="navigateToShared('statistics'); toggleMobileMenu()">数据统计</div>
                <div class="mobile-submenu-item" @click="navigateToShared('blast'); toggleMobileMenu()">序列比对</div>
                <div class="mobile-submenu-item" @click="navigateToShared('phylogenetic'); toggleMobileMenu()">系统发育树</div>
                <div class="mobile-submenu-item" @click="navigateToShared('surveyRoute'); toggleMobileMenu()">调查路线</div>
              </div>
            </div>
            <div class="mobile-nav-item">
              <div class="nav-link">{{ t('nav.public') }}</div>
              <div class="mobile-submenu">
                <div class="mobile-submenu-item" @click="navigateToPublic('list'); toggleMobileMenu()">数据列表</div>
                <div class="mobile-submenu-item" @click="navigateToPublic('statistics'); toggleMobileMenu()">数据统计</div>
                <div class="mobile-submenu-item" @click="navigateToPublic('blast'); toggleMobileMenu()">序列比对</div>
                <div class="mobile-submenu-item" @click="navigateToPublic('phylogenetic'); toggleMobileMenu()">系统发育树</div>
              </div>
            </div>
          </div>
        </div>

        <div class="navbar-controls">
          <el-dropdown @command="handleLocaleChange">
            <span class="locale-switcher">
              <el-icon><Location /></el-icon>
              {{ locale === 'zh-CN' ? '中文' : 'English' }}
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="zh-CN">中文</el-dropdown-item>
                <el-dropdown-item command="en-US">English</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>

          <template v-if="isLoggedIn">
            <el-dropdown @command="handleUserCommand">
              <span class="user-info">
                <el-avatar :size="32" :src="userInfo?.avatar || ''">{{ userInfo?.name?.charAt(0) }}</el-avatar>
              </span>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                  <el-dropdown-item command="logout">{{ t('nav.logout') }}</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
          <template v-else>
            <router-link to="/login">
              <el-button type="primary">{{ t('nav.login') }}</el-button>
            </router-link>
            <router-link to="/register">
              <el-button>{{ t('nav.register') }}</el-button>
            </router-link>
          </template>

          <button class="hamburger" @click="toggleMobileMenu">
            <el-icon v-if="!isMobileMenuOpen"><Menu /></el-icon>
            <el-icon v-else><Close /></el-icon>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useLocaleStore } from '@/stores/locale'
import { useUserStore } from '@/stores/user'
import { Location, Menu, Close } from '@element-plus/icons-vue'
import { ElMessageBox } from 'element-plus'

const router = useRouter()
const localeStore = useLocaleStore()
const userStore = useUserStore()

const isMobileMenuOpen = ref(false)
const isLoggedIn = ref(false)

const locale = computed(() => localeStore.locale)
const t = (key) => localeStore.t(key)
const userInfo = computed(() => userStore.userInfo)

const checkLoginStatus = () => {
  isLoggedIn.value = localStorage.getItem('user') !== null || userStore.isLoggedIn
}

onMounted(() => {
  checkLoginStatus()
})

watch(() => userStore.isLoggedIn, () => {
  checkLoginStatus()
})

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const handleLocaleChange = (lang) => {
  localeStore.changeLocale(lang)
}

const navigateToPersonal = (tab) => {
  router.push({
    path: '/personal',
    query: { tab }
  })
}

const navigateToShared = (tab) => {
  router.push({
    path: '/shared',
    query: { tab }
  })
}

const navigateToPublic = (tab) => {
  router.push({
    path: '/public',
    query: { tab }
  })
}

const handleUserCommand = (command) => {
  if (command === 'logout') {
    ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      userStore.logout()
      localStorage.removeItem('user')
      isLoggedIn.value = false
      router.push('/')
    }).catch(() => {})
  } else if (command === 'profile') {
    router.push('/profile')
  }
}
</script>

<style scoped lang="scss">
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.navbar-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url('https://images.unsplash.com/photo-1546436020-747c3742e573?w=1920&q=80');
  background-size: cover;
  background-position: center;
  opacity: 0.08;
  z-index: 0;
}

.navbar-container {
  position: relative;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 20px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 1;
}

.navbar-logo {
  :deep(a) {
    text-decoration: none;
  }
  
  .logo-text {
    font-size: 20px;
    font-weight: 600;
    color: #009B63;
    text-decoration: none;
  }
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.navbar-menu {
  display: flex;
  gap: 32px;
  align-items: center;

  .desktop-menu {
    display: flex;
    gap: 32px;
    align-items: center;
  }

  .mobile-menu {
    display: none;
    flex-direction: column;
    gap: 16px;
  }

  .nav-link {
    color: #333;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s;
    display: inline-block;

    &:hover, &.router-link-active {
      color: #009B63;
    }
  }

  .nav-dropdown {
    .nav-dropdown-link {
      cursor: pointer;
      display: flex;
      align-items: center;
    }
  }

  .mobile-nav-item {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .mobile-submenu {
    display: flex;
    flex-direction: column;
    padding-left: 20px;
    gap: 12px;
  }

  .mobile-submenu-item {
    color: #666;
    cursor: pointer;
    transition: color 0.3s;

    &:hover {
      color: #009B63;
    }
  }
}

.navbar-controls {
  display: flex;
  align-items: center;
  gap: 16px;

  .locale-switcher {
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    color: #666;
    transition: color 0.3s;

    &:hover {
      color: #009B63;
    }
  }

  .user-info {
    cursor: pointer;
  }

  .hamburger {
    display: none;
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #333;
  }
}

@media (max-width: 768px) {
  .navbar-right {
    flex-direction: row-reverse;
  }

  .navbar-menu {
    position: absolute;
    top: 70px;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: saturate(180%) blur(20px);
    padding: 20px;
    gap: 16px;
    display: none;

    &.mobile-show {
      display: flex;
    }

    .desktop-menu {
      display: none;
    }

    .mobile-menu {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
  }

  .navbar-controls {
    .hamburger {
      display: block;
    }

    .el-button {
      display: none;
    }
  }
}
</style>
