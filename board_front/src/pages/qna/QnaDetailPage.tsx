import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { qnaApi } from '../../api/qnaApi'
import type { Qna } from '../../types/qna'
import styles from './QnaDetailPage.module.css'

export default function QnaDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const location = useLocation()

  // 비밀글: 목록에서 비밀번호를 state로 전달받음
  const statePassword: string | undefined = (location.state as { password?: string } | null)?.password
  const isSecret: boolean = (location.state as { isSecret?: boolean } | null)?.isSecret ?? false

  const [qna, setQna] = useState<Qna | null>(null)
  const [error, setError] = useState('')

  // 비밀글 비밀번호 입력 (이미 state가 없는 경우 대비)
  const [passwordInput, setPasswordInput] = useState('')
  const [needPassword, setNeedPassword] = useState(isSecret && !statePassword)

  // 수정/삭제
  const [showDelete, setShowDelete] = useState(false)
  const [deletePassword, setDeletePassword] = useState('')

  const loadDetail = (pw?: string) => {
    qnaApi
      .getDetail(Number(id), pw)
      .then((res) => { setQna(res.data.data); setNeedPassword(false) })
      .catch((err: Error) => setError(err.message))
  }

  useEffect(() => {
    if (needPassword) return
    loadDetail(statePassword)
  }, [id, needPassword])

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!passwordInput) return
    loadDetail(passwordInput)
  }

  const handleDelete = async () => {
    if (!deletePassword) { alert('비밀번호를 입력하세요.'); return }
    try {
      await qnaApi.delete(Number(id), deletePassword)
      navigate('/qna')
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : '삭제에 실패했습니다.')
    }
  }

  if (needPassword) {
    return (
      <div className={styles.pwWrap}>
        <div className={styles.pwBox}>
          <p className={styles.pwIcon}>🔒</p>
          <h3 className={styles.pwTitle}>비밀글입니다</h3>
          <p className={styles.pwDesc}>작성 시 입력한 비밀번호를 입력하세요.</p>
          <form onSubmit={handlePasswordSubmit} className={styles.pwForm}>
            <input
              type="password"
              placeholder="비밀번호"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              autoFocus
            />
            {error && <p className={styles.pwError}>{error}</p>}
            <div className={styles.pwActions}>
              <button type="button" onClick={() => navigate('/qna')}>목록으로</button>
              <button type="submit" className={styles.pwConfirm}>확인</button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  if (error) return <p className={styles.error}>{error}</p>
  if (!qna) return <p className={styles.loading}>불러오는 중...</p>

  const isAnswered = qna.isAnswered === 'Y'

  return (
    <div className={styles.wrap}>
      <div className={styles.badges}>
        {qna.isSecret === 'Y' && <span className={styles.secretBadge}>🔒 비밀글</span>}
        {isAnswered
          ? <span className={styles.answeredBadge}>✅ 답변완료</span>
          : <span className={styles.pendingBadge}>⏳ 미답변</span>}
      </div>

      <h1 className={styles.title}>{qna.title}</h1>

      <div className={styles.info}>
        <span>작성자: {qna.writer}</span>
        <span>날짜: {qna.createdAt}</span>
        <span>조회: {qna.viewCount}</span>
      </div>

      <hr className={styles.divider} />

      <div className={styles.content}>{qna.content}</div>

      {isAnswered && qna.answer && (
        <div className={styles.answerBox}>
          <div className={styles.answerHeader}>
            <span className={styles.answerLabel}>💬 답변</span>
            <span className={styles.answerDate}>{qna.answer.createdAt}</span>
          </div>
          <div className={styles.answerContent}>{qna.answer.content}</div>
        </div>
      )}

      <div className={styles.actions}>
        <button className={styles.backBtn} onClick={() => navigate('/qna')}>목록으로</button>
        {!isAnswered && (
          <div className={styles.rightActions}>
            <button className={styles.editBtn} onClick={() => navigate(`/qna/${id}/edit`, { state: { password: statePassword } })}>
              수정
            </button>
            <button className={styles.deleteToggle} onClick={() => setShowDelete(!showDelete)}>삭제</button>
          </div>
        )}
        {isAnswered && (
          <p className={styles.answeredNote}>답변이 완료된 문의는 수정/삭제할 수 없습니다.</p>
        )}
      </div>

      {showDelete && (
        <div className={styles.deleteBox}>
          <p>비밀번호를 입력하면 게시글이 삭제됩니다.</p>
          <div className={styles.deleteRow}>
            <input type="password" placeholder="비밀번호" value={deletePassword}
              onChange={(e) => setDeletePassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleDelete()} />
            <button className={styles.confirmDelete} onClick={handleDelete}>삭제 확인</button>
            <button onClick={() => { setShowDelete(false); setDeletePassword('') }}>취소</button>
          </div>
        </div>
      )}
    </div>
  )
}
