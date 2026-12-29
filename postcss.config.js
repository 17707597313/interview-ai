// PostCSS 配置：使用 postcss-px-to-viewport-8-plugin 完成 375 设计稿的 vw 适配
export default {
  plugins: {
    'postcss-px-to-viewport-8-plugin': {
      // 设计稿的视口宽度（Vant 组件库与面经项目设计稿均为 375）
      viewportWidth: 375,
      // 转换后的精度
      unitPrecision: 5,
      // 指定需要转换的 CSS 属性
      propList: ['*'],
      // 转换后的视口单位
      viewportUnit: 'vw',
      // 字体使用的视口单位
      fontViewportUnit: 'vw',
      // 指定不转换为视口单位的类名
      selectorBlackList: ['ignore-'],
      // 小于或等于 1px 不转换
      minPixelValue: 1,
      // 允许在媒体查询中转换 px
      mediaQuery: true,
      // 是否直接替换值，不生成备用的 px
      replace: true,
      // 排除 node_modules（Vant 组件库使用 px）以及桌面端预览适配文件（需要保留真实 px）
      exclude: [/node_modules/, /desktop\.css$/],
      landscape: false,
    },
  },
}
