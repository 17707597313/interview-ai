<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { showLoadingToast, showSuccessToast } from 'vant'
import { registerAPI } from '@/apis/user'

const router = useRouter()

const username = ref('')
const password = ref('')

// 提交注册表单
const onSubmit = async () => {
  showLoadingToast({
    message: '注册中...',
    forbidClick: true,
    duration: 0,
  })
  try {
    await registerAPI({
      username: username.value.trim(),
      password: password.value,
    })
    showSuccessToast('注册成功')
    // 注册成功后跳转到登录页
    router.replace('/login')
  } catch {
    // 失败提示已在响应拦截器中统一处理
  }
}
</script>

<template>
  <div class="register-page">
    <van-nav-bar title="注册" left-text="返回" left-arrow @click-left="$router.back()" />

    <div class="brand">
      <div class="brand-logo">面经</div>
      <p class="brand-desc">注册账号，开始刷题之旅</p>
    </div>

    <van-form class="register-form" @submit="onSubmit">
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
          autocomplete="new-password"
          :rules="[{ required: true, message: '请填写密码' }]"
        />
      </van-cell-group>

      <div class="btn-wrap">
        <van-button round block type="primary" native-type="submit">注册</van-button>
      </div>

      <div class="to-login">
        已有账号？
        <router-link to="/login">去登录</router-link>
      </div>
    </van-form>
  </div>
</template>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  background: #fff;

  .brand {
    padding: 44px 0 28px;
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

  .register-form {
    .btn-wrap {
      margin: 28px 16px 0;
    }
    .to-login {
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