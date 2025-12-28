<template>
  <div class="item-list-container">
    <el-container>
      <el-header class="header">
        <div class="header-content">
          <h2>商品列表</h2>
          <div class="header-actions">
            <el-button type="primary" @click="goToCreateItem">
              <el-icon><Plus /></el-icon>
              创建商品
            </el-button>
            <el-button @click="handleLogout">退出登录</el-button>
          </div>
        </div>
      </el-header>
      
      <el-main>
        <div class="search-bar">
          <el-input
            v-model="searchTitle"
            placeholder="请输入商品名称搜索"
            clearable
            style="width: 300px; margin-right: 10px;"
            @keyup.enter="handleSearch"
            @clear="handleSearch"
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
        </div>
        
        <el-table 
          :data="itemList" 
          style="width: 100%"
          v-loading="loading"
          @row-click="handleRowClick"
          empty-text="暂无数据"
        >
          <el-table-column prop="title" label="商品名" width="200" />
          <el-table-column label="商品图片" width="150">
            <template #default="{ row }">
              <el-image 
                :src="row.imgUrl" 
                style="width: 120px; height: auto;"
                fit="contain"
              />
            </template>
          </el-table-column>
          <el-table-column prop="description" label="商品描述" show-overflow-tooltip />
          <el-table-column prop="price" label="商品价格" width="120">
            <template #default="{ row }">
              ¥{{ row.price }}
            </template>
          </el-table-column>
          <el-table-column prop="stock" label="商品库存" width="120" />
          <el-table-column prop="sales" label="商品销量" width="120" />
        </el-table>
        
        <div class="pagination-container" v-if="pagination.total > 0">
          <el-pagination
            v-model:current-page="pagination.pageCurrent"
            v-model:page-size="pagination.pageSize"
            :page-sizes="[10, 20, 50, 100]"
            :total="pagination.total"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { itemApi } from '@/api/item'
import { ElMessage } from 'element-plus'
import { Plus, Search } from '@element-plus/icons-vue'

const router = useRouter()
const authStore = useAuthStore()
const itemList = ref([])
const loading = ref(false)
const searchTitle = ref('')

const pagination = reactive({
  pageCurrent: 1,
  pageSize: 10,
  total: 0
})

onMounted(() => {
  loadItemList()
})

const loadItemList = async () => {
  loading.value = true
  try {
    const params = {
      pageCurrent: pagination.pageCurrent,
      pageSize: pagination.pageSize
    }
    
    // 只有当搜索关键词不为空时才添加title参数
    if (searchTitle.value && searchTitle.value.trim()) {
      params.title = searchTitle.value.trim()
    }
    
    const response = await itemApi.getItemList(params)
    console.log('API Response:', response.data)
    
    // 后端直接返回 PageResult，不是包装在 R 中
    // PageResult 结构: { code, message, pageCurrent, pages, total, data }
    if (response.data.code === 200) {
      const pageResult = response.data
      itemList.value = pageResult.data || []
      pagination.total = pageResult.total || 0
      pagination.pageCurrent = pageResult.pageCurrent || 1
      
      console.log('分页信息:', {
        total: pagination.total,
        pageCurrent: pagination.pageCurrent,
        pageSize: pagination.pageSize,
        itemCount: itemList.value.length
      })
    } else {
      ElMessage.error(response.data.message || '获取商品列表失败')
      itemList.value = []
      pagination.total = 0
    }
  } catch (error) {
    ElMessage.error('获取商品列表失败')
    console.error('Error loading items:', error)
    console.error('Error response:', error.response?.data)
    itemList.value = []
    pagination.total = 0
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.pageCurrent = 1
  loadItemList()
}

const handleSizeChange = (val) => {
  pagination.pageSize = val
  pagination.pageCurrent = 1
  loadItemList()
}

const handleCurrentChange = (val) => {
  pagination.pageCurrent = val
  loadItemList()
}

const handleRowClick = (row) => {
  router.push(`/items/${row.id}`)
}

const goToCreateItem = () => {
  router.push('/items/create')
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.item-list-container {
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

.header-actions {
  display: flex;
  gap: 10px;
}

.el-main {
  padding: 20px;
}

.search-bar {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>

