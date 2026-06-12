export interface FreeBoard {
  id: number
  categoryId?: number
  categoryName?: string
  writer: string
  title: string
  content: string
  viewCount: number
  commentCount: number
  createdAt: string
  updatedAt?: string
  files?: FreeFile[]
}

export interface FreeFile {
  id: number
  originalName: string
  storedName: string
  fileSize: number
}

export interface FreeBoardSearchRequest {
  keyword?: string
  categoryId?: number
  pageNum?: number
  amount?: number
}
