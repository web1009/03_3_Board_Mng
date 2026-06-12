import { Outlet, NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import styles from './AdminLayout.module.css'

export default function AdminLayout() {
  const { admin, logout } = useAuth()

  return (
    <div className={styles.wrapper}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>Board Admin</div>
        <nav className={styles.nav}>
          <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : ''}>대시보드</NavLink>
          <NavLink to="/notice" className={({ isActive }) => isActive ? styles.active : ''}>공지사항</NavLink>
          <NavLink to="/free" className={({ isActive }) => isActive ? styles.active : ''}>자유게시판</NavLink>
          <NavLink to="/gallery" className={({ isActive }) => isActive ? styles.active : ''}>갤러리</NavLink>
          <NavLink to="/qna" className={({ isActive }) => isActive ? styles.active : ''}>QnA</NavLink>
        </nav>
      </aside>
      <div className={styles.body}>
        <header className={styles.header}>
          <span className={styles.title}>관리자</span>
          <div className={styles.headerRight}>
            <span className={styles.adminName}>{admin?.username}</span>
            <button className={styles.logoutBtn} onClick={logout}>로그아웃</button>
          </div>
        </header>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
