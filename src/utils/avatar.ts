import defaultAvatar from '@/assets/default-avatar.png'

export { defaultAvatar }

/**
 * 处理头像地址：
 * 1. 没有头像时返回本地默认头像
 * 2. 接口返回的 http 外链在 GitHub Pages（https）下会被浏览器拦截，统一回退到本地默认头像
 */
export const resolveAvatar = (url?: string) => {
  if (!url || url.startsWith('http://')) return defaultAvatar
  return url
}

/** 图片加载失败时兜底为默认头像 */
export const onAvatarError = (event: Event) => {
  const img = event.target as HTMLImageElement
  if (img && img.src !== defaultAvatar) {
    img.src = defaultAvatar
  }
}