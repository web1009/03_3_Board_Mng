import client from './client'
import type { ApiResponse, PageResponse } from '../types/common'
import type { FreeBoard, FreeBoardSearchRequest } from '../types/freeboard'

export const freeBoardApi = {
  getList: (params: FreeBoardSearchRequest) =>
    client.get<ApiResponse<PageResponse<FreeBoard>>>('/free', { params }),

  getDetail: (id: number) =>
    client.get<ApiResponse<FreeBoard>>(`/free/${id}`),

  delete: (id: number) =>
    client.delete<ApiResponse<void>>(`/free/${id}`),
}
