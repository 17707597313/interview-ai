import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCurrentUserAPI, type UserInfo } from '@/apis/user'

// 用户信息状态管理
export const useUserStore = defineStore('user', () => {
  const userInfo = ref<UserInfo | null>(null)

  // 获取当前登录用户信息
  const fetchUserInfo = async () => {
    const res = await getCurrentUserAPI()
    userInfo.value = res.data
    return res.data
  }

  // 清空用户信息
  const clearUserInfo = () => {
    userInfo.value = null
  }

  return { userInfo, fetchUserInfo, clearUserInfo }
})