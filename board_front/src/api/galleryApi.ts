import client from './client'
import type { ApiResponse, PageResponse } from '../types/common'
import type { Gallery, GallerySearchRequest } from '../types/gallery'

export const galleryApi = {
  getCategories: () =>
    client.get<ApiResponse<{ id: number; name: string }[]>>('/gallery/categories'),

  getList: (params: GallerySearchRequest) =>
    client.get<ApiResponse<PageResponse<Gallery>>>('/gallery', { params }),

  getDetail: (id: number) =>
    client.get<ApiResponse<Gallery>>(`/gallery/${id}`),

  create: (formData: FormData) =>
    client.post<ApiResponse<void>>('/gallery', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  update: (id: number, formData: FormData) =>
    client.put<ApiResponse<void>>(`/gallery/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  delete: (id: number, password: string) =>
    client.delete<ApiResponse<void>>(`/gallery/${id}`, { params: { password } }),
}
