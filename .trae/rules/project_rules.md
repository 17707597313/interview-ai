# 项目规则文档

## 1. 项目目录结构

本项目采用标准的 Vue 3 项目结构，主要源代码位于 `src/` 目录下，遵循组件化、模块化的设计原则。

```
interview-ai/
├── src/
│   ├── apis/                 # API 接口封装目录
│   │   ├── common.ts         # 通用响应类型 ServiceResponse<T>
│   │   ├── user.ts           # 用户相关接口（注册/登录/用户信息/退出）
│   │   └── article.ts        # 面经相关接口（列表/详情/点赞收藏/收藏喜欢列表）
│   ├── assets/               # 全局静态资源与样式
│   ├── components/           # 可复用组件目录
│   │   └── ArticleItem.vue   # 面经列表项组件
│   ├── router/               # 路由配置目录
│   │   └── index.ts          # 路由表、路由懒加载、全局前置守卫
│   ├── stores/               # Pinia 状态管理目录
│   │   ├── index.ts          # Pinia 实例
│   │   └── user.ts           # 用户信息 store
│   ├── utils/                # 工具函数目录
│   │   ├── request.ts        # axios 请求工具封装
│   │   └── storage.ts        # token 本地持久化工具
│   ├── views/                # 页面视图目录
│   │   ├── tabbar/           # 底部导航相关页面
│   │   │   ├── HomeView.vue      # 首页（推荐/最新、分页列表）
│   │   │   ├── CollectView.vue   # 我的收藏
│   │   │   ├── LikeView.vue      # 我的喜欢
│   │   │   └── UserView.vue      # 个人中心
│   │   ├── ArticleView.vue   # 文章详情页
│   │   ├── LayoutView.vue    # 首页布局（二级路由出口 + tabbar）
│   │   ├── LoginView.vue     # 登录页
│   │   └── RegisterView.vue  # 注册页
│   ├── App.vue               # 应用入口组件
│   └── main.ts               # 应用入口文件
├── public/                   # 静态资源目录
├── index.html                # HTML 模板（SEO 信息）
├── postcss.config.js         # postcss-px-to-viewport 适配配置
├── package.json              # 项目依赖配置
└── vite.config.ts            # Vite 构建配置
```

### 主要目录说明

