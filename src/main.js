import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 运行阶段动态修改publicPath
// if (window.__POWERED_BY_QIANKUN__) {
//   __webpack_public_path__ = '/vue-app/'
// } else {
//   __webpack_public_path__ = __VUE_SUB_APP_PUBLIC_PATH__
// }

// 全局变量：存储 Vue 实例（避免重复创建/卸载）
let app = null

// 1. qiankun 生命周期：bootstrap（初始化，仅执行一次）
export async function bootstrap() {
  console.log('Vue 子应用：bootstrap（初始化）')
  // 可在此处初始化全局资源（如 axios 拦截器、全局组件）
}

// 2. qiankun 生命周期：mount（子应用激活时执行，核心是渲染）
export async function mount(props) {
  console.log('Vue 子应用：mount（挂载），主应用传递参数：', props)
  
  // （1）接收主应用传递的全局通信方法，挂载到 Vue 原型（供子应用组件使用）
  const { globalActions } = props
  app = createApp(App)
  if (globalActions) {
    // 监听主应用全局状态变化
    globalActions.onGlobalStateChange((newState) => {
      console.log('Vue 子应用接收主应用状态：', newState)
    }, true) // 第二个参数 true：初始执行一次，获取主应用当前状态
    
    // 子应用向主应用发送状态的方法，挂载到 Vue 原型
    app.config.globalProperties.$setMainState = globalActions.setGlobalState
  }

  // （2）创建 Vue 实例并挂载（嵌入时挂载到主应用容器，独立运行挂载到自身 #app）
  app.use(router)
  app.mount(props.container ? props.container.querySelector('#app') : '#app')
}

// 3. qiankun 生命周期：unmount（子应用切换离开时执行，避免内存泄漏）
export async function unmount() {
  console.log('Vue 子应用：unmount（卸载）')
  if (app) {
    app.unmount() // 销毁 Vue 实例
    app = null // 清空实例引用
  }
  // 2. 清理挂载容器的 DOM（避免残留节点干扰下一个子应用）
  const container = document.querySelector('#micro-app-container'); // 主应用容器
  if (container) {
    const subAppRoot = container.querySelector('#app'); // 子应用根节点
    if (subAppRoot) subAppRoot.innerHTML = '';
  }

  // 3. 重置路由（避免路由状态残留）
  // router.push('/'); // 重置到子应用首页
  // router.replace('/'); // 强制替换路由记录

  console.log('Vue 子应用：unmount 完成');
}

// 4. 独立运行模式：直接调用 mount（开发调试时用）
if (!window.__POWERED_BY_QIANKUN__) {
  mount({ container: null })
}