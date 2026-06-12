import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { qnaApi } from '../../api/qnaApi'
import styles from './QnaFormPage.module.css'

export default function QnaFormPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const isEdit = Boolean(id)

  const statePassword: string | undefined = (location.state as { password?: string } | null)?.password

  const [form, setForm] = useState({
    writer: '',
    password: '',
    confirmPassword: '',
    title: '',
    content: '',
    isSecret: 'N',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!isEdit || !id) return
    qnaApi.getDetail(Number(id), statePassword).then((res) => {
      const q = res.data.data
      setForm({
        writer: q.writer,
        password: '',
        confirmPassword: '',
        title: q.title,
        content: q.content,
        isSecret: q.isSecret,
      })
    }).catch(() => {
      alert('접근할 수 없습니다.')
      navigate('/qna')
    })
  }, [id, isEdit])

  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!isEdit && !form.writer.trim()) e.writer = '작성자를 입력하세요.'
    if (!form.password) e.password = '비밀번호를 입력하세요.'
    if (!isEdit && form.password !== form.confirmPassword) e.confirmPassword = '비밀번호가 일치하지 않습니다.'
    if (!form.title.trim() || form.title.length < 4) e.title = '제목은 4자 이상 입력하세요.'
    if (!form.content.trim() || form.content.length < 4) e.content = '내용은 4자 이상 입력하세요.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      if (isEdit && id) {
        await qnaApi.update(Number(id), {
          password: form.password,
          title: form.title,
          content: form.content,
          isSecret: form.isSecret,
        })
        navigate(`/qna/${id}`)
      } else {
        await qnaApi.create(form)
        navigate('/qna')
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : '저장에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.wrap}>
      <h2 className={styles.title}>{isEdit ? '문의 수정' : '문의하기'}</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        {!isEdit && (
          <div className={styles.row}>
            <label className={styles.label}>작성자 <span className={styles.required}>*</span></label>
            <input maxLength={10} placeholder="닉네임" value={form.writer}
              onChange={(e) => setForm({ ...form, writer: e.target.value })} />
            {errors.writer && <p className={styles.error}>{errors.writer}</p>}
          </div>
        )}

        <div className={styles.twoCol}>
          <div className={styles.row}>
            <label className={styles.label}>비밀번호 <span className={styles.required}>*</span></label>
            <input type="password" placeholder={isEdit ? '수정/삭제용 비밀번호' : '영문+숫자 4~16자'}
              value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            {errors.password && <p className={styles.error}>{errors.password}</p>}
          </div>
          {!isEdit && (
            <div className={styles.row}>
              <label className={styles.label}>비밀번호 확인 <span className={styles.required}>*</span></label>
              <input type="password" placeholder="비밀번호 재입력"
                value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} />
              {errors.confirmPassword && <p className={styles.error}>{errors.confirmPassword}</p>}
            </div>
          )}
        </div>

        <div className={styles.row}>
          <label className={styles.label}>제목 <span className={styles.required}>*</span></label>
          <input maxLength={100} placeholder="제목 (4자 이상)" value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })} />
          {errors.title && <p className={styles.error}>{errors.title}</p>}
        </div>

        <div className={styles.row}>
          <label className={styles.label}>내용 <span className={styles.required}>*</span></label>
          <textarea rows={10} maxLength={4000} placeholder="문의 내용을 입력하세요." value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })} />
          {errors.content && <p className={styles.error}>{errors.content}</p>}
        </div>

        <div className={styles.row}>
          <label className={styles.checkLabel}>
            <input type="checkbox" checked={form.isSecret === 'Y'}
              onChange={(e) => setForm({ ...form, isSecret: e.target.checked ? 'Y' : 'N' })} />
            🔒 비밀글로 작성 (작성자와 관리자만 확인 가능)
          </label>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn}
            onClick={() => navigate(isEdit ? `/qna/${id}` : '/qna')}>
            취소
          </button>
          <button type="submit" className={styles.submitBtn} disabled={submitting}>
            {submitting ? '저장 중...' : '저장'}
          </button>
        </div>
      </form>
    </div>
  )
}
