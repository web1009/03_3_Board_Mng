import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { galleryApi } from '../../api/galleryApi'
import type { Gallery } from '../../types/gallery'
import styles from './GalleryFormPage.module.css'

interface Category { id: number; name: string }

const MAX_IMAGES = 20
const MAX_SIZE_MB = 1
const ALLOWED_EXT = ['jpg', 'jpeg', 'gif', 'png']

const imgUrl = (storedName: string) => `/api/files/gallery/${storedName}`

export default function GalleryFormPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const isEdit = Boolean(id)

  const [categories, setCategories] = useState<Category[]>([])
  const [existingGallery, setExistingGallery] = useState<Gallery | null>(null)
  const [form, setForm] = useState({
    categoryId: '',
    writer: '',
    password: '',
    confirmPassword: '',
    title: '',
    content: '',
  })
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    galleryApi.getCategories().then((res) => {
      const cats = res.data.data
      setCategories(cats)
      if (!isEdit && cats.length > 0) setForm((f) => ({ ...f, categoryId: String(cats[0].id) }))
    })
  }, [isEdit])

  useEffect(() => {
    if (!isEdit || !id) return
    galleryApi.getDetail(Number(id)).then((res) => {
      const g = res.data.data
      setExistingGallery(g)
      setForm({
        categoryId: String(g.categoryId ?? ''),
        writer: g.writer,
        password: '',
        confirmPassword: '',
        title: g.title,
        content: g.content,
      })
    })
  }, [id, isEdit])

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? [])
    const fileErrors: string[] = []
    const valid = picked.filter((f) => {
      const ext = f.name.split('.').pop()?.toLowerCase() ?? ''
      if (!ALLOWED_EXT.includes(ext)) { fileErrors.push(`${f.name}: 이미지 파일만 가능합니다`); return false }
      if (f.size > MAX_SIZE_MB * 1024 * 1024) { fileErrors.push(`${f.name}: 1MB 초과`); return false }
      return true
    })
    const total = selectedFiles.length + valid.length
    if (total > MAX_IMAGES) { alert(`이미지는 최대 ${MAX_IMAGES}개까지 가능합니다.`); return }
    if (fileErrors.length) alert(fileErrors.join('\n'))

    const newPreviews = valid.map((f) => URL.createObjectURL(f))
    setSelectedFiles((prev) => [...prev, ...valid])
    setPreviews((prev) => [...prev, ...newPreviews])
    e.target.value = ''
  }

  const removeFile = (index: number) => {
    URL.revokeObjectURL(previews[index])
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
    setPreviews((prev) => prev.filter((_, i) => i !== index))
  }

  const validate = (): boolean => {
    const e: Record<string, string> = {}
    if (!form.categoryId) e.categoryId = '카테고리를 선택하세요.'
    if (!isEdit && !form.writer.trim()) e.writer = '작성자를 입력하세요.'
    if (!form.password) e.password = '비밀번호를 입력하세요.'
    if (!isEdit && form.password !== form.confirmPassword) e.confirmPassword = '비밀번호가 일치하지 않습니다.'
    if (!form.title.trim() || form.title.length < 4) e.title = '제목은 4자 이상 입력하세요.'
    if (!form.content.trim() || form.content.length < 4) e.content = '내용은 4자 이상 입력하세요.'
    if (!isEdit && selectedFiles.length === 0) e.images = '이미지를 1장 이상 선택하세요.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)

    const data = new FormData()
    data.append('categoryId', form.categoryId)
    data.append('title', form.title)
    data.append('content', form.content)
    data.append('password', form.password)
    if (!isEdit) {
      data.append('writer', form.writer)
      data.append('confirmPassword', form.confirmPassword)
    }
    selectedFiles.forEach((f) => data.append('images', f))

    try {
      if (isEdit && id) {
        await galleryApi.update(Number(id), data)
        navigate(`/gallery/${id}`)
      } else {
        await galleryApi.create(data)
        navigate('/gallery')
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : '저장에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.wrap}>
      <h2 className={styles.title}>{isEdit ? '갤러리 수정' : '갤러리 등록'}</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.row}>
          <label className={styles.label}>카테고리 <span className={styles.required}>*</span></label>
          <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
            <option value="" disabled>카테고리 선택</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          {errors.categoryId && <p className={styles.error}>{errors.categoryId}</p>}
        </div>

        {!isEdit && (
          <div className={styles.twoCol}>
            <div className={styles.row}>
              <label className={styles.label}>작성자 <span className={styles.required}>*</span></label>
              <input maxLength={10} placeholder="닉네임" value={form.writer}
                onChange={(e) => setForm({ ...form, writer: e.target.value })} />
              {errors.writer && <p className={styles.error}>{errors.writer}</p>}
            </div>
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
          <textarea rows={6} maxLength={4000} placeholder="내용 (4자 이상)" value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })} />
          {errors.content && <p className={styles.error}>{errors.content}</p>}
        </div>

        <div className={styles.row}>
          <label className={styles.label}>
            이미지 {!isEdit && <span className={styles.required}>*</span>}
          </label>
          <p className={styles.hint}>jpg, gif, png · 최대 1MB · {MAX_IMAGES}장 이하 (첫 번째 이미지가 썸네일)</p>

          {isEdit && existingGallery && existingGallery.images.length > 0 && (
            <div className={styles.existingSection}>
              <p className={styles.existingLabel}>
                현재 이미지 {existingGallery.images.length}장
                {selectedFiles.length > 0 && ' → 새 이미지로 교체됩니다'}
              </p>
              <div className={styles.existingGrid}>
                {existingGallery.images.map((img, i) => (
                  <div key={img.id} className={styles.existingThumb}>
                    <img src={imgUrl(img.storedName)} alt={img.originalName} />
                    {i === 0 && <span className={styles.thumbLabel}>썸네일</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={styles.uploadArea}>
            <button type="button" className={styles.fileBtn} onClick={() => fileRef.current?.click()}>
              이미지 선택
            </button>
            <span className={styles.fileCount}>{selectedFiles.length} / {MAX_IMAGES}</span>
            <input ref={fileRef} type="file" multiple accept=".jpg,.jpeg,.gif,.png" hidden onChange={handleFiles} />
          </div>
          {errors.images && <p className={styles.error}>{errors.images}</p>}

          {previews.length > 0 && (
            <div className={styles.previewGrid}>
              {previews.map((url, i) => (
                <div key={i} className={styles.previewItem}>
                  <img src={url} alt={selectedFiles[i].name} />
                  {i === 0 && <span className={styles.thumbLabel}>썸네일</span>}
                  <button type="button" className={styles.removeImg} onClick={() => removeFile(i)}>✕</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn} onClick={() => navigate(isEdit ? `/gallery/${id}` : '/gallery')}>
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
