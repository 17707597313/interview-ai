<script setup lang="ts"></script>

<template>
  <router-view />
</template>

<style>
/* 全局覆盖 Vant 主题色：写两个 :root 提高优先级，确保覆盖 Vant 在 :root 中声明的变量 */
:root:root {
  --van-primary-color: #fa6d1d;
}
</style>