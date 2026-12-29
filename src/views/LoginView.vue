<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showLoadingToast, showSuccessToast } from 'vant'
import { loginAPI } from '@/apis/user'
import { setStorageToken } from '@/utils/storage'

const router = useRouter()

const username = ref('')
const password = ref('')

// 提交登录表单
const onSubmit = async () => {
  showLoadingToast({
    message: '登录中...',
    forbidClick: true,
    duration: 0,
  })
  try {
    const res = await loginAPI({
      username: username.value.trim(),
      password: password.value,
    })
    // 将 token 持久化存储到本地
    setStorageToken(res.data.token)
    showSuccessToast('登录成功')
    // 登录成功后跳转到首页
    router.push('/home')
  } catch {
    // 失败提示已在响应拦截器中统一处理
  }
}
</script>

<template>
  <div class="login-page">
    <van-nav-bar title="登录" />

    <div class="brand">
      <div class="brand-logo">面经</div>
      <p class="brand-desc">程序员求职面试刷题神器</p>
    </div>

    <van-form class="login-form" @submit="onSubmit">
      <van-cell-group inset>
        <van-field
          v-model="username"
          name="username"
          label="用户名"
          placeholder="请输入用户名"
          clearable
          autocomplete="username"
          :rules="[{ required: true, message: '请填写用户名' }]"
        />
        <van-field
          v-model="password"
          type="password"
          name="password"
          label="密码"
          placeholder="请输入密码"
          clearable
          autocomplete="current-password"
          :rules="[{ required: true, message: '请填写密码' }]"
        />
      </van-cell-group>

      <div class="btn-wrap">
        <van-button round block type="primary" native-type="submit">登录</van-button>
      </div>

      <div class="to-register">
        还没有账号？
        <router-link to="/register">立即注册</router-link>
      </div>
    </van-form>
  </div>
</template>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: #fff;

  .brand {
    padding: 48px 0 32px;
    text-align: center;
    .brand-logo {
      display: inline-block;
      padding: 0 6px;
      font-size: 36px;
      font-weight: bold;
      color: #fa6d1d;
      letter-spacing: 4px;
    }
    .brand-desc {
      margin: 8px 0 0;
      font-size: 13px;
      color: #999;
    }
  }

  .login-form {
    .btn-wrap {
      margin: 28px 16px 0;
    }
    .to-register {
      margin-top: 16px;
      text-align: center;
      font-size: 13px;
      color: #999;
      a {
        color: #fa6d1d;
      }
    }
  }
}
</style>