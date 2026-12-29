<script setup lang="ts">
// 首页布局容器：二级路由出口 + 底部 tabbar 导航
</script>

<template>
  <div class="layout-view">
    <router-view />

    <van-tabbar route active-color="#fa6d1d" inactive-color="#666">
      <van-tabbar-item replace to="/home" icon="home-o">首页</van-tabbar-item>
      <van-tabbar-item replace to="/collect" icon="star-o">收藏</van-tabbar-item>
      <van-tabbar-item replace to="/like" icon="like-o">喜欢</van-tabbar-item>
      <van-tabbar-item replace to="/user" icon="manager-o">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<style lang="scss" scoped>
.layout-view {
  min-height: 100%;
}
</style>