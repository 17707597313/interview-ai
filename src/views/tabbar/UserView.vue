<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { showConfirmDialog, showLoadingToast, showSuccessToast, showToast } from 'vant'
import { logoutAPI } from '@/apis/user'
import { removeStorageToken } from '@/utils/storage'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

// 默认头像
const defaultAvatar =
  'http://teachoss.itheima.net/heimaQuestionMiniapp/%E5%AE%98%E6%96%B9%E9%BB%98%E8%AE%A4%E5%A4%B4%E5%83%8F%402x.png'

// 获取当前登录用户信息
const getUserInfo = async () => {
  try {
    await userStore.fetchUserInfo()
  } catch {
    // 错误提示已在响应拦截器中统一处理
  }
}

onMounted(() => {
  getUserInfo()
})

// 退出登录
const onLogout = () => {
  showConfirmDialog({
    title: '提示',
    message: '确定要退出登录吗？',
  })
    .then(async () => {
      showLoadingToast({ message: '退出中...', forbidClick: true, duration: 0 })
      try {
        await logoutAPI()
      } catch {
        // 即使退出接口失败，本地也要清除登录状态
      } finally {
        // 清除本地 token 与用户信息
        removeStorageToken()
        userStore.clearUserInfo()
        showToast('已退出登录')
        router.replace('/login')
      }
    })
    .catch(() => {
      // 取消退出
    })
}
</script>

<template>
  <div class="user-page">
    <div class="user">
      <img :src="userStore.userInfo?.avatar || defaultAvatar" alt="" />
      <h3>{{ userStore.userInfo?.name || userStore.userInfo?.username || '加载中...' }}</h3>
    </div>

    <van-grid clickable :column-num="3" :border="false">
      <van-grid-item icon="clock-o" text="历史记录" to="/home" />
      <van-grid-item icon="bookmark-o" text="我的收藏" to="/collect" />
      <van-grid-item icon="thumb-circle-o" text="我的点赞" to="/like" />
    </van-grid>

    <van-cell-group class="mt20">
      <van-cell title="推荐分享" is-link />
      <van-cell title="意见反馈" is-link />
      <van-cell title="关于我们" is-link />
      <van-cell title="退出登录" is-link @click="onLogout" />
    </van-cell-group>
  </div>
</template>

<style lang="scss" scoped>
.user-page {
  margin-top: 0;
  padding: 0 10px 50px;
  background: #f5f5f5;
  min-height: 100vh;

  .mt20 {
    margin-top: 20px;
  }

  .user {
    display: flex;
    padding: 30px 10px 20px;
    align-items: center;
    img {
      width: 80px;
      height: 80px;
      border-radius: 50%;
      overflow: hidden;
      object-fit: cover;
      background: #fff;
    }
    h3 {
      margin: 0;
      padding-left: 20px;
      font-size: 18px;
      color: #222;
    }
  }

  :deep(.van-grid) {
    border-radius: 8px;
    overflow: hidden;
  }

  :deep(.van-cell-group) {
    border-radius: 8px;
    overflow: hidden;
  }
}
</style>