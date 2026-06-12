import { Navigate, Outlet, Routes, Route } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import AdminLayout from './components/common/AdminLayout'
import LoginPage from './pages/auth/LoginPage'
import DashboardPage from './pages/DashboardPage'
import NoticePage from './pages/notice/NoticePage'
import NoticeFormPage from './pages/notice/NoticeFormPage'
import FreeBoardPage from './pages/freeboard/FreeBoardPage'
import GalleryPage from './pages/gallery/GalleryPage'
import QnaPage from './pages/qna/QnaPage'

function ProtectedRoute() {
  const { admin, loading } = useAuth()
  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: '#64748b' }}>로딩 중...</div>
  return admin ? <Outlet /> : <Navigate to="/login" replace />
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/notice" element={<NoticePage />} />
            <Route path="/notice/new" element={<NoticeFormPage />} />
            <Route path="/notice/:id/edit" element={<NoticeFormPage />} />
            <Route path="/free" element={<FreeBoardPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/qna" element={<QnaPage />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
