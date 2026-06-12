import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { freeBoardApi } from '../../api/freeBoardApi'
import CommentSection from '../../components/common/CommentSection'
import type { FreeBoard } from '../../types/freeboard'
import styles from './FreeBoardDetailPage.module.css'

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function FreeBoardDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [board, setBoard] = useState<FreeBoard | null>(null)
  const [error, setError] = useState('')

  const [showDelete, setShowDelete] = useState(false)
  const [deletePassword, setDeletePassword] = useState('')

  useEffect(() => {
    if (!id) return
    freeBoardApi.getDetail(Number(id))
      .then((res) => setBoard(res.data.data))
      .catch((err: Error) => setError(err.message))
  }, [id])

  const handleDelete = async () => {
    if (!deletePassword) { alert('비밀번호를 입력하세요.'); return }
    try {
      await freeBoardApi.delete(Number(id), deletePassword)
      navigate('/free')
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : '삭제에 실패했습니다.')
    }
  }

  if (error) return <p className={styles.error}>{error}</p>
  if (!board) return <p className={styles.loading}>불러오는 중...</p>

  return (
    <div className={styles.wrap}>
      <div className={styles.meta}>
        {board.categoryName && <span className={styles.category}>{board.categoryName}</span>}
      </div>

      <h1 className={styles.title}>{board.title}</h1>

      <div className={styles.info}>
        <span>작성자: {board.writer}</span>
        <span>날짜: {board.createdAt}</span>
        <span>조회: {board.viewCount}</span>
      </div>

      <hr className={styles.divider} />

      <div className={styles.content}>{board.content}</div>

      {board.files && board.files.length > 0 && (
        <div className={styles.files}>
          <h4 className={styles.filesTitle}>첨부파일</h4>
          <ul className={styles.fileList}>
            {board.files.map((f) => (
              <li key={f.id}>
                <a
                  href={`/api/files/free/${f.storedName}?originalName=${encodeURIComponent(f.originalName)}`}
                  download={f.originalName}
                  className={styles.fileLink}
                >
                  📎 {f.originalName}
                  <span className={styles.fileSize}>({formatFileSize(f.fileSize)})</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.actions}>
        <button className={styles.backBtn} onClick={() => navigate('/free')}>목록으로</button>
        <div className={styles.rightActions}>
          <button className={styles.editBtn} onClick={() => navigate(`/free/${id}/edit`)}>수정</button>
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

      <CommentSection boardType="free" boardId={Number(id)} />
    </div>
  )
}
