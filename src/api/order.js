import api from './index'

export const orderApi = {
  // 创建订单
  createOrder(orderData) {
    return api.post('/order/create', orderData)
  }
}

