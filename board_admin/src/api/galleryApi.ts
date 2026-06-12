import client from './client'
import type { ApiResponse, PageResponse } from '../types/common'
import type { Gallery, GallerySearchRequest } from '../types/gallery'

export const galleryApi = {
  getList: (params: GallerySearchRequest) =>
    client.get<ApiResponse<PageResponse<Gallery>>>('/gallery', { params }),

  getDetail: (id: number) =>
    client.get<ApiResponse<Gallery>>(`/gallery/${id}`),

  delete: (id: number) =>
    client.delete<ApiResponse<void>>(`/gallery/${id}`),
}
