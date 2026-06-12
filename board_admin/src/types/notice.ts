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
}

export interface NoticeCreateRequest {
  categoryId: number
  title: string
  content: string
  isPinned: string
}

export interface NoticeUpdateRequest {
  categoryId: number
  title: string
  content: string
  isPinned: string
}

export interface NoticeSearchRequest {
  keyword?: string
  categoryId?: number
  pageNum?: number
  amount?: number
}

export interface Category {
  id: number
  name: string
}
