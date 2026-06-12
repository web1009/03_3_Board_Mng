import client from './client'
import type { ApiResponse } from '../types/common'
import type { Comment, CommentCreateRequest } from '../types/comment'

export const commentApi = {
  getList: (boardType: 'free' | 'gallery', boardId: number) =>
    client.get<ApiResponse<Comment[]>>(`/${boardType}/${boardId}/comments`),

  create: (boardType: 'free' | 'gallery', boardId: number, data: CommentCreateRequest) =>
    client.post<ApiResponse<void>>(`/${boardType}/${boardId}/comments`, data),

  delete: (id: number, password: string) =>
    client.delete<ApiResponse<void>>(`/comments/${id}`, { params: { password } }),
}
