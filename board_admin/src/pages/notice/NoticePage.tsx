import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { noticeApi } from '../../api/noticeApi'
import Pagination from '../../components/common/Pagination'
import type { Notice } from '../../types/notice'
import styles from './NoticePage.module.css'

const AMOUNT = 10

export default function NoticePage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const pageNum = Number(searchParams.get('pageNum') ?? 1)
  const keyword = searchParams.get('keyword') ?? ''

  const [list, setList] = useState<Notice[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [inputKeyword, setInputKeyword] = useState(keyword)

  const fetchList = () => {
    noticeApi.getList({ keyword, pageNum, amount: AMOUNT }).then((res) => {
      setList(res.data.data.content)
      setTotalCount(res.data.data.totalCount)
    })
  }

  useEffect(() => { fetchList() }, [keyword, pageNum])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchParams({ keyword: inputKeyword, pageNum: '1' })
  }

  const handleDelete = async (id: number) => {
    if (!confirm('삭제하시겠습니까?')) return
    await noticeApi.delete(id)
    fetchList()
  }

  return (
    <div>
      <div className={styles.header}>
        <h2 className={styles.title}>공지사항 관리</h2>
        <button className={styles.createBtn} onClick={() => navigate('/notice/new')}>
          + 새 공지 작성
        </button>
      </div>

      <form className={styles.searchBar} onSubmit={handleSearch}>
        <input
          value={inputKeyword}
          onChange={(e) => setInputKeyword(e.target.value)}
          placeholder="제목·내용·작성자 검색"
        />
        <button type="submit">검색</button>
      </form>

      <table className={styles.table}>
        <thead>
          <tr>
            <th style={{ width: 60 }}>번호</th>
            <th>제목</th>
            <th style={{ width: 80 }}>고정</th>
            <th style={{ width: 90 }}>작성자</th>
            <th style={{ width: 110 }}>날짜</th>
            <th style={{ width: 70 }}>조회</th>
            <th style={{ width: 120 }}>관리</th>
          </tr>
        </thead>
        <tbody>
          {list.length === 0 ? (
            <tr>
              <td colSpan={7} className={styles.empty}>등록된 공지사항이 없습니다.</td>
            </tr>
          ) : (
            list.map((n, i) => (
              <tr key={n.id}>
                <td>{totalCount - (pageNum - 1) * AMOUNT - i}</td>
                <td className={styles.titleCell}>
                  <div className={styles.titleInner}>
                    {n.categoryName && <span className={styles.category}>{n.categoryName}</span>}
                    <span className={styles.titleText} title={n.title}>{n.title}</span>
                  </div>
                </td>
                <td>{n.isPinned === 'Y' ? '📌' : '-'}</td>
                <td>{n.writer}</td>
                <td>{n.createdAt}</td>
                <td>{n.viewCount}</td>
                <td>
                  <div className={styles.btnGroup}>
                    <button className={styles.editBtn} onClick={() => navigate(`/notice/${n.id}/edit`)}>수정</button>
                    <button className={styles.deleteBtn} onClick={() => handleDelete(n.id)}>삭제</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <Pagination pageNum={pageNum} totalCount={totalCount} amount={AMOUNT} onChange={(p) => setSearchParams({ keyword, pageNum: String(p) })} />
    </div>
  )
}
