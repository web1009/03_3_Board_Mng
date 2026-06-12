import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { freeBoardApi } from '../../api/freeBoardApi'
import Pagination from '../../components/common/Pagination'
import type { FreeBoard } from '../../types/freeboard'
import styles from './FreeBoardPage.module.css'

const AMOUNT = 10

export default function FreeBoardPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const pageNum = Number(searchParams.get('pageNum') ?? 1)
  const keyword = searchParams.get('keyword') ?? ''

  const [list, setList] = useState<FreeBoard[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [inputKeyword, setInputKeyword] = useState(keyword)

  useEffect(() => {
    freeBoardApi.getList({ keyword, pageNum, amount: AMOUNT }).then((res) => {
      setList(res.data.data.content)
      setTotalCount(res.data.data.totalCount)
    }).catch((err) => {
      console.error('[FreeBoardPage] getList 실패:', err)
    })
  }, [keyword, pageNum])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchParams({ keyword: inputKeyword, pageNum: '1' })
  }

  return (
    <div>
      <div className={styles.header}>
        <h2 className={styles.title}>자유게시판</h2>
        <button className={styles.writeBtn} onClick={() => navigate('/free/new')}>
          글쓰기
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
            <th style={{ width: 90 }}>작성자</th>
            <th style={{ width: 100 }}>날짜</th>
            <th style={{ width: 60 }}>조회</th>
            <th style={{ width: 60 }}>댓글</th>
          </tr>
        </thead>
        <tbody>
          {list.length === 0 ? (
            <tr><td colSpan={6} className={styles.empty}>게시글이 없습니다.</td></tr>
          ) : (
            list.map((b, i) => (
              <tr key={b.id} className={styles.row} onClick={() => navigate(`/free/${b.id}`)}>
                <td>{totalCount - (pageNum - 1) * AMOUNT - i}</td>
                <td className={styles.titleCell}>
                  <div className={styles.titleInner}>
                    {b.categoryName && <span className={styles.category}>{b.categoryName}</span>}
                    <span className={styles.titleText} title={b.title}>{b.title}</span>
                    {b.files && b.files.length > 0 && <span className={styles.fileIcon}>📎</span>}
                  </div>
                </td>
                <td>{b.writer}</td>
                <td>{b.createdAt}</td>
                <td>{b.viewCount}</td>
                <td>{b.commentCount > 0 ? <span className={styles.commentCount}>{b.commentCount}</span> : 0}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <Pagination pageNum={pageNum} totalCount={totalCount} amount={AMOUNT} onChange={(p) => setSearchParams({ keyword, pageNum: String(p) })} />
    </div>
  )
}
