<template>
  <div class="otp-container">
    <el-card class="otp-card">
      <template #header>
        <h3 class="form-title">获取邮箱验证码</h3>
      </template>
      
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="邮箱地址" prop="email">
          <el-input 
            v-model="form.email" 
            placeholder="请输入您的邮箱地址"
            clearable
          />
          <div class="form-tip">验证码将发送到此邮箱</div>
        </el-form-item>
        
        <el-form-item>
          <el-button 
            type="primary" 
            @click="handleGetOtp"
            :loading="loading"
            style="width: 100%"
          >
            获取验证码
          </el-button>
        </el-form-item>
        
        <div class="info-text">
          没有收到验证码？请检查垃圾邮件或稍后重试
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ElMessage } from 'element-plus'

const router = useRouter()
const authStore = useAuthStore()
const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  email: ''
})

const rules = {
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入有效的邮箱地址', trigger: 'blur' }
  ]
}

const handleGetOtp = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      const result = await authStore.getOtp(form.email)
      loading.value = false
      
      if (result.success) {
        ElMessage.success(result.message || '验证码已发送到您的邮箱，请注意查收')
        router.push({ name: 'Register', query: { email: form.email } })
      } else {
        ElMessage.error(result.message || '发送验证码失败')
      }
    }
  })
}
</script>

<style scoped>
.otp-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.otp-card {
  width: 450px;
}

.form-title {
  text-align: center;
  margin: 0;
  color: #333;
}

.form-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
}

.info-text {
  text-align: center;
  color: #909399;
  font-size: 14px;
  margin-top: 20px;
}
</style>

