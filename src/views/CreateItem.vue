<template>
  <div class="create-item-container">
    <el-container>
      <el-header class="header">
        <div class="header-content">
          <el-button @click="goBack">返回</el-button>
          <h2>创建商品</h2>
          <div></div>
        </div>
      </el-header>
      
      <el-main>
        <el-card class="form-card">
          <el-form 
            :model="form" 
            :rules="rules" 
            ref="formRef" 
            label-width="120px"
          >
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="商品名" prop="title">
                  <el-input v-model="form.title" placeholder="请输入商品名称" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="价格" prop="price">
                  <el-input-number 
                    v-model="form.price" 
                    :precision="2"
                    :min="0"
                    placeholder="0.00"
                    style="width: 100%"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-form-item label="商品描述" prop="description">
              <el-input 
                v-model="form.description" 
                type="textarea" 
                :rows="3"
                placeholder="请输入商品描述"
              />
            </el-form-item>
            
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="图片URL" prop="imgUrl">
                  <el-input v-model="form.imgUrl" placeholder="https://example.com/image.jpg" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="库存" prop="stock">
                  <el-input-number 
                    v-model="form.stock" 
                    :min="0"
                    placeholder="0"
                    style="width: 100%"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-divider>促销信息</el-divider>
            
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="促销活动名称">
                  <el-input v-model="form.promo.promoName" placeholder="例如：双十一大促" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="促销价格">
                  <el-input-number 
                    v-model="form.promo.promoItemPrice" 
                    :precision="2"
                    :min="0"
                    placeholder="0.00"
                    style="width: 100%"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="开始时间">
                  <el-date-picker
                    v-model="form.promo.startDate"
                    type="datetime"
                    placeholder="选择开始时间"
                    style="width: 100%"
                    format="YYYY-MM-DD HH:mm:ss"
                    value-format="YYYY-MM-DD HH:mm:ss"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="结束时间">
                  <el-date-picker
                    v-model="form.promo.endDate"
                    type="datetime"
                    placeholder="选择结束时间"
                    style="width: 100%"
                    format="YYYY-MM-DD HH:mm:ss"
                    value-format="YYYY-MM-DD HH:mm:ss"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            
            <el-form-item label="促销状态">
              <el-select v-model="form.promo.status" placeholder="请选择">
                <el-option label="启用" :value="1" />
                <el-option label="禁用" :value="0" />
              </el-select>
            </el-form-item>
            
            <el-card class="preview-card" v-if="showPreview">
              <template #header>
                <span>商品预览</span>
              </template>
              <div class="preview-content">
                <el-image 
                  v-if="form.imgUrl" 
                  :src="form.imgUrl" 
                  style="width: 200px; height: auto; margin-bottom: 20px;"
                  fit="contain"
                />
                <h4>{{ form.title || '商品名称' }}</h4>
                <p>{{ form.description || '商品描述' }}</p>
                <div class="preview-price">
                  <span v-if="form.promo.promoName && form.promo.promoItemPrice" class="original-price">
                    ¥{{ form.price || 0 }}
                  </span>
                  <span class="current-price">
                    ¥{{ (form.promo.promoItemPrice || form.price || 0).toFixed(2) }}
                  </span>
                  <el-tag v-if="form.promo.promoName" type="danger">
                    {{ form.promo.promoName }}
                  </el-tag>
                </div>
              </div>
            </el-card>
            
            <el-form-item>
              <el-button 
                type="primary" 
                @click="handleCreate"
                :loading="loading"
                size="large"
              >
                提交创建
              </el-button>
              <el-button @click="togglePreview">
                {{ showPreview ? '隐藏预览' : '显示预览' }}
              </el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { itemApi } from '@/api/item'
import { ElMessage } from 'element-plus'

const router = useRouter()
const formRef = ref(null)
const loading = ref(false)
const showPreview = ref(false)

const form = reactive({
  title: '',
  description: '',
  price: null,
  stock: null,
  imgUrl: '',
  promo: {
    promoName: '',
    promoItemPrice: null,
    startDate: '',
    endDate: '',
    status: 0
  }
})

const rules = {
  title: [
    { required: true, message: '商品名不能为空', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '商品介绍不能为空', trigger: 'blur' }
  ],
  price: [
    { required: true, message: '价格不能为空', trigger: 'blur' }
  ],
  stock: [
    { required: true, message: '库存不能为空', trigger: 'blur' }
  ]
}

const togglePreview = () => {
  showPreview.value = !showPreview.value
}

const handleCreate = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      
      try {
        const itemData = {
          title: form.title,
          description: form.description,
          price: form.price,
          stock: form.stock,
          imgUrl: form.imgUrl
        }
        
        // 如果有促销信息，添加到商品数据中
        if (form.promo.promoName && 
            form.promo.promoItemPrice && 
            form.promo.startDate && 
            form.promo.endDate &&
            form.promo.status === 1) {
          itemData.promo = {
            promoName: form.promo.promoName,
            promoItemPrice: form.promo.promoItemPrice,
            startDate: form.promo.startDate,
            endDate: form.promo.endDate,
            status: form.promo.status
          }
        }
        
        const response = await itemApi.createItem(itemData)
        if (response.data.code === 200) {
          ElMessage.success('创建成功')
          // 根据后端返回结构，可能是 response.data.id 或 response.data.data.id
          const itemId = response.data.id || response.data.data?.id
          if (itemId) {
            router.push(`/items/${itemId}`)
          } else {
            router.push('/items')
          }
        } else {
          ElMessage.error(response.data.message || '创建失败')
        }
      } catch (error) {
        ElMessage.error(error.response?.data?.message || '创建失败')
        console.error(error)
      } finally {
        loading.value = false
      }
    }
  })
}

const goBack = () => {
  router.push('/items')
}
</script>

<style scoped>
.create-item-container {
  min-height: 100vh;
  background: #f5f5f5;
}

.header {
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  padding: 0 20px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
}

.form-card {
  max-width: 1000px;
  margin: 0 auto;
}

.preview-card {
  margin-top: 20px;
  background: #fafafa;
}

.preview-content {
  text-align: center;
}

.preview-content h4 {
  margin: 10px 0;
  color: #333;
}

.preview-content p {
  color: #666;
  margin-bottom: 20px;
}

.preview-price {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
}

.original-price {
  text-decoration: line-through;
  color: #999;
  font-size: 18px;
}

.current-price {
  color: #f56c6c;
  font-size: 24px;
  font-weight: bold;
}
</style>

