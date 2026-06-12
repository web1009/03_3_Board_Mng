import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { galleryApi } from '../../api/galleryApi'
import Pagination from '../../components/common/Pagination'
import type { Gallery } from '../../types/gallery'
import styles from './GalleryPage.module.css'

const AMOUNT = 10
const imgUrl = (storedName: string) => `/api/files/gallery/${storedName}`

export default function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const pageNum = Number(searchParams.get('pageNum') ?? 1)
  const keyword = searchParams.get('keyword') ?? ''

  const [list, setList] = useState<Gallery[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [inputKeyword, setInputKeyword] = useState(keyword)

  const fetchList = () => {
    galleryApi.getList({ keyword, pageNum, amount: AMOUNT }).then((res) => {
      setList(res.data.data.content)
      setTotalCount(res.data.data.totalCount)
    })
  }

  useEffect(() => { fetchList() }, [keyword, pageNum])

  const handleDelete = async (id: number) => {
    if (!confirm('갤러리 게시글을 삭제하시겠습니까?')) return
    await galleryApi.delete(id)
    fetchList()
  }

  return (
    <div>
      <div className={styles.header}>
        <h2 className={styles.title}>갤러리 관리</h2>
        <span className={styles.totalCount}>총 {totalCount}건</span>
      </div>

      <form className={styles.searchBar} onSubmit={(e) => { e.preventDefault(); setSearchParams({ keyword: inputKeyword, pageNum: '1' }) }}>
        <input value={inputKeyword} onChange={(e) => setInputKeyword(e.target.value)} placeholder="제목·작성자 검색" />
        <button type="submit">검색</button>
      </form>

      <table className={styles.table}>
        <thead>
          <tr>
            <th style={{ width: 60 }}>썸네일</th>
            <th>제목</th>
            <th style={{ width: 90 }}>작성자</th>
            <th style={{ width: 110 }}>날짜</th>
            <th style={{ width: 60 }}>조회</th>
            <th style={{ width: 60 }}>이미지</th>
            <th style={{ width: 80 }}>관리</th>
          </tr>
        </thead>
        <tbody>
          {list.length === 0 ? (
            <tr><td colSpan={7} className={styles.empty}>게시글이 없습니다.</td></tr>
          ) : (
            list.map((g) => (
              <tr key={g.id}>
                <td>
                  {g.thumbnail ? (
                    <img src={imgUrl(g.thumbnail.storedName)} alt={g.title} className={styles.thumb} />
                  ) : (
                    <div className={styles.noThumb}>없음</div>
                  )}
                </td>
                <td className={styles.titleCell}>
                  <div className={styles.titleInner}>
                    {g.categoryName && <span className={styles.category}>{g.categoryName}</span>}
                    <span className={styles.titleText} title={g.title}>{g.title}</span>
                  </div>
                </td>
                <td>{g.writer}</td>
                <td>{g.createdAt}</td>
                <td>{g.viewCount}</td>
                <td>{g.images.length}장</td>
                <td>
                  <button className={styles.deleteBtn} onClick={() => handleDelete(g.id)}>삭제</button>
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
