<template>
  <div class="register-page">
    <div class="register-container glass-effect soft-shadow">
      <h2 class="register-title">用户注册</h2>
      <el-form :model="registerForm" label-width="100px">
        <el-form-item label="姓名">
          <el-input v-model="registerForm.name" placeholder="请输入真实姓名" />
        </el-form-item>
        <el-form-item label="邮箱">
          <el-input v-model="registerForm.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="验证码">
          <div class="code-input">
            <el-input v-model="registerForm.code" placeholder="请输入验证码" />
            <el-button>获取验证码</el-button>
          </div>
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="registerForm.password" type="password" placeholder="请输入密码" show-password />
        </el-form-item>
        <el-form-item label="确认密码">
          <el-input v-model="registerForm.confirmPassword" type="password" placeholder="请再次输入密码" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="large" style="width: 100%" @click="handleRegister">
            注册
          </el-button>
        </el-form-item>
        <el-form-item>
          <div class="register-footer">
            <span>已有账号？</span>
            <router-link to="/login">立即登录</router-link>
          </div>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()

const registerForm = ref({
  name: '',
  email: '',
  code: '',
  password: '',
  confirmPassword: ''
})

const handleRegister = () => {
  if (!registerForm.value.name || !registerForm.value.email || !registerForm.value.password) {
    ElMessage.warning('请填写完整信息')
    return
  }
  if (registerForm.value.password !== registerForm.value.confirmPassword) {
    ElMessage.warning('两次密码输入不一致')
    return
  }
  ElMessage.success('注册成功，请等待管理员审核')
  router.push('/login')
}
</script>

<style scoped lang="scss">
.register-page {
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.register-container {
  width: 100%;
  max-width: 480px;
  padding: 40px;
  border-radius: 12px;
}

.register-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  text-align: center;
  margin-bottom: 32px;
}

.code-input {
  display: flex;
  gap: 12px;

  .el-input {
    flex: 1;
  }
}

.register-footer {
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
