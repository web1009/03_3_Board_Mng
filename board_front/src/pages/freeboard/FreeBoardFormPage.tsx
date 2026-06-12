import { useNavigate, useParams } from 'react-router-dom'
import { useFreeBoardForm, MAX_FILES } from './useFreeBoardForm'
import styles from './FreeBoardFormPage.module.css'

export default function FreeBoardFormPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const {
    isEdit,
    categories,
    existingFiles,
    form,
    setForm,
    selectedFiles,
    errors,
    submitting,
    fileRef,
    handleFiles,
    removeFile,
    handleSubmit,
  } = useFreeBoardForm(id)

  return (
    <div className={styles.wrap}>
      <h2 className={styles.title}>{isEdit ? '게시글 수정' : '게시글 작성'}</h2>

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
          <textarea rows={12} maxLength={4000} placeholder="내용 (4자 이상)" value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })} />
          {errors.content && <p className={styles.error}>{errors.content}</p>}
        </div>

        <div className={styles.row}>
          <label className={styles.label}>첨부파일</label>
          <p className={styles.fileHint}>jpg, gif, png, zip · 최대 2MB · {MAX_FILES}개 이하</p>

          {isEdit && existingFiles && existingFiles.length > 0 && (
            <div className={styles.existingFiles}>
              <span className={styles.existingLabel}>기존 파일:</span>
              {existingFiles.map((file) => <span key={file.id} className={styles.existingFile}>{file.originalName}</span>)}
            </div>
          )}

          <div className={styles.fileArea}>
            <button type="button" className={styles.fileBtn} onClick={() => fileRef.current?.click()}>
              파일 선택
            </button>
            <input ref={fileRef} type="file" multiple accept=".jpg,.jpeg,.gif,.png,.zip" hidden onChange={handleFiles} />
          </div>

          {selectedFiles.length > 0 && (
            <ul className={styles.fileList}>
              {selectedFiles.map((file, i) => (
                <li key={i} className={styles.fileItem}>
                  <span>{file.name}</span>
                  <span className={styles.fileSize}>({(file.size / 1024).toFixed(1)} KB)</span>
                  <button type="button" className={styles.removeFile} onClick={() => removeFile(i)}>✕</button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn} onClick={() => navigate(isEdit ? `/free/${id}` : '/free')}>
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
