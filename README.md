# FlashBuy Vue 前端项目

基于 Vue 3 + Vite + Element Plus 的秒杀系统前端项目

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **Vite** - 下一代前端构建工具
- **Vue Router 4** - 官方路由管理器
- **Pinia** - Vue 的状态管理库
- **Axios** - HTTP 客户端
- **Element Plus** - 基于 Vue 3 的组件库

## 功能特性

- ✅ 用户登录/注册
- ✅ 邮箱验证码获取
- ✅ 商品列表浏览
- ✅ 商品详情查看
- ✅ 商品创建
- ✅ 订单创建
- ✅ 秒杀活动倒计时
- ✅ 路由守卫
- ✅ Token 认证

## 项目结构

```
flashbuy-vue/
├── src/
│   ├── api/              # API 接口
│   │   ├── index.js      # Axios 配置
│   │   ├── item.js       # 商品相关 API
│   │   └── order.js      # 订单相关 API
│   ├── router/           # 路由配置
│   │   └── index.js
│   ├── stores/           # Pinia 状态管理
│   │   └── auth.js       # 用户认证状态
│   ├── views/            # 页面组件
│   │   ├── Login.vue     # 登录页
│   │   ├── Register.vue  # 注册页
│   │   ├── GetOtp.vue    # 获取验证码页
│   │   ├── ItemList.vue  # 商品列表页
│   │   ├── ItemDetail.vue # 商品详情页
│   │   └── CreateItem.vue # 创建商品页
│   ├── App.vue           # 根组件
│   └── main.js           # 入口文件
├── vite.config.js        # Vite 配置
└── package.json
```

## 安装依赖

```bash
npm install
```

## 开发

```bash
npm run dev
```

项目将在 `http://localhost:3000` 启动

## 构建

```bash
npm run build
```

## 预览构建结果

```bash
npm run preview
```

## API 配置

项目使用代理配置，API 请求会自动转发到后端服务器 `http://localhost:8090`

如需修改，请编辑 `vite.config.js` 中的 `server.proxy` 配置

## 页面说明

### 登录页 (`/login`)
- 用户邮箱和密码登录
- 登录成功后跳转到商品列表页

### 注册页 (`/register`)
- 用户注册功能
- 需要先获取邮箱验证码

### 获取验证码页 (`/get-otp`)
- 输入邮箱获取验证码
- 验证码发送成功后跳转到注册页

### 商品列表页 (`/items`)
- 显示所有商品列表
- 点击商品行跳转到商品详情
- 可以创建新商品

### 商品详情页 (`/items/:id`)
- 显示商品详细信息
- 支持秒杀活动倒计时
- 可以下单购买

### 创建商品页 (`/items/create`)
- 创建新商品
- 支持设置促销信息
- 实时预览商品效果

## 注意事项

1. 确保后端服务运行在 `http://localhost:8090`
2. 登录后 Token 会保存在 localStorage 中，key 为 `fb-token`
3. 路由守卫会自动检查登录状态，未登录用户会被重定向到登录页
