<template>
  <div class="login-page">
    <div class="login-container glass-effect soft-shadow">
      <h2 class="login-title">用户登录</h2>
      <el-form :model="loginForm" label-width="80px">
        <el-form-item label="邮箱">
          <el-input v-model="loginForm.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="large" style="width: 100%" @click="handleLogin">
            登录
          </el-button>
        </el-form-item>
        <el-form-item>
          <div class="login-footer">
            <span>还没有账号？</span>
            <router-link to="/register">立即注册</router-link>
          </div>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const loginForm = ref({
  email: '',
  password: ''
})

const handleLogin = () => {
  if (!loginForm.value.email || !loginForm.value.password) {
    ElMessage.warning('请填写完整信息')
    return
  }
  userStore.setUser({ name: '用户', email: loginForm.value.email })
  localStorage.setItem('user', JSON.stringify({ name: '用户', email: loginForm.value.email }))
  ElMessage.success('登录成功')
  
  const redirect = route.query.redirect || '/'
  router.push(redirect)
}
</script>

<style scoped lang="scss">
.login-page {
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.login-container {
  width: 100%;
  max-width: 420px;
  padding: 40px;
  border-radius: 12px;
}

.login-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  text-align: center;
  margin-bottom: 32px;
}

.login-footer {
  text-align: center;
  width: 100%;

  span {
    color: #666;
  }

  a {
    color: #009B63;
    text-decoration: none;
  }
}
</style>
