import { useEffect, useState } from 'react'
import { commentApi } from '../../api/commentApi'
import type { Comment } from '../../types/comment'
import styles from './CommentSection.module.css'

interface Props {
  boardType: 'free' | 'gallery'
  boardId: number
}

interface CommentForm {
  writer: string
  password: string
  confirmPassword: string
  content: string
}

const emptyForm: CommentForm = { writer: '', password: '', confirmPassword: '', content: '' }

export default function CommentSection({ boardType, boardId }: Props) {
  const [comments, setComments] = useState<Comment[]>([])
  const [form, setForm] = useState<CommentForm>(emptyForm)
  const [errors, setErrors] = useState<Partial<CommentForm>>({})
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [deletePassword, setDeletePassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const fetchComments = () => {
    commentApi.getList(boardType, boardId).then((res) => setComments(res.data.data))
  }

  useEffect(() => { fetchComments() }, [boardType, boardId])

  const validate = (): boolean => {
    const e: Partial<CommentForm> = {}
    if (!form.writer.trim()) e.writer = '작성자를 입력하세요.'
    if (!form.password) e.password = '비밀번호를 입력하세요.'
    else if (form.password.length < 4) e.password = '비밀번호는 4자 이상이어야 합니다.'
    if (form.password !== form.confirmPassword) e.confirmPassword = '비밀번호가 일치하지 않습니다.'
    if (!form.content.trim()) e.content = '내용을 입력하세요.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      await commentApi.create(boardType, boardId, form)
      setForm(emptyForm)
      setErrors({})
      fetchComments()
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : '댓글 등록에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!deletePassword) { alert('비밀번호를 입력하세요.'); return }
    try {
      await commentApi.delete(id, deletePassword)
      setDeletingId(null)
      setDeletePassword('')
      fetchComments()
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : '삭제에 실패했습니다.')
    }
  }

  return (
    <div className={styles.wrap}>
      <h3 className={styles.heading}>댓글 {comments.length > 0 && <span className={styles.count}>{comments.length}</span>}</h3>

      <ul className={styles.list}>
        {comments.length === 0 && <li className={styles.empty}>등록된 댓글이 없습니다.</li>}
        {comments.map((comment) => (
          <li key={comment.id} className={styles.item}>
            <div className={styles.itemHeader}>
              <span className={styles.writer}>{comment.writer}</span>
              <span className={styles.date}>{comment.createdAt}</span>
              <button
                className={styles.deleteBtn}
                onClick={() => setDeletingId(deletingId === comment.id ? null : comment.id)}
              >
                삭제
              </button>
            </div>
            <p className={styles.content}>{comment.content}</p>
            {deletingId === comment.id && (
              <div className={styles.deleteForm}>
                <input
                  type="password"
                  placeholder="비밀번호"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleDelete(comment.id)}
                />
                <button onClick={() => handleDelete(comment.id)}>확인</button>
                <button onClick={() => { setDeletingId(null); setDeletePassword('') }}>취소</button>
              </div>
            )}
          </li>
        ))}
      </ul>

      <form className={styles.form} onSubmit={handleSubmit}>
        <h4 className={styles.formTitle}>댓글 작성</h4>
        <div className={styles.formTop}>
          <div className={styles.field}>
            <input
              placeholder="작성자"
              maxLength={10}
              value={form.writer}
              onChange={(e) => setForm({ ...form, writer: e.target.value })}
            />
            {errors.writer && <p className={styles.error}>{errors.writer}</p>}
          </div>
          <div className={styles.field}>
            <input
              type="password"
              placeholder="비밀번호"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            {errors.password && <p className={styles.error}>{errors.password}</p>}
          </div>
          <div className={styles.field}>
            <input
              type="password"
              placeholder="비밀번호 확인"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            />
            {errors.confirmPassword && <p className={styles.error}>{errors.confirmPassword}</p>}
          </div>
        </div>
        <div className={styles.field}>
          <textarea
            placeholder="댓글 내용을 입력하세요."
            rows={3}
            maxLength={500}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
          />
          {errors.content && <p className={styles.error}>{errors.content}</p>}
        </div>
        <div className={styles.formActions}>
          <button type="submit" className={styles.submitBtn} disabled={submitting}>
            {submitting ? '등록 중...' : '댓글 등록'}
          </button>
        </div>
      </form>
    </div>
  )
}