- **src/apis/**: 统一管理所有 API 接口，按功能模块划分文件
- **src/components/**: 存放公共可复用组件
- **src/views/**: 存放页面级组件，包括主页面和功能页面
- **src/router/**: 包含路由配置和路由守卫
- **src/utils/**: 存放工具函数，如网络请求、本地存储等
- **src/stores/**: Pinia 状态管理

## 2. 项目技术栈

| 技术/框架  | 版本      | 用途             |
| ---------- | --------- | ---------------- |
| Vue        | ^3.5.x    | 前端框架         |
| TypeScript | ~5.8.x    | 类型系统         |
| Vite       | ^7.x      | 构建工具         |
| Vue Router | ^4.5.x    | 路由管理         |
| Pinia      | ^3.x      | 状态管理         |
| Vant       | ^4.9.x    | UI 组件库        |
| Axios      | ^1.12.x   | HTTP 请求库      |
| SCSS       | sass-embedded | CSS 预处理器 |

## 3. 代码书写规范

### 3.1 组件开发规范

- **Vue 3 Composition API**：统一使用 Composition API 和 `<script setup lang="ts">` 语法

  ```typescript
  <script setup lang="ts">
  import { ref, onMounted } from 'vue'
  // 组件逻辑
  </script>
  ```

- **类型定义**：严格使用 TypeScript 进行类型定义，接口类型统一放在 `src/apis/` 中导出

  ```typescript
  export interface ArticleRowItem {
    id: string
    avatar: string
    collectFlag: number
    // 其他字段...
  }
  ```

- **样式处理**：使用 SCSS 预处理器，组件样式添加 scoped 属性

  ```scss
  <style lang="scss" scoped>
  .detail-page {
    // 组件样式
  }
  </style>
  ```

- **Vant 组件**：模板中的 Vant 组件由 `unplugin-vue-components` + `@vant/auto-import-resolver` 自动按需导入，禁止在 `main.ts` 中全量注册；`showToast` 等函数式 API 从 `vant` 手动导入，并在 `main.ts` 中引入对应样式（`vant/es/toast/style`、`vant/es/dialog/style`）。

### 3.2 API 接口规范

- **统一封装**：所有 API 接口统一封装在 `src/apis/` 目录下，页面中不直接调用 axios
- **类型定义**：为请求参数和返回数据创建 TypeScript 接口，返回值统一使用 `Promise<ServiceResponse<T>>`
- **Promise 处理**：使用 async/await 处理异步请求，错误提示统一在响应拦截器中处理

```typescript
export const getArticleDetailAPI = (id: string): Promise<ServiceResponse<ArticleRowItem>> => {
  return request.get<never, ServiceResponse<ArticleRowItem>>('/h5/interview/show', {
    params: { id },
  })
}
```

### 3.3 工具函数规范

- **模块化**：工具函数按功能模块化，如存储（storage.ts）、网络请求（request.ts）等
- **类型安全**：为工具函数添加类型定义
- **单一职责**：每个工具函数职责单一，易于维护

```typescript
export const setStorageToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token)
}
```

### 3.4 命名规范

- **变量/函数**：使用小驼峰命名法 `camelCase`
- **常量**：使用全大写加下划线 `CONSTANT_CASE`
- **接口/类型**：使用大驼峰命名法 `PascalCase`
- **文件名**：页面组件使用大驼峰 `XxxView.vue`，工具与接口文件使用小驼峰 `request.ts`

```typescript
// 常量定义示例
const OPT_TYPE = {
  LIKE: 1, // 点赞
  COLLECT: 2, // 收藏
}
```

### 3.5 注释规范

- **函数注释**：关键函数添加上方注释，说明功能
- **代码注释**：关键逻辑和易错点（如 Bearer 空格、v-html 富文本、likeCount 类型转换）添加注释
- **类型注释**：为复杂类型添加说明

## 4. 项目特有配置

### 4.1 路由配置

- **路由模式**：使用 `createWebHashHistory`（hash 模式），便于静态托管
- **路由懒加载**：所有页面组件使用 `() => import('@/views/xxx.vue')` 动态导入
- **路由守卫**：使用 `beforeEach` 进行路由鉴权和页面标题设置（`标题 | 面经`）
- **动态路由**：文章详情使用动态路由参数 `/article/:id`
- **路由白名单**：`/login`、`/register` 无需登录即可访问

```typescript
router.beforeEach((to) => {
  if (to.meta.title) {
    document.title = to.meta.title + ' | 面经'
  }
  // 路由鉴权逻辑...
})
```

### 4.2 HTTP 请求配置

- **基础地址**：`https://interview-api-t.itheima.net/`，超时时间 20000ms
- **请求拦截器**：统一从本地存储读取 token，并添加请求头 `Authorization: Bearer <token>`（Bearer 后有一个空格）
- **响应拦截器**：成功时直接返回 `response.data`；失败时统一 `showFailToast` 提示后端错误；401 时清除 token 并跳转到 `/login`
- **接口模块**：`user.ts`（注册/登录/当前用户/退出登录）、`article.ts`（列表/详情/点赞收藏/收藏喜欢列表）

### 4.3 UI 组件库配置

- **按需引入**：使用 `unplugin-vue-components` + `@vant/auto-import-resolver`
- **vw 适配**：`postcss-px-to-viewport-8-plugin`，`viewportWidth: 375`
- **主题定制**：在 `App.vue` 中通过 CSS 变量全局覆盖 Vant 主色调

```css
/* 全局覆盖 Vant 主色调 */
:root:root {
  --van-primary-color: #fa6d1d;
}
```

### 4.4 打包发布配置

- `index.html` 配置 SEO 的 title、description、keywords
- `vite.config.ts` 中 `base: './'` 使用相对路径，适配静态托管
- 路由使用 hash 模式，`npm run build` 生成 `dist` 目录

## 5. 项目总结

本项目是一个基于 Vue 3 + TypeScript 的前端项目，使用 Vite 作为构建工具，采用组件化、模块化的开发方式。项目结构清晰，技术选型合理，代码规范统一，实现了登录注册、面经列表（推荐/最新、分页加载）、面经详情（点赞/收藏）、我的收藏、我的喜欢、个人中心（用户信息、退出登录）等完整功能。
