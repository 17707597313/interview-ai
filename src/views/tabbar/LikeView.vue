<script setup lang="ts">
import { ref } from 'vue'
import ArticleItem from '@/components/ArticleItem.vue'
import { getOptListAPI, type ArticleRowItem } from '@/apis/article'

// 我的喜欢页面：optType 固定为 1（点赞）
const list = ref<ArticleRowItem[]>([])
const page = ref(1)
const isLoading = ref(false)
const isFinished = ref(false)

const getLikeList = async () => {
  try {
    const res = await getOptListAPI({
      optType: 1,
      page: page.value,
      pageSize: 10,
    })
    if (page.value === 1) {
      list.value = res.data.rows
    } else {
      list.value.push(...res.data.rows)
    }
    page.value++
    if (page.value > res.data.pageTotal) {
      isFinished.value = true
    }
  } catch {
    // 错误提示已在响应拦截器中统一处理
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="like-page">
    <header class="page-header van-hairline--bottom">我的喜欢</header>

    <van-list
      v-model:loading="isLoading"
      :finished="isFinished"
      :finished-text="list.length ? '没有更多了' : ''"
      @load="getLikeList"
    >
      <ArticleItem v-for="item in list" :key="item.id" :article="item" />
      <van-empty v-if="isFinished && list.length === 0" description="暂无喜欢的文章" />
    </van-list>
  </div>
</template>

<style lang="scss" scoped>
.like-page {
  margin-top: 44px;
  padding-bottom: 50px;
  min-height: 100vh;
  background: #fff;

  .page-header {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 44px;
    line-height: 44px;
    z-index: 999;
    background: #fff;
    text-align: center;
    font-size: 16px;
    font-weight: 600;
    color: #222;
  }
}
</style>