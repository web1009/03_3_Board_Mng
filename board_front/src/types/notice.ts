export interface Notice {
  id: number
  categoryId?: number
  categoryName?: string
  title: string
  content: string
  writer: string
  isPinned: string
  viewCount: number
  createdAt: string
  updatedAt?: string
}

export interface NoticeSearchRequest {
  keyword?: string
  categoryId?: number
  pageNum?: number
  amount?: number
}
