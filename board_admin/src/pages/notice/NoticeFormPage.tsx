import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { noticeApi } from '../../api/noticeApi'
import type { Category } from '../../types/notice'
import styles from './NoticeFormPage.module.css'

export default function NoticeFormPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [categories, setCategories] = useState<Category[]>([])
  const [form, setForm] = useState({
    categoryId: 0,
    title: '',
    content: '',
    isPinned: 'N',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    noticeApi.getCategories().then((res) => {
      const cats = res.data.data
      setCategories(cats)
      if (!isEdit && cats.length > 0) {
        setForm((f) => ({ ...f, categoryId: cats[0].id }))
      }
    })
  }, [isEdit])

  useEffect(() => {
    if (!isEdit || !id) return
    noticeApi.getDetail(Number(id)).then((res) => {
      const n = res.data.data
      setForm({
        categoryId: n.categoryId ?? 0,
        title: n.title,
        content: n.content,
        isPinned: n.isPinned,
      })
    })
  }, [id, isEdit])

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.categoryId) e.categoryId = '카테고리를 선택하세요.'
    if (!form.title.trim()) e.title = '제목을 입력하세요.'
    if (!form.content.trim()) e.content = '내용을 입력하세요.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      if (isEdit && id) {
        await noticeApi.update(Number(id), form)
      } else {
        await noticeApi.create(form)
      }
      navigate('/notice')
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : '저장에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.wrap}>
      <h2 className={styles.title}>{isEdit ? '공지사항 수정' : '공지사항 작성'}</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <label className={styles.label}>카테고리 <span className={styles.required}>*</span></label>
          <select
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: Number(e.target.value) })}
          >
            <option value={0} disabled>카테고리 선택</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          {errors.categoryId && <p className={styles.error}>{errors.categoryId}</p>}
        </div>

        <div className={styles.row}>
          <label className={styles.label}>제목 <span className={styles.required}>*</span></label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            maxLength={100}
            placeholder="제목 입력"
          />
          {errors.title && <p className={styles.error}>{errors.title}</p>}
        </div>

        <div className={styles.row}>
          <label className={styles.checkLabel}>
            <input
              type="checkbox"
              checked={form.isPinned === 'Y'}
              onChange={(e) => setForm({ ...form, isPinned: e.target.checked ? 'Y' : 'N' })}
            />
            상단 고정
          </label>
        </div>

        <div className={styles.row}>
          <label className={styles.label}>내용 <span className={styles.required}>*</span></label>
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            maxLength={4000}
            rows={14}
            placeholder="내용 입력"
          />
          {errors.content && <p className={styles.error}>{errors.content}</p>}
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn} onClick={() => navigate('/notice')}>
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
