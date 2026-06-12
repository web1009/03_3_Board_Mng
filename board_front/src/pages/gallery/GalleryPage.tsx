import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { galleryApi } from '../../api/galleryApi'
import Pagination from '../../components/common/Pagination'
import type { Gallery } from '../../types/gallery'
import styles from './GalleryPage.module.css'

const AMOUNT = 12

const imgUrl = (storedName: string) => `/api/files/gallery/${storedName}`

export default function GalleryPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const pageNum = Number(searchParams.get('pageNum') ?? 1)
  const keyword = searchParams.get('keyword') ?? ''

  const [list, setList] = useState<Gallery[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [inputKeyword, setInputKeyword] = useState(keyword)

  useEffect(() => {
    galleryApi.getList({ keyword, pageNum, amount: AMOUNT }).then((res) => {
      setList(res.data.data.content)
      setTotalCount(res.data.data.totalCount)
    })
  }, [keyword, pageNum])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchParams({ keyword: inputKeyword, pageNum: '1' })
  }

  return (
    <div>
      <div className={styles.header}>
        <h2 className={styles.title}>갤러리</h2>
        <button className={styles.writeBtn} onClick={() => navigate('/gallery/new')}>
          사진 올리기
        </button>
      </div>

      <form className={styles.searchBar} onSubmit={handleSearch}>
        <input
          value={inputKeyword}
          onChange={(e) => setInputKeyword(e.target.value)}
          placeholder="제목·작성자 검색"
        />
        <button type="submit">검색</button>
      </form>

      {list.length === 0 ? (
        <p className={styles.empty}>등록된 게시글이 없습니다.</p>
      ) : (
        <div className={styles.grid}>
          {list.map((g) => (
            <div key={g.id} className={styles.card} onClick={() => navigate(`/gallery/${g.id}`)}>
              <div className={styles.thumb}>
                {g.thumbnail ? (
                  <img src={imgUrl(g.thumbnail.storedName)} alt={g.title} loading="lazy" />
                ) : (
                  <div className={styles.noImage}>이미지 없음</div>
                )}
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardTitle}>{g.title}</p>
                <div className={styles.cardMeta}>
                  <span>{g.writer}</span>
                  <span>{g.createdAt}</span>
                </div>
                <div className={styles.cardStats}>
                  {g.categoryName && <span className={styles.category}>{g.categoryName}</span>}
                  <span className={styles.imgCount}>🖼 {g.images.length}</span>
                  <span>조회 {g.viewCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Pagination
        pageNum={pageNum}
        totalCount={totalCount}
        amount={AMOUNT}
        onChange={(p) => setSearchParams({ keyword, pageNum: String(p) })}
      />
    </div>
  )
}
