export interface Comment {
  id: number
  writer: string
  content: string
  createdAt: string
}

export interface CommentCreateRequest {
  writer: string
  password: string
  confirmPassword: string
  content: string
}
