export interface Qna {
  id: number
  writer: string
  title: string
  content: string
  isSecret: string
  isAnswered: string
  viewCount: number
  createdAt: string
  answer: QnaAnswer | null
}

export interface QnaAnswer {
  id: number
  content: string
  createdAt: string
}

export interface QnaSearchRequest {
  keyword?: string
  pageNum?: number
  amount?: number
}
