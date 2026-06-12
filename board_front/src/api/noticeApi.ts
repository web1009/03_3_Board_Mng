import client from './client'
import type { ApiResponse, PageResponse } from '../types/common'
import type { Notice, NoticeSearchRequest } from '../types/notice'

export const noticeApi = {
  getCategories: () =>
    client.get<ApiResponse<{ id: number; name: string }[]>>('/notices/categories'),

  getPinned: () =>
    client.get<ApiResponse<Notice[]>>('/notices/pinned'),

  getList: (params: NoticeSearchRequest) =>
    client.get<ApiResponse<PageResponse<Notice>>>('/notices', { params }),

  getDetail: (id: number) =>
    client.get<ApiResponse<Notice>>(`/notices/${id}`),
}
