import axios from 'axios'

const client = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

const STATUS_MESSAGES: Record<number, string> = {
  400: '잘못된 요청입니다.',
  401: '로그인이 필요합니다.',
  403: '접근 권한이 없습니다.',
  404: '요청한 정보를 찾을 수 없습니다.',
  409: '이미 존재하는 정보입니다.',
  500: '서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
}

client.interceptors.response.use(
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

export default client
