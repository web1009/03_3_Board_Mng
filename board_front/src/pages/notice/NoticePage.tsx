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

  const [pinned, setPinned] = useState<Notice[]>([])
  const [list, setList] = useState<Notice[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [inputKeyword, setInputKeyword] = useState(keyword)

  useEffect(() => {
    noticeApi.getPinned().then((res) => setPinned(res.data.data))
  }, [])

  useEffect(() => {
    noticeApi
      .getList({ keyword, pageNum, amount: AMOUNT })
      .then((res) => {
        setList(res.data.data.content)
        setTotalCount(res.data.data.totalCount)
      })
  }, [keyword, pageNum])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchParams({ keyword: inputKeyword, pageNum: '1' })
  }

  const handlePage = (page: number) => {
    setSearchParams({ keyword, pageNum: String(page) })
  }

  return (
    <div>
      <h2 className={styles.title}>공지사항</h2>

      {pinned.length > 0 && (
        <table className={styles.table}>
          <thead>
            <tr>
              <th style={{ width: 60 }}>구분</th>
              <th>제목</th>
              <th style={{ width: 100 }}>작성자</th>
              <th style={{ width: 100 }}>날짜</th>
              <th style={{ width: 70 }}>조회</th>
            </tr>
          </thead>
          <tbody>
            {pinned.map((n) => (
              <tr key={`pin-${n.id}`} className={styles.pinRow} onClick={() => navigate(`/notice/${n.id}`)}>
                <td className={styles.pinBadge}>📌 고정</td>
                <td className={styles.titleCell}>
                  <div className={styles.titleInner}>
                    {n.categoryName && <span className={styles.category}>{n.categoryName}</span>}
                    <span className={styles.titleText} title={n.title}>{n.title}</span>
                  </div>
                </td>
                <td>{n.writer}</td>
                <td>{n.createdAt}</td>
                <td>{n.viewCount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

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
            <th style={{ width: 100 }}>작성자</th>
            <th style={{ width: 100 }}>날짜</th>
            <th style={{ width: 70 }}>조회</th>
          </tr>
        </thead>
        <tbody>
          {list.length === 0 ? (
            <tr>
              <td colSpan={5} className={styles.empty}>등록된 공지사항이 없습니다.</td>
            </tr>
          ) : (
            list.map((n, i) => (
              <tr key={n.id} className={styles.row} onClick={() => navigate(`/notice/${n.id}`)}>
                <td>{totalCount - (pageNum - 1) * AMOUNT - i}</td>
                <td className={styles.titleCell}>
                  <div className={styles.titleInner}>
                    {n.categoryName && <span className={styles.category}>{n.categoryName}</span>}
                    <span className={styles.titleText} title={n.title}>{n.title}</span>
                  </div>
                </td>
                <td>{n.writer}</td>
                <td>{n.createdAt}</td>
                <td>{n.viewCount}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <Pagination pageNum={pageNum} totalCount={totalCount} amount={AMOUNT} onChange={handlePage} />
    </div>
  )
}
