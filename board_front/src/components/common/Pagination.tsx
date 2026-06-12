import styles from './Pagination.module.css'

interface Props {
  pageNum: number
  totalCount: number
  amount: number
  onChange: (page: number) => void
}

export default function Pagination({ pageNum, totalCount, amount, onChange }: Props) {
  const totalPages = Math.ceil(totalCount / amount)
  if (totalPages <= 1) return null

  const blockSize = 10
  const currentBlock = Math.ceil(pageNum / blockSize)
  const start = (currentBlock - 1) * blockSize + 1
  const end = Math.min(start + blockSize - 1, totalPages)

  return (
    <div className={styles.wrap}>
      <button
        className={styles.btn}
        disabled={pageNum === 1}
        onClick={() => onChange(pageNum - 1)}
      >
        &lt;
      </button>

      {Array.from({ length: end - start + 1 }, (_, i) => start + i).map((p) => (
        <button
          key={p}
          className={`${styles.btn} ${p === pageNum ? styles.active : ''}`}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}

      <button
        className={styles.btn}
        disabled={pageNum === totalPages}
        onClick={() => onChange(pageNum + 1)}
      >
        &gt;
      </button>
    </div>
  )
}
