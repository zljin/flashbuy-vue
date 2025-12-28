import api from './index'

export const itemApi = {
  // 获取商品列表
  getItemList(params = {}) {
    return api.get('/item/getPage', { params })
  },

  // 获取商品详情
  getItemById(id) {
    return api.get(`/item/get/${id}`)
  },

  // 创建商品
  createItem(itemData) {
    return api.post('/item/create', itemData)
  }
}

