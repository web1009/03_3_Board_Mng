import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { noticeApi } from '../../api/noticeApi'
import type { Notice } from '../../types/notice'
import styles from './NoticeDetailPage.module.css'

export default function NoticeDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [notice, setNotice] = useState<Notice | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return
    noticeApi
      .getDetail(Number(id))
      .then((res) => setNotice(res.data.data))
      .catch((err: Error) => setError(err.message))
  }, [id])

  if (error) return <p className={styles.error}>{error}</p>
  if (!notice) return <p className={styles.loading}>불러오는 중...</p>

  return (
    <div className={styles.wrap}>
      <div className={styles.meta}>
        {notice.categoryName && <span className={styles.category}>{notice.categoryName}</span>}
        {notice.isPinned === 'Y' && <span className={styles.pin}>📌 고정</span>}
      </div>

      <h1 className={styles.title}>{notice.title}</h1>

      <div className={styles.info}>
        <span>작성자: {notice.writer}</span>
        <span>날짜: {notice.createdAt}</span>
        <span>조회: {notice.viewCount}</span>
      </div>

      <hr className={styles.divider} />

      <div className={styles.content}>{notice.content}</div>

      <div className={styles.actions}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>목록으로</button>
      </div>
    </div>
  )
}
