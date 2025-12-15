<template>
  <div class="sub-app-vue">
    <h2>Vue 3 子应用</h2>
    <!-- 子应用内部路由导航 -->
    <nav class="sub-nav">
      <router-link to="/">子应用首页</router-link>
      <router-link to="/sub-about">子应用关于页</router-link>
    </nav>
    <!-- 子应用路由视图 -->
    <div class="sub-content">
      <router-view />
    </div>
    <!-- 测试：向主应用发送状态 -->
    <!-- <button @click="sendMsgToMain" class="send-btn">向主应用发送消息</button> -->
  </div>
</template>

<script setup>
// import { getCurrentInstance } from 'vue'

// 获取 Vue 原型上的通信方法（$setMainState）
// const { proxy } = getCurrentInstance()

// 向主应用发送状态
// const sendMsgToMain = () => {
//   if (proxy.$setMainState) {
//     proxy.$setMainState({
//       subAppMsg: '来自 Vue 子应用的消息',
//       subAppName: 'vue-sub-app'
//     })
//   }
// }
</script>

<style lang="less" scoped>
.sub-app-vue {
  padding: 10px;
}
.sub-nav {
  margin: 10px 0;
  a {
    margin-right: 15px;
    text-decoration: none;
    color: #333;
    &.router-link-active {
      color: #42b983;
    }
  }
}
.sub-content {
  margin: 10px 0;
  padding: 10px;
  border: 1px solid #eee;
}
.send-btn {
  margin-top: 10px;
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 5px;
}
</style>