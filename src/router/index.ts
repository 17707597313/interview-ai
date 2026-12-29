import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'
import { getStorageToken } from '@/utils/storage'

// 路由 meta 类型增强
declare module 'vue-router' {
  interface RouteMeta {
    title?: string
  }
}

// 路由表：所有页面组件均使用路由懒加载
const routes: RouteRecordRaw[] = [
  {
    path: '/article/:id',
    name: 'Article',
    component: () => import('@/views/ArticleView.vue'), // 文章详情页
    meta: {
      title: '文章详情',
    },
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'), // 登录页
    meta: {
      title: '登录',
    },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/RegisterView.vue'), // 注册页
    meta: {
      title: '注册',
    },
  },
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/views/LayoutView.vue'), // 首页布局容器
    redirect: '/home', // 重定向到首页
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/tabbar/HomeView.vue'), // 首页
        meta: {
          title: '首页',
        },
      },
      {
        path: 'collect',
        name: 'Collect',
        component: () => import('@/views/tabbar/CollectView.vue'), // 收藏
        meta: {
          title: '收藏',
        },
      },
      {
        path: 'like',
        name: 'Like',
        component: () => import('@/views/tabbar/LikeView.vue'), // 喜欢
        meta: {
          title: '喜欢',
        },
      },
      {
        path: 'user',
        name: 'User',
        component: () => import('@/views/tabbar/UserView.vue'), // 我的
        meta: {
          title: '我的',
        },
      },
    ],
  },
]

const router = createRouter({
  // 静态托管只能使用 hash 路由模式
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

// 路由白名单：游客可以随意访问
const whiteList = ['/login', '/register']

// 路由守卫 - beforeEach 全局前置守卫
router.beforeEach((to) => {
  // 如有路由中有标题信息，设置页面标题为：标题名称 | 面经
  if (to.meta.title) {
    document.title = to.meta.title + ' | 面经'
  }
  // 路由鉴权
  const token = getStorageToken()
  if (token) {
    return true // 有 token 放行
  }
  // 白名单页面放行
  if (whiteList.includes(to.path)) {
    return true
  }
  // 未登录拦截到登录页
  return '/login'
})

export default router