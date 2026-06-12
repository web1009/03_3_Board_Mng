import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { galleryApi } from '../../api/galleryApi'
import CommentSection from '../../components/common/CommentSection'
import type { Gallery, GalleryImage } from '../../types/gallery'
import styles from './GalleryDetailPage.module.css'

const imgUrl = (storedName: string) => `/api/files/gallery/${storedName}`

export default function GalleryDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [gallery, setGallery] = useState<Gallery | null>(null)
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null)
  const [error, setError] = useState('')

  const [showDelete, setShowDelete] = useState(false)
  const [deletePassword, setDeletePassword] = useState('')

  useEffect(() => {
    if (!id) return
    galleryApi.getDetail(Number(id))
      .then((res) => {
        const g = res.data.data
        setGallery(g)
        setActiveImage(g.thumbnail ?? g.images[0] ?? null)
      })
      .catch((err: Error) => setError(err.message))
  }, [id])

  const handleDelete = async () => {
    if (!deletePassword) { alert('비밀번호를 입력하세요.'); return }
    try {
      await galleryApi.delete(Number(id), deletePassword)
      navigate('/gallery')
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : '삭제에 실패했습니다.')
    }
  }

  const handlePrev = () => {
    if (!gallery || !activeImage) return
    const idx = gallery.images.findIndex((img) => img.id === activeImage.id)
    if (idx > 0) setActiveImage(gallery.images[idx - 1])
  }

  const handleNext = () => {
    if (!gallery || !activeImage) return
    const idx = gallery.images.findIndex((img) => img.id === activeImage.id)
    if (idx < gallery.images.length - 1) setActiveImage(gallery.images[idx + 1])
  }

  if (error) return <p className={styles.error}>{error}</p>
  if (!gallery) return <p className={styles.loading}>불러오는 중...</p>

  const activeIdx = activeImage ? gallery.images.findIndex((img) => img.id === activeImage.id) : -1

  return (
    <div className={styles.wrap}>
      <div className={styles.meta}>
        {gallery.categoryName && <span className={styles.category}>{gallery.categoryName}</span>}
      </div>

      <h1 className={styles.title}>{gallery.title}</h1>

      <div className={styles.info}>
        <span>작성자: {gallery.writer}</span>
        <span>날짜: {gallery.createdAt}</span>
        <span>조회: {gallery.viewCount}</span>
        <span>이미지: {gallery.images.length}장</span>
      </div>

      {gallery.images.length > 0 && (
        <div className={styles.viewer}>
          <div className={styles.mainImgWrap}>
            {activeImage && (
              <img
                src={imgUrl(activeImage.storedName)}
                alt={activeImage.originalName}
                className={styles.mainImg}
              />
            )}
            {gallery.images.length > 1 && (
              <>
                <button
                  className={`${styles.navBtn} ${styles.prev}`}
                  onClick={handlePrev}
                  disabled={activeIdx === 0}
                >
                  ‹
                </button>
                <button
                  className={`${styles.navBtn} ${styles.next}`}
                  onClick={handleNext}
                  disabled={activeIdx === gallery.images.length - 1}
                >
                  ›
                </button>
                <span className={styles.counter}>{activeIdx + 1} / {gallery.images.length}</span>
              </>
            )}
          </div>

          {gallery.images.length > 1 && (
            <div className={styles.thumbStrip}>
              {gallery.images.map((img) => (
                <button
                  key={img.id}
                  className={`${styles.thumbBtn} ${img.id === activeImage?.id ? styles.activeThumb : ''}`}
                  onClick={() => setActiveImage(img)}
                >
                  <img src={imgUrl(img.storedName)} alt={img.originalName} />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <hr className={styles.divider} />

      <div className={styles.content}>{gallery.content}</div>

      <div className={styles.actions}>
        <button className={styles.backBtn} onClick={() => navigate('/gallery')}>목록으로</button>
        <div className={styles.rightActions}>
          <button className={styles.editBtn} onClick={() => navigate(`/gallery/${id}/edit`)}>수정</button>
          <button className={styles.deleteToggle} onClick={() => setShowDelete(!showDelete)}>삭제</button>
        </div>
      </div>

      {showDelete && (
        <div className={styles.deleteBox}>
          <p>비밀번호를 입력하면 게시글이 삭제됩니다.</p>
          <div className={styles.deleteRow}>
            <input
              type="password"
              placeholder="비밀번호"
              value={deletePassword}
              onChange={(e) => setDeletePassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleDelete()}
            />
            <button className={styles.confirmDelete} onClick={handleDelete}>삭제 확인</button>
            <button onClick={() => { setShowDelete(false); setDeletePassword('') }}>취소</button>
          </div>
        </div>
      )}

      <CommentSection boardType="gallery" boardId={Number(id)} />
    </div>
  )
}
