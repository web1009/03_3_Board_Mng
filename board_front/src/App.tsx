import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/common/Layout'
import HomePage from './pages/HomePage'
import NoticePage from './pages/notice/NoticePage'
import NoticeDetailPage from './pages/notice/NoticeDetailPage'
import FreeBoardPage from './pages/freeboard/FreeBoardPage'
import FreeBoardDetailPage from './pages/freeboard/FreeBoardDetailPage'
import FreeBoardFormPage from './pages/freeboard/FreeBoardFormPage'
import GalleryPage from './pages/gallery/GalleryPage'
import GalleryDetailPage from './pages/gallery/GalleryDetailPage'
import GalleryFormPage from './pages/gallery/GalleryFormPage'
import QnaPage from './pages/qna/QnaPage'
import QnaDetailPage from './pages/qna/QnaDetailPage'
import QnaFormPage from './pages/qna/QnaFormPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/notice" element={<NoticePage />} />
          <Route path="/notice/:id" element={<NoticeDetailPage />} />
          <Route path="/free" element={<FreeBoardPage />} />
          <Route path="/free/:id" element={<FreeBoardDetailPage />} />
          <Route path="/free/new" element={<FreeBoardFormPage />} />
          <Route path="/free/:id/edit" element={<FreeBoardFormPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/gallery/:id" element={<GalleryDetailPage />} />
          <Route path="/gallery/new" element={<GalleryFormPage />} />
          <Route path="/gallery/:id/edit" element={<GalleryFormPage />} />
          <Route path="/qna" element={<QnaPage />} />
          <Route path="/qna/:id" element={<QnaDetailPage />} />
          <Route path="/qna/new" element={<QnaFormPage />} />
          <Route path="/qna/:id/edit" element={<QnaFormPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
