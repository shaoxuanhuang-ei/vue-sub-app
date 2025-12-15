const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  // 1. 开发环境跨域：允许主应用（http://localhost:8080）访问
  devServer: {
    port: 3001, // 子应用端口（与主应用注册的 entry 一致）
    headers: {
      'Access-Control-Allow-Origin': '*', // 开发环境允许所有跨域（生产环境需指定主应用域名）
      'Access-Control-Allow-Methods': '*',
      'Access-Control-Allow-Headers': '*'
    }
  },
  // 2. 配置 publicPath（关键：避免子应用资源加载 404）
  publicPath: '/', // 显式配置 publicPath（即使是默认值，也能触发 Webpack 注入变量）
  // 3. 配置子应用入口文件（默认是 src/main.js，无需修改，但需在 main.js 中暴露生命周期）
  configureWebpack: {
    output: {
      // 打包格式：支持 qiankun 加载（umd 格式）
      library: `vue-sub-app`, // 库名需与主应用注册的 name 一致
      libraryTarget: 'umd',
      chunkLoadingGlobal: `webpackJsonp_vue-sub-app` // 避免与其他子应用 chunk 冲突
    },
    plugins: [
      new(require('webpack').DefinePlugin)({
        // 定义一个占位符，后续在入口文件中使用
        '__VUE_SUB_APP_PUBLIC_PATH__': JSON.stringify('/')
      })
    ]
  }
})
