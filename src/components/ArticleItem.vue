<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { ArticleRowItem } from '@/apis/article'
import { resolveAvatar, onAvatarError } from '@/utils/avatar'

const props = defineProps<{
  article: ArticleRowItem
}>()

const router = useRouter()

// 点击文章跳转到详情页（动态路由传参）
const goDetail = () => {
  router.push(`/article/${props.article.id}`)
}
</script>

<template>
  <van-cell class="article-item" clickable @click="goDetail">
    <template #title>
      <div class="head">
        <img :src="resolveAvatar(article.avatar)" alt="" @error="onAvatarError" />
        <div class="con">
          <p class="title van-ellipsis">{{ article.stem }}</p>
          <p class="other">{{ article.creator }} | {{ article.createdAt }}</p>
        </div>
      </div>
    </template>

    <template #label>
      <!-- ⚠️ 注意：这里通过 v-html 渲染富文本内容 -->
      <div class="body van-multi-ellipsis--l2" v-html="article.content"></div>
      <div class="foot">点赞 {{ article.likeCount }} | 浏览 {{ article.views }}</div>
    </template>
  </van-cell>
</template>

<style lang="scss" scoped>
.article-item {
  .head {
    display: flex;
    img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;
      object-fit: cover;
    }
    .con {
      flex: 1;
      overflow: hidden;
      padding-left: 10px;
      p {
        margin: 0;
        line-height: 1.5;
        &.title {
          width: 280px;
          font-size: 15px;
          color: #222;
        }
        &.other {
          font-size: 10px;
          color: #999;
        }
      }
    }
  }
  .body {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    margin-top: 10px;
    font-weight: normal;
    /* 列表摘要统一使用纯文本样式：重置富文本内容里自带的标题、加粗、段落、图片等样式 */
    :deep(*) {
      display: inline !important;
      margin: 0 !important;
      padding: 0 !important;
      font-size: inherit !important;
      font-weight: inherit !important;
      font-style: normal !important;
      text-decoration: none !important;
      line-height: inherit !important;
      color: inherit !important;
      background: transparent !important;
      text-align: left !important;
    }
    :deep(img),
    :deep(br),
    :deep(video),
    :deep(iframe) {
      display: none !important;
    }
  }
  .foot {
    font-size: 12px;
    color: #999;
    margin-top: 10px;
  }
}
</style>