# 面经 H5 移动端项目（interview-ai）

基于 **Vue 3 + TypeScript + Vite 7 + Vant 4** 的移动端面经刷题应用，对应 Web 前端开发第 4 章「Vue3 + TS 前端 AI 面经实战项目」实训周作业。

## 在线预览

- GitHub Pages：https://17707597313.github.io/interview-ai/
- 仓库地址：https://github.com/17707597313/interview-ai
- 测试账号：`qsq25137010230` / `123456`

## 技术栈

- Vue 3.5 + TypeScript 5.8 + Vite 7
- Vant 4.9（`unplugin-vue-components` + `@vant/auto-import-resolver` 按需自动导入）
- Vue Router 4.5（hash 模式、路由懒加载、动态路由、全局前置守卫）
- Pinia 3（用户信息状态管理）
- Axios 1.12（请求/响应拦截器封装）
- Sass（`sass-embedded`）
- `postcss-px-to-viewport-8-plugin`（375 设计稿 vw 适配）

接口基地址：`https://interview-api-t.itheima.net/`

## 功能清单

1. **项目起步**：Vite 创建 Vue3 + TS 项目，配置 `@` 路径别名，划分 `apis / components / router / stores / utils / views` 目录。
2. **Vant 组件库**：按需自动导入组件与样式；`postcss-px-to-viewport-8-plugin` 完成 375 设计稿的 vw 适配；全局主题色 `#fa6d1d`。
3. **页面路由**：登录页、注册页、文章详情页（`/article/:id`）、Layout 首页布局 4 个一级路由；首页 / 收藏 / 喜欢 / 我的 4 个二级路由；底部 tabbar 导航。
4. **请求工具**：封装 axios 实例；请求拦截器统一携带 `Authorization: Bearer token`；响应拦截器直接返回 `response.data` 并统一错误提示，401 清除 token 并跳转登录页；封装 `user / article` 接口模块与 `storage` 持久化工具。
5. **导航守卫**：`router.beforeEach` 设置页面标题（`标题 | 面经`）并完成路由鉴权，白名单 `/login`、`/register`。
6. **项目首页**：封装 `ArticleItem` 文章列表项组件；`van-list` 触底分页加载更多；支持「推荐（`sorter=weight_desc`）/ 最新」切换。
7. **面经详情页**：动态路由传参获取文章 id，`v-html` 渲染富文本；点赞 / 收藏及取消（`optType`：1 点赞、2 收藏）并给出轻提示。
8. **AI 辅助编程**：完成我的收藏、我的喜欢、个人中心（当前用户信息、退出登录）；项目规则文档见 `.trae/rules/project_rules.md`。
9. **打包发布**：`index.html` 增加 SEO 的 title / description / keywords；路由懒加载；Hash 路由模式；`vite.config.ts` 配置 `base: './'`；`npm run build` 生成 `dist`。

## 目录结构

```
interview-ai/
├── .trae/rules/project_rules.md   # AI 项目规则文档
├── index.html                     # SEO 信息
├── postcss.config.js              # vw 适配配置
├── vite.config.ts                 # Vite 配置（别名、Vant 按需导入、base）
├── public/favicon.ico
└── src/
    ├── apis/                      # user.ts / article.ts / common.ts
    ├── assets/main.css
    ├── assets/desktop.css         # 桌面宽屏居中预览适配（≥500px 时按 375px 手机画布显示）
    ├── components/ArticleItem.vue
    ├── router/index.ts            # 路由 + 导航守卫
    ├── stores/                    # Pinia
    ├── utils/                     # request.ts / storage.ts
    ├── views/
    │   ├── tabbar/                # HomeView / CollectView / LikeView / UserView
    │   ├── LayoutView.vue
    │   ├── LoginView.vue
    │   ├── RegisterView.vue
    │   └── ArticleView.vue
    ├── App.vue
    └── main.ts
```

## 启动与打包

> 开发环境：Node.js v26.15.1（≥ 20.19 / 22.12 即可）、npm 11.21.3、Chrome 159、Trae CN 3.4.46。

```bash
# 安装依赖（已配置 npmmirror 国内镜像）
npm install

# 启动开发服务器（默认 http://127.0.0.1:5173/）
npm run dev

# 类型检查并打包，产物输出到 dist/（prebuild 会自动备份旧的 dist）
npm run build

# 本地预览打包产物（默认 http://127.0.0.1:4173/）
npm run preview
```

- 说明：`vite.config.ts` 中配置了 `base: './'`、hash 路由、路由懒加载与 `optimizeDeps` 预构建，构建产物 `dist/` 可直接部署到任意静态服务器（如 Nginx、GitHub Pages、Vercel 等）。
- `scripts/clean-dist.mjs`：打包前把旧 `dist` 备份移走，避免某些 Windows 环境删除旧产物失败导致打包中断。

## 测试账号

- 用户名：`qsq25137010230`
- 密码：`123456`
- 也可在注册页自行注册新账号。

## 运行说明

- 推荐使用 Chrome / Edge 打开开发者工具，切换到手机模式并选择 375 × 812 视口查看效果。
- 未登录访问任意页面会被导航守卫拦截到 `#/login`；登录成功后 token 保存在 `localStorage` 的 `interview_token` 中。
