import axios from 'axios'
import type { ApiResponse } from '../types/common'

export interface AdminInfo {
  id: number
  username: string
}

const STATUS_MESSAGES: Record<number, string> = {
  400: '입력 정보를 확인해 주세요.',
  401: '아이디 또는 비밀번호가 올바르지 않습니다.',
  403: '접근 권한이 없습니다.',
  500: '서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
}

const authClient = axios.create({
  baseURL: '/api/admin/auth',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})

authClient.interceptors.response.use(
  (res) => res,
  (err) => {
    if (!err.response) {
      return Promise.reject(new Error('네트워크 연결을 확인해 주세요.'))
    }
    const serverMessage = err.response.data?.message
    const fallback = STATUS_MESSAGES[err.response.status] ?? '오류가 발생했습니다.'
    return Promise.reject(new Error(serverMessage || fallback))
  },
)

export const authApi = {
  login: (username: string, password: string) =>
    authClient.post<ApiResponse<AdminInfo>>('/login', { username, password }),

  logout: () =>
    authClient.post<ApiResponse<void>>('/logout'),

  me: () =>
    authClient.get<ApiResponse<AdminInfo>>('/me'),
}
