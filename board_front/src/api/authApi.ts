import axios from 'axios'
import type { ApiResponse } from '../types/common'

export interface UserInfo {
  id: number
  username: string
  nickname: string
}

export interface TokenResponse {
  token: string
  user: UserInfo
}

const STATUS_MESSAGES: Record<number, string> = {
  400: '잘못된 요청입니다.',
  401: '아이디 또는 비밀번호가 올바르지 않습니다.',
  403: '접근 권한이 없습니다.',
  409: '이미 사용 중인 정보입니다.',
  500: '서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
}

const authClient = axios.create({
  baseURL: '/api/auth',
  headers: { 'Content-Type': 'application/json' },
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

export interface RegisterParams {
  username: string
  password: string
  confirmPassword: string
  nickname: string
}

export const authApi = {
  register: (params: RegisterParams) =>
    authClient.post<ApiResponse<TokenResponse>>('/register', params),

  login: (username: string, password: string) =>
    authClient.post<ApiResponse<TokenResponse>>('/login', { username, password }),

  me: (token: string) =>
    authClient.get<ApiResponse<UserInfo>>('/me', {
      headers: { Authorization: `Bearer ${token}` },
    }),
}
