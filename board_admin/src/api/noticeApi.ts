import client from './client'
import type { ApiResponse, PageResponse } from '../types/common'
import type { Category, Notice, NoticeCreateRequest, NoticeSearchRequest, NoticeUpdateRequest } from '../types/notice'

export const noticeApi = {
  getCategories: () =>
    client.get<ApiResponse<Category[]>>('/notices/categories'),

  getList: (params: NoticeSearchRequest) =>
    client.get<ApiResponse<PageResponse<Notice>>>('/notices', { params }),

  getDetail: (id: number) =>
    client.get<ApiResponse<Notice>>(`/notices/${id}`),

  create: (data: NoticeCreateRequest) =>
    client.post<ApiResponse<void>>('/notices', data),

  update: (id: number, data: NoticeUpdateRequest) =>
    client.put<ApiResponse<void>>(`/notices/${id}`, data),

  delete: (id: number) =>
    client.delete<ApiResponse<void>>(`/notices/${id}`),
}
