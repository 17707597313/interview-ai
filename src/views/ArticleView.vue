<script lang="ts" setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { showSuccessToast, showToast } from 'vant'
import {
  getArticleDetailAPI,
  updateCollectAPI,
  updateLikeAPI,
  type ArticleRowItem,
} from '@/apis/article'
import { resolveAvatar, onAvatarError } from '@/utils/avatar'

// 获取页面路由
const route = useRoute()
// 获取动态路由参数 id
const id = route.params.id as string
// 文章详情
const article = ref<ArticleRowItem>()

// 获取文章详情
const getArticleDetail = async () => {
  try {
    // 调用获取文章详情接口
    const res = await getArticleDetailAPI(id)
    // 保存文章数据
    article.value = res.data
  } catch {
    // 错误提示已在响应拦截器中统一处理
  }
}

getArticleDetail()

// 收藏 / 取消收藏（optType：2 收藏）
const toggleCollect = async () => {
  if (!article.value) return
  const isCollected = article.value.collectFlag === 1
  try {
    await updateCollectAPI(article.value.id)
    if (isCollected) {
      article.value.collectFlag = 0
      showToast('取消收藏')
    } else {
      article.value.collectFlag = 1
      showSuccessToast('收藏成功')
    }
  } catch {
    // 错误提示已在响应拦截器中统一处理
  }
}

// 点赞 / 取消点赞（optType：1 点赞）
const toggleLike = async () => {
  if (!article.value) return
  const isLiked = article.value.likeFlag === 1
  try {
    await updateLikeAPI(article.value.id)
    // 接口返回的 likeCount 可能是字符串，这里统一转为数字再计算
    const likeCount = Number(article.value.likeCount) || 0
    if (isLiked) {
      article.value.likeFlag = 0
      article.value.likeCount = Math.max(0, likeCount - 1)
      showToast('取消点赞')
    } else {
      article.value.likeFlag = 1
      article.value.likeCount = likeCount + 1
      showSuccessToast('点赞成功')
    }
  } catch {
    // 错误提示已在响应拦截器中统一处理
  }
}
</script>

<template>
  <div class="detail-page">
    <van-nav-bar
      left-text="返回"
      left-arrow
      fixed
      title="面经详情"
      @click-left="$router.back()"
    />

    <template v-if="article">
      <header class="header">
        <h1>{{ article.stem }}</h1>
        <p>
          {{ article.createdAt }} | {{ article.views }} 浏览量 | {{ article.likeCount }} 点赞数
        </p>
        <p>
          <img :src="resolveAvatar(article.avatar)" alt="" @error="onAvatarError" />
          <span>{{ article.creator }}</span>
        </p>
      </header>

      <!-- ⚠️ 注意：这里使用 v-html 渲染富文本内容 -->
      <main class="body" v-html="article.content"></main>

      <div class="opt">
        <van-icon
          name="star-o"
          :class="{ active: article.collectFlag === 1 }"
          @click="toggleCollect"
        />
        <van-icon name="like-o" :class="{ active: article.likeFlag === 1 }" @click="toggleLike" />
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.detail-page {
  margin-top: 44px;
  min-height: calc(100vh - 44px);
  overflow: hidden;
  padding: 0 15px 120px;
  background: #fff;

  .header {
    h1 {
      margin: 16px 0 10px;
      font-size: 24px;
      line-height: 1.35;
    }
    p {
      color: #999;
      font-size: 12px;
      display: flex;
      align-items: center;
      margin: 8px 0;
    }
    img {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      overflow: hidden;
      margin-right: 8px;
      object-fit: cover;
    }
  }

  .body {
    margin-top: 12px;
    font-size: 15px;
    line-height: 1.8;
    color: #333;
    word-break: break-word;
    :deep(p) {
      margin: 8px 0;
    }
    :deep(h1),
    :deep(h2),
    :deep(h3) {
      font-size: 17px;
      line-height: 1.5;
      margin: 12px 0 8px;
    }
    :deep(img) {
      max-width: 100%;
      height: auto;
    }
    :deep(blockquote) {
      margin: 12px 0;
      padding: 8px 12px;
      font-size: 15px;
      color: #333;
      background: #f7f8fa;
      border-left: 3px solid #fa6d1d;
      border-radius: 4px;
    }
  }

  .opt {
    position: fixed;
    bottom: 100px;
    right: 0;
    z-index: 10;
    > .van-icon {
      margin-right: 20px;
      background: #fff;
      width: 40px;
      height: 40px;
      line-height: 40px;
      text-align: center;
      border-radius: 50%;
      box-shadow: 2px 2px 10px #ccc;
      font-size: 18px;
      color: #666;
      &.active {
        background: #fec635;
        color: #fff;
      }
    }
  }
}
</style>