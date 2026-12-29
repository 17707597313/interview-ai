import request from '@/utils/request'
import type { ServiceResponse } from './common'

// 注册 / 登录请求参数
export interface RegisterData {
  username: string
  password: string
}

// 登录接口核心数据
export interface LoginResponse {
  token: string
  currentAuthority: string
  status: string
  type: string
}

// 定义后端响应类型
export interface ServiceLoginResponse {
  code: number
  message: string
  data: LoginResponse // 注意：data 嵌套 LoginResponse
}

// 当前登录用户信息
export interface UserInfo {
  id: string
  username: string
  name: string | null
  avatar: string
  createdAt: string
  updatedAt: string
}

// 注册接口
export const registerAPI = (data: RegisterData): Promise<ServiceResponse<object>> => {
  return request.post<never, ServiceResponse<object>>('/h5/user/register', data)
}

// 登录接口
export const loginAPI = (data: RegisterData): Promise<ServiceLoginResponse> => {
  return request.post<never, ServiceLoginResponse>('/h5/user/login', data)
}

// 获取当前登录用户信息
export const getCurrentUserAPI = (): Promise<ServiceResponse<UserInfo>> => {
  return request.get<never, ServiceResponse<UserInfo>>('/h5/user/currentUser')
}

// 退出登录
export const logoutAPI = (): Promise<ServiceResponse<object>> => {
  return request.get<never, ServiceResponse<object>>('/h5/user/logout')
}