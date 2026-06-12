import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import styles from './Layout.module.css'

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <nav className={styles.nav}>
          <NavLink to="/" className={styles.logo}>Board</NavLink>
          <div className={styles.authArea}>
            {user ? (
              <>
                <span className={styles.nickname}>{user.nickname}</span>
                <button className={styles.authBtn} onClick={handleLogout}>로그아웃</button>
              </>
            ) : (
              <>
                <Link to="/login" className={styles.authBtn}>로그인</Link>
                <Link to="/register" className={`${styles.authBtn} ${styles.registerBtn}`}>회원가입</Link>
              </>
            )}
          </div>
        </nav>
      </header>
      <div className={styles.tabBar}>
        <div className={styles.tabInner}>
          <NavLink to="/notice" className={({ isActive }) => isActive ? styles.tabActive : styles.tab}>공지사항</NavLink>
          <NavLink to="/free" className={({ isActive }) => isActive ? styles.tabActive : styles.tab}>자유게시판</NavLink>
          <NavLink to="/gallery" className={({ isActive }) => isActive ? styles.tabActive : styles.tab}>갤러리</NavLink>
          <NavLink to="/qna" className={({ isActive }) => isActive ? styles.tabActive : styles.tab}>QnA</NavLink>
        </div>
      </div>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <p>© 2026 Board</p>
      </footer>
    </div>
  )
}
