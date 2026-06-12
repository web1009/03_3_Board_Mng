import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { freeBoardApi } from '../../api/freeBoardApi'
import Pagination from '../../components/common/Pagination'
import type { FreeBoard } from '../../types/freeboard'
import styles from './FreeBoardPage.module.css'

const AMOUNT = 10

export default function FreeBoardPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const pageNum = Number(searchParams.get('pageNum') ?? 1)
  const keyword = searchParams.get('keyword') ?? ''

  const [list, setList] = useState<FreeBoard[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [inputKeyword, setInputKeyword] = useState(keyword)

  const fetchList = () => {
    freeBoardApi.getList({ keyword, pageNum, amount: AMOUNT }).then((res) => {
      setList(res.data.data.content)
      setTotalCount(res.data.data.totalCount)
    })
  }

  useEffect(() => { fetchList() }, [keyword, pageNum])

  const handleDelete = async (id: number) => {
    if (!confirm('게시글을 삭제하시겠습니까?')) return
    await freeBoardApi.delete(id)
    fetchList()
  }

  return (
    <div>
      <div className={styles.header}>
        <h2 className={styles.title}>자유게시판 관리</h2>
        <span className={styles.totalCount}>총 {totalCount}건</span>
      </div>

      <form className={styles.searchBar} onSubmit={(e) => { e.preventDefault(); setSearchParams({ keyword: inputKeyword, pageNum: '1' }) }}>
        <input value={inputKeyword} onChange={(e) => setInputKeyword(e.target.value)} placeholder="제목·내용·작성자 검색" />
        <button type="submit">검색</button>
      </form>

      <table className={styles.table}>
        <thead>
          <tr>
            <th style={{ width: 60 }}>번호</th>
            <th>제목</th>
            <th style={{ width: 90 }}>작성자</th>
            <th style={{ width: 110 }}>날짜</th>
            <th style={{ width: 60 }}>조회</th>
            <th style={{ width: 60 }}>댓글</th>
            <th style={{ width: 80 }}>관리</th>
          </tr>
        </thead>
        <tbody>
          {list.length === 0 ? (
            <tr><td colSpan={7} className={styles.empty}>게시글이 없습니다.</td></tr>
          ) : (
            list.map((b, i) => (
              <tr key={b.id}>
                <td>{totalCount - (pageNum - 1) * AMOUNT - i}</td>
                <td className={styles.titleCell}>
                  <div className={styles.titleInner}>
                    {b.categoryName && <span className={styles.category}>{b.categoryName}</span>}
                    <span className={styles.titleText} title={b.title}>{b.title}</span>
                    {b.files && b.files.length > 0 && <span>📎</span>}
                  </div>
                </td>
                <td>{b.writer}</td>
                <td>{b.createdAt}</td>
                <td>{b.viewCount}</td>
                <td>{b.commentCount}</td>
                <td>
                  <button className={styles.deleteBtn} onClick={() => handleDelete(b.id)}>삭제</button>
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
