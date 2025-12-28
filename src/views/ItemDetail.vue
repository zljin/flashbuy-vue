<template>
  <div class="item-detail-container">
    <el-container>
      <el-header class="header">
        <div class="header-content">
          <el-button @click="goBack">返回</el-button>
          <h2>商品详情</h2>
          <div></div>
        </div>
      </el-header>
      
      <el-main v-loading="loading">
        <el-card v-if="itemDetail" class="detail-card">
          <div class="detail-content">
            <div class="detail-left">
              <el-image 
                :src="itemDetail.imgUrl" 
                fit="contain"
                style="width: 400px; height: auto;"
              />
            </div>
            
            <div class="detail-right">
              <h2>{{ itemDetail.title }}</h2>
              
              <div class="description">
                <h4>商品描述</h4>
                <p>{{ itemDetail.description }}</p>
              </div>
              
              <div v-if="itemDetail.promo && itemDetail.promo.status === 1" class="promo-info">
                <el-alert 
                  :title="promoStatusText" 
                  type="info"
                  :closable="false"
                />
              </div>
              
              <div v-if="itemDetail.promo && itemDetail.promo.status === 2" class="promo-active">
                <el-alert 
                  title="秒杀正在进行中" 
                  type="success"
                  :closable="false"
                />
              </div>
              
              <div class="price-section">
                <div v-if="itemDetail.promo && itemDetail.promo.status === 2" class="promo-price">
                  <span class="original-price">¥{{ itemDetail.price }}</span>
                  <span class="current-price">¥{{ itemDetail.promo.promoItemPrice }}</span>
                  <el-tag type="danger">秒杀价</el-tag>
                </div>
                <div v-else class="normal-price">
                  <span class="current-price">¥{{ itemDetail.price }}</span>
                </div>
              </div>
              
              <div class="info-row">
                <span>库存：{{ itemDetail.stock }}</span>
                <span>销量：{{ itemDetail.sales }}</span>
              </div>
              
              <div class="action-section">
                <el-button 
                  type="primary" 
                  size="large"
                  @click="handleCreateOrder"
                  :disabled="!canOrder"
                  :loading="orderLoading"
                >
                  下单
                </el-button>
              </div>
            </div>
          </div>
        </el-card>
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { itemApi } from '@/api/item'
import { orderApi } from '@/api/order'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const itemDetail = ref(null)
const loading = ref(false)
const orderLoading = ref(false)
let refreshTimer = null

const promoStatusText = computed(() => {
  if (!itemDetail.value?.promo) return ''
  
  const promo = itemDetail.value.promo
  if (promo.status === 1) {
    const startTime = new Date(promo.startDate.replace(/-/g, '/')).getTime()
    const nowTime = Date.now()
    const delta = Math.floor((startTime - nowTime) / 1000)
    
    if (delta <= 0) {
      promo.status = 2
      return '秒杀正在进行中'
    }
    
    return `秒杀活动: ${promo.promoName} 将于 ${promo.startDate} 开始售卖 倒计时: ${delta} 秒`
  }
  return ''
})

const canOrder = computed(() => {
  return itemDetail.value?.promo?.status === 2 || itemDetail.value?.promo?.status === 3 || !itemDetail.value?.promo
})

onMounted(() => {
  loadItemDetail()
  // 每秒刷新一次，用于更新倒计时
  refreshTimer = setInterval(() => {
    if (itemDetail.value?.promo?.status === 1) {
      loadItemDetail()
    }
  }, 1000)
})

onUnmounted(() => {
  if (refreshTimer) {
    clearInterval(refreshTimer)
  }
})

const loadItemDetail = async () => {
  const id = route.params.id
  if (!id) return
  
  loading.value = true
  try {
    const response = await itemApi.getItemById(id)
    if (response.data.code === 200) {
      itemDetail.value = response.data.data
    } else {
      ElMessage.error(response.data.message || '获取商品详情失败')
    }
  } catch (error) {
    ElMessage.error('获取商品详情失败')
    console.error(error)
  } finally {
    loading.value = false
  }
}

const handleCreateOrder = async () => {
  if (!itemDetail.value) return
  
  orderLoading.value = true
  try {
    const orderData = {
      itemId: itemDetail.value.id,
      amount: 1,
      promoId: itemDetail.value.promo?.id || null
    }
    
    const response = await orderApi.createOrder(orderData)
    if (response.data.code === 200) {
      ElMessage.success('下单成功')
      loadItemDetail() // 刷新商品信息
    } else {
      ElMessage.error(response.data.message || '下单失败')
      if (response.data.code === 20003) {
        router.push('/login')
      }
    }
  } catch (error) {
    ElMessage.error(error.response?.data?.message || '下单失败')
    console.error(error)
  } finally {
    orderLoading.value = false
  }
}

const goBack = () => {
  router.push('/items')
}
</script>

<style scoped>
.item-detail-container {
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

.detail-card {
  max-width: 1200px;
  margin: 0 auto;
}

.detail-content {
  display: flex;
  gap: 40px;
}

.detail-left {
  flex-shrink: 0;
}

.detail-right {
  flex: 1;
}

.detail-right h2 {
  margin-top: 0;
  color: #333;
}

.description {
  margin: 20px 0;
}

.description h4 {
  margin-bottom: 10px;
  color: #666;
}

.description p {
  color: #999;
  line-height: 1.6;
}

.promo-info,
.promo-active {
  margin: 20px 0;
}

.price-section {
  margin: 30px 0;
}

.promo-price {
  display: flex;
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
  font-size: 32px;
  font-weight: bold;
}

.normal-price .current-price {
  color: #333;
}

.info-row {
  display: flex;
  gap: 30px;
  margin: 20px 0;
  color: #666;
}

.action-section {
  margin-top: 30px;
}

.action-section .el-button {
  width: 200px;
}

@media (max-width: 768px) {
  .detail-content {
    flex-direction: column;
  }
  
  .detail-left {
    text-align: center;
  }
}
</style>

