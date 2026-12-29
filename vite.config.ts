import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from '@vant/auto-import-resolver'

// https://vite.dev/config/
export default defineConfig({
  // 静态托管服务器使用相对路径，打包后资源可部署在任意目录
  base: './',
  plugins: [
    vue(),
    // 按需自动导入 Vant 组件及样式
    Components({
      resolvers: [VantResolver()],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    // 旧产物由 scripts/clean-dist.mjs 在打包前处理
    emptyOutDir: false,
  },
  // 独立的依赖预构建缓存目录
  cacheDir: 'node_modules/.vite-dev',
  optimizeDeps: {
    // 显式声明需要预构建的依赖（含路由懒加载页面按需导入的 Vant 组件与样式入口），
    // 让 Vite 启动时一次性完成依赖预构建，避免开发过程中二次优化导致页面重载
    entries: ['index.html', 'src/**/*.vue', 'src/**/*.ts'],
    include: [
      'vue',
      'vue-router',
      'pinia',
      'axios',
      'vant/es',
      'vant/es/toast/style',
      'vant/es/dialog/style',
      'vant/es/button/style/index',
      'vant/es/cell/style/index',
      'vant/es/cell-group/style/index',
      'vant/es/empty/style/index',
      'vant/es/field/style/index',
      'vant/es/form/style/index',
      'vant/es/grid/style/index',
      'vant/es/grid-item/style/index',
      'vant/es/icon/style/index',
      'vant/es/list/style/index',
      'vant/es/nav-bar/style/index',
      'vant/es/tabbar/style/index',
      'vant/es/tabbar-item/style/index',
    ],
  },
  server: {
    host: '127.0.0.1',
    port: 5173,
  },
})
