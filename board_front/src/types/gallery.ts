export interface Gallery {
  id: number
  categoryId?: number
  categoryName?: string
  writer: string
  title: string
  content: string
  viewCount: number
  createdAt: string
  images: GalleryImage[]
  thumbnail: GalleryImage | null
}

export interface GalleryImage {
  id: number
  originalName: string
  storedName: string
  sortOrder: number
}

export interface GallerySearchRequest {
  keyword?: string
  categoryId?: number
  pageNum?: number
  amount?: number
}
