import request from '@/utils/request'
import type { ServiceResponse } from './common'

// 获取面经列表参数
export interface ArticlesParams {
  current?: number
  keyWord?: string
  pageSize?: number
  sorter?: string
  stem?: string
}

// 文章列表项
export interface ArticleRowItem {
  id: string
  avatar: string
  collectFlag: number
  content: string
  createdAt: string
  creator: string
  likeCount: number
  likeFlag: number
  stem: string
  views: number
}

// 获取面经列表返回数据
export interface ArticlesResponse {
  current: number
  pageSize: number
  pageTotal: number
  rows: ArticleRowItem[] // 文章列表
  total: number
}

// 操作类型：1 点赞，2 收藏
export type OptType = 1 | 2

// 收藏 / 点赞列表查询参数
export interface OptListParams {
  optType: OptType
  page?: number
  pageSize?: number
}

// 获取面经列表接口（sorter 传 weight_desc 为推荐，不传为最新）
export const getArticlesAPI = (params: ArticlesParams): Promise<ServiceResponse<ArticlesResponse>> => {
  return request.get<never, ServiceResponse<ArticlesResponse>>('/h5/interview/query', {
    // 接口文档的 query 参数，在 axios 中通过 params 配置项传递
    params: {
      current: params.current || 1,
      pageSize: params.pageSize || 10,
      sorter: params.sorter,
    },
  })
}

// 获取单个面经详情接口
export const getArticleDetailAPI = (id: string): Promise<ServiceResponse<ArticleRowItem>> => {
  return request.get<never, ServiceResponse<ArticleRowItem>>('/h5/interview/show', {
    params: { id },
  })
}

// 点赞 / 收藏操作接口（optType：1 点赞，2 收藏；已点赞/收藏时再次调用即为取消）
export const updateOptAPI = (id: string, optType: OptType): Promise<ServiceResponse<object>> => {
  return request.post<never, ServiceResponse<object>>('/h5/interview/opt', {
    id,
    optType,
  })
}

// 点赞 / 取消点赞
export const updateLikeAPI = (id: string): Promise<ServiceResponse<object>> => {
  return updateOptAPI(id, 1)
}

// 收藏 / 取消收藏
export const updateCollectAPI = (id: string): Promise<ServiceResponse<object>> => {
  return updateOptAPI(id, 2)
}

// 获取收藏 / 点赞列表接口
export const getOptListAPI = (params: OptListParams): Promise<ServiceResponse<ArticlesResponse>> => {
  return request.get<never, ServiceResponse<ArticlesResponse>>('/h5/interview/opt/list', {
    params: {
      optType: params.optType,
      page: params.page || 1,
      pageSize: params.pageSize || 10,
    },
  })
}