<template>
  <div class="register-container">
    <el-card class="register-card">
      <template #header>
        <h3 class="form-title">用户注册</h3>
      </template>
      
      <el-form :model="form" :rules="rules" ref="formRef" label-width="100px">
        <el-form-item label="手机号" prop="telephone">
          <el-input 
            v-model="form.telephone" 
            placeholder="请输入手机号"
            clearable
          />
        </el-form-item>
        
        <el-form-item label="邮箱" prop="email">
          <el-input 
            v-model="form.email" 
            placeholder="请输入邮箱"
            clearable
          />
        </el-form-item>
        
        <el-form-item label="验证码" prop="otpCode">
          <el-input 
            v-model="form.otpCode" 
            placeholder="请输入验证码"
            clearable
          />
        </el-form-item>
        
        <el-form-item label="用户昵称" prop="name">
          <el-input 
            v-model="form.name" 
            placeholder="请输入用户昵称"
            clearable
          />
        </el-form-item>
        
        <el-form-item label="性别" prop="gender">
          <el-input 
            v-model="form.gender" 
            placeholder="请输入性别"
            clearable
          />
        </el-form-item>
        
        <el-form-item label="年龄" prop="age">
          <el-input-number 
            v-model="form.age" 
            :min="1"
            :max="150"
            placeholder="请输入年龄"
            style="width: 100%"
          />
        </el-form-item>
        
        <el-form-item label="密码" prop="password">
          <el-input 
            v-model="form.password" 
            type="password" 
            placeholder="请输入密码"
            show-password
          />
        </el-form-item>
        
        <el-form-item>
          <el-button 
            type="primary" 
            @click="handleRegister"
            :loading="loading"
            style="width: 100%"
          >
            提交注册
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  telephone: '',
  email: '',
  otpCode: '',
  name: '',
  gender: '',
  age: null,
  password: ''
})

const rules = {
  telephone: [
    { required: true, message: '手机号不能为空', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '邮箱不能为空', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  otpCode: [
    { required: true, message: '验证码不能为空', trigger: 'blur' }
  ],
  name: [
    { required: true, message: '用户名不能为空', trigger: 'blur' }
  ],
  gender: [
    { required: true, message: '性别不能为空', trigger: 'blur' }
  ],
  age: [
    { required: true, message: '年龄不能为空', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '密码不能为空', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
}

onMounted(() => {
  if (route.query.email) {
    form.email = route.query.email
  }
})

const handleRegister = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      const result = await authStore.register(form)
      loading.value = false
      
      if (result.success) {
        ElMessage.success(result.message || '注册成功')
        router.push('/login')
      } else {
        ElMessage.error(result.message || '注册失败')
      }
    }
  })
}
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.register-card {
  width: 600px;
  max-width: 100%;
}

.form-title {
  text-align: center;
  margin: 0;
  color: #333;
}
</style>

