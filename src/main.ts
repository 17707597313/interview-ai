import { createApp } from 'vue'

// 函数式组件（Toast / Dialog）需要手动引入对应样式，模板组件由 unplugin-vue-components 自动按需导入
import 'vant/es/toast/style'
import 'vant/es/dialog/style'

import App from './App.vue'
import router from './router'
import pinia from './stores'
import './assets/main.css'
// 桌面浏览器宽屏预览适配（≥500px 时居中显示为 375px 手机画布）
import './assets/desktop.css'

const app = createApp(App)

app.use(pinia)
app.use(router)

app.mount('#app')