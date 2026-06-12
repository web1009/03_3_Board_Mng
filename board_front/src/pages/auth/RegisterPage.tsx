import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import styles from './AuthPage.module.css'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [form, setForm] = useState({ username: '', password: '', confirmPassword: '', nickname: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (Object.values(form).some((v) => !v.trim())) {
      setError('모든 항목을 입력하세요.')
      return
    }
    if (form.password !== form.confirmPassword) {
      setError('비밀번호가 일치하지 않습니다.')
      return
    }
    setLoading(true)
    setError('')
    try {
      await register(form)
      navigate('/', { replace: true })
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '회원가입에 실패했습니다.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2 className={styles.heading}>회원가입</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>아이디</label>
            <input type="text" className={styles.input} value={form.username} onChange={set('username')} placeholder="4~20자" autoFocus />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>닉네임</label>
            <input type="text" className={styles.input} value={form.nickname} onChange={set('nickname')} placeholder="2~20자" />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>비밀번호</label>
            <input type="password" className={styles.input} value={form.password} onChange={set('password')} placeholder="6~30자" />
          </div>
          <div className={styles.field}>
            <label className={styles.label}>비밀번호 확인</label>
            <input type="password" className={styles.input} value={form.confirmPassword} onChange={set('confirmPassword')} placeholder="비밀번호 재입력" />
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={styles.btn} disabled={loading}>
            {loading ? '처리 중...' : '가입하기'}
          </button>
        </form>
        <p className={styles.link}>
          이미 계정이 있으신가요? <Link to="/login">로그인</Link>
        </p>
      </div>
    </div>
  )
}
