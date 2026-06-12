import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { qnaApi } from '../../api/qnaApi'
import Pagination from '../../components/common/Pagination'
import type { Qna } from '../../types/qna'
import styles from './QnaPage.module.css'

const AMOUNT = 10

interface AnswerForm {
  qnaId: number
  content: string
  submitting: boolean
}

export default function QnaPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const pageNum = Number(searchParams.get('pageNum') ?? 1)
  const keyword = searchParams.get('keyword') ?? ''
  const filter = searchParams.get('filter') ?? 'all'

  const [list, setList] = useState<Qna[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [inputKeyword, setInputKeyword] = useState(keyword)
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [answerForm, setAnswerForm] = useState<AnswerForm | null>(null)

  const fetchList = () => {
    qnaApi.getList({ keyword, pageNum, amount: AMOUNT }).then((res) => {
      setList(res.data.data.content)
      setTotalCount(res.data.data.totalCount)
    })
  }

  useEffect(() => { fetchList() }, [keyword, pageNum, filter])

  const handleExpand = async (qna: Qna) => {
    if (expandedId === qna.id) { setExpandedId(null); setAnswerForm(null); return }
    setExpandedId(qna.id)
    setAnswerForm(qna.isAnswered === 'N' ? { qnaId: qna.id, content: '', submitting: false } : null)
  }

  const handleAnswer = async () => {
    if (!answerForm || !answerForm.content.trim()) { alert('답변 내용을 입력하세요.'); return }
    setAnswerForm({ ...answerForm, submitting: true })
    try {
      await qnaApi.answer(answerForm.qnaId, answerForm.content)
      setExpandedId(null)
      setAnswerForm(null)
      fetchList()
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : '답변 등록에 실패했습니다.')
      setAnswerForm({ ...answerForm, submitting: false })
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm('문의글을 삭제하시겠습니까?')) return
    await qnaApi.delete(id)
    fetchList()
  }

  return (
    <div>
      <div className={styles.header}>
        <h2 className={styles.title}>QnA 관리</h2>
        <span className={styles.totalCount}>총 {totalCount}건</span>
      </div>

      <div className={styles.toolbar}>
        <form className={styles.searchBar} onSubmit={(e) => { e.preventDefault(); setSearchParams({ keyword: inputKeyword, pageNum: '1', filter }) }}>
          <input value={inputKeyword} onChange={(e) => setInputKeyword(e.target.value)} placeholder="제목·작성자 검색" />
          <button type="submit">검색</button>
        </form>
        <div className={styles.filterBtns}>
          {(['all', 'pending', 'answered'] as const).map((f) => (
            <button key={f} className={`${styles.filterBtn} ${filter === f ? styles.activeFilter : ''}`}
              onClick={() => setSearchParams({ keyword, pageNum: '1', filter: f })}>
              {f === 'all' ? '전체' : f === 'pending' ? '미답변' : '답변완료'}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.list}>
        {list.length === 0 && <p className={styles.empty}>문의가 없습니다.</p>}
        {list.map((q, i) => (
          <div key={q.id} className={styles.item}>
            <div className={styles.itemRow} onClick={() => handleExpand(q)}>
              <span className={styles.num}>{totalCount - (pageNum - 1) * AMOUNT - i}</span>
              <div className={styles.itemTitle}>
                {q.isSecret === 'Y' && <span className={styles.secretBadge}>🔒</span>}
                <span className={q.isSecret === 'Y' ? styles.secretText : styles.titleText} title={q.title}>
                  {q.title}
                </span>
              </div>
              <span className={styles.writer}>{q.writer}</span>
              <span className={styles.date}>{q.createdAt}</span>
              <span>
                {q.isAnswered === 'Y'
                  ? <span className={styles.answeredBadge}>답변완료</span>
                  : <span className={styles.pendingBadge}>미답변</span>}
              </span>
              <div className={styles.itemActions} onClick={(e) => e.stopPropagation()}>
                <button className={styles.deleteBtn} onClick={() => handleDelete(q.id)}>삭제</button>
              </div>
            </div>

            {expandedId === q.id && (
              <div className={styles.detail}>
                <div className={styles.qContent}>
                  <p className={styles.contentLabel}>Q. 문의 내용</p>
                  <p className={styles.contentText}>{q.content}</p>
                </div>

                {q.isAnswered === 'Y' && q.answer && (
                  <div className={styles.answerBox}>
                    <p className={styles.answerLabel}>A. 답변 <span className={styles.answerDate}>{q.answer.createdAt}</span></p>
                    <p className={styles.answerText}>{q.answer.content}</p>
                  </div>
                )}

                {q.isAnswered === 'N' && answerForm?.qnaId === q.id && (
                  <div className={styles.answerFormBox}>
                    <p className={styles.answerFormLabel}>A. 답변 작성</p>
                    <textarea
                      rows={5}
                      placeholder="답변 내용을 입력하세요."
                      value={answerForm.content}
                      onChange={(e) => setAnswerForm({ ...answerForm, content: e.target.value })}
                      className={styles.answerTextarea}
                    />
                    <div className={styles.answerFormActions}>
                      <button className={styles.answerSubmit}
                        disabled={answerForm.submitting} onClick={handleAnswer}>
                        {answerForm.submitting ? '등록 중...' : '답변 등록'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <Pagination pageNum={pageNum} totalCount={totalCount} amount={AMOUNT}
        onChange={(p) => setSearchParams({ keyword, pageNum: String(p), filter })} />
    </div>
  )
}
