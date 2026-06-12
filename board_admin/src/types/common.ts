export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}

export interface PageResponse<T> {
  content: T[]
  totalCount: number
}

export interface PageRequest {
  keyword?: string
  startDate?: string
  endDate?: string
  pageNum?: number
  amount?: number
}
