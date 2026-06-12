import client from './client'
import type { ApiResponse, PageResponse } from '../types/common'
import type { Qna, QnaSearchRequest } from '../types/qna'

export const qnaApi = {
  getList: (params: QnaSearchRequest) =>
    client.get<ApiResponse<PageResponse<Qna>>>('/qna', { params }),

  getDetail: (id: number, password?: string) =>
    client.get<ApiResponse<Qna>>(`/qna/${id}`, { params: password ? { password } : {} }),

  create: (data: {
    writer: string
    password: string
    confirmPassword: string
    title: string
    content: string
    isSecret: string
  }) => client.post<ApiResponse<void>>('/qna', data),

  update: (id: number, data: {
    password: string
    title: string
    content: string
    isSecret: string
  }) => client.put<ApiResponse<void>>(`/qna/${id}`, data),

  delete: (id: number, password: string) =>
    client.delete<ApiResponse<void>>(`/qna/${id}`, { params: { password } }),
}
