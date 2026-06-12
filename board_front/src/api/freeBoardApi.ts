import client from './client'
import type { ApiResponse, PageResponse } from '../types/common'
import type { FreeBoard, FreeBoardSearchRequest } from '../types/freeboard'

export const freeBoardApi = {
  getCategories: () =>
    client.get<ApiResponse<{ id: number; name: string }[]>>('/free/categories'),

  getList: (params: FreeBoardSearchRequest) =>
    client.get<ApiResponse<PageResponse<FreeBoard>>>('/free', { params }),

  getDetail: (id: number) =>
    client.get<ApiResponse<FreeBoard>>(`/free/${id}`),

  create: (formData: FormData) =>
    client.post<ApiResponse<void>>('/free', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  update: (id: number, formData: FormData) =>
    client.put<ApiResponse<void>>(`/free/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  delete: (id: number, password: string) =>
    client.delete<ApiResponse<void>>(`/free/${id}`, { params: { password } }),
}
