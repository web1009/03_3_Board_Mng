import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { qnaApi } from '../../api/qnaApi'
import Pagination from '../../components/common/Pagination'
import type { Qna } from '../../types/qna'
import styles from './QnaPage.module.css'

const AMOUNT = 10

interface PasswordPrompt {
  qna: Qna
  input: string
  error: string
}

export default function QnaPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const pageNum = Number(searchParams.get('pageNum') ?? 1)
  const keyword = searchParams.get('keyword') ?? ''

  const [list, setList] = useState<Qna[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [inputKeyword, setInputKeyword] = useState(keyword)
  const [prompt, setPrompt] = useState<PasswordPrompt | null>(null)

  useEffect(() => {
    qnaApi.getList({ keyword, pageNum, amount: AMOUNT }).then((res) => {
      setList(res.data.data.content)
      setTotalCount(res.data.data.totalCount)
    })
  }, [keyword, pageNum])

  const handleRowClick = (qna: Qna) => {
    if (qna.isSecret === 'Y') {
      setPrompt({ qna, input: '', error: '' })
    } else {
      navigate(`/qna/${qna.id}`)
    }
  }

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt) return
    navigate(`/qna/${prompt.qna.id}`, { state: { password: prompt.input, isSecret: true } })
    setPrompt(null)
  }

  return (
    <div>
      <div className={styles.header}>
        <h2 className={styles.title}>QnA</h2>
        <button className={styles.writeBtn} onClick={() => navigate('/qna/new')}>문의하기</button>
      </div>

      <form className={styles.searchBar} onSubmit={(e) => { e.preventDefault(); setSearchParams({ keyword: inputKeyword, pageNum: '1' }) }}>
        <input value={inputKeyword} onChange={(e) => setInputKeyword(e.target.value)} placeholder="제목·작성자 검색" />
        <button type="submit">검색</button>
      </form>

      <table className={styles.table}>
        <thead>
          <tr>
            <th style={{ width: 60 }}>번호</th>
            <th>제목</th>
            <th style={{ width: 90 }}>작성자</th>
            <th style={{ width: 100 }}>날짜</th>
            <th style={{ width: 95 }}>상태</th>
          </tr>
        </thead>
        <tbody>
          {list.length === 0 ? (
            <tr><td colSpan={5} className={styles.empty}>등록된 문의가 없습니다.</td></tr>
          ) : (
            list.map((q, i) => (
              <tr key={q.id} className={styles.row} onClick={() => handleRowClick(q)}>
                <td>{totalCount - (pageNum - 1) * AMOUNT - i}</td>
                <td className={styles.titleCell}>
                  <div className={styles.titleInner}>
                    {q.isSecret === 'Y' && <span className={styles.secretIcon}>🔒</span>}
                    {q.isSecret === 'Y'
                      ? <span className={styles.secretTitle}>비밀글입니다.</span>
                      : <span className={styles.titleText} title={q.title}>{q.title}</span>}
                  </div>
                </td>
                <td>{q.writer}</td>
                <td>{q.createdAt}</td>
                <td>
                  {q.isAnswered === 'Y'
                    ? <span className={styles.answered}>답변완료</span>
                    : <span className={styles.pending}>미답변</span>}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <Pagination pageNum={pageNum} totalCount={totalCount} amount={AMOUNT} onChange={(p) => setSearchParams({ keyword, pageNum: String(p) })} />

      {prompt && (
        <div className={styles.overlay} onClick={() => setPrompt(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>🔒 비밀글</h3>
            <p className={styles.modalDesc}>비밀번호를 입력해야 확인할 수 있습니다.</p>
            <form onSubmit={handlePasswordSubmit}>
              <input
                type="password"
                className={styles.modalInput}
                placeholder="비밀번호 입력"
                value={prompt.input}
                onChange={(e) => setPrompt({ ...prompt, input: e.target.value })}
                autoFocus
              />
              {prompt.error && <p className={styles.modalError}>{prompt.error}</p>}
              <div className={styles.modalActions}>
                <button type="button" onClick={() => setPrompt(null)}>취소</button>
                <button type="submit" className={styles.modalConfirm}>확인</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
