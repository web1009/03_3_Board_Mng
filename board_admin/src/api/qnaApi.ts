import client from './client'
import type { ApiResponse, PageResponse } from '../types/common'
import type { Qna, QnaSearchRequest } from '../types/qna'

export const qnaApi = {
  getList: (params: QnaSearchRequest) =>
    client.get<ApiResponse<PageResponse<Qna>>>('/qna', { params }),

  getDetail: (id: number) =>
    client.get<ApiResponse<Qna>>(`/qna/${id}`),

  answer: (id: number, content: string) =>
    client.post<ApiResponse<void>>(`/qna/${id}/answer`, { content }),

  delete: (id: number) =>
    client.delete<ApiResponse<void>>(`/qna/${id}`),
}
