import styles from './ItemPagination.module.css'

interface ItemPaginationProps {
  /** 当前页码，从 1 开始 */
  page: number
  /** 每页条数 */
  pageSize: number
  /** 总记录数 */
  total: number
  /** 是否正在请求，请求期间禁用翻页按钮，避免连续点击 */
  loading: boolean
  /** 点击“上一页 / 下一页”时回调，参数为目标页码 */
  onChange: (page: number) => void
}

/**
 * 列表底部的分页条：展示总条数和当前页码，并提供“上一页 / 下一页”按钮。
 * 已在首页或末页时对应按钮置灰；翻页逻辑通过 onChange 交给父组件处理。
 */
export function ItemPagination({ page, pageSize, total, loading, onChange }: ItemPaginationProps) {
  // 至少按一页计算，避免数据为空时出现“第 1 / 0 页”
  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  // 没有数据时不展示分页条，列表组件会显示“暂无数据”
  if (total === 0) {
    return null
  }

  return (
    <nav className={styles.pagination} aria-label="分页">
      <span className={styles.total}>共 {total} 条</span>
      <button
        type="button"
        className={styles.pageButton}
        disabled={loading || page <= 1}
        onClick={() => onChange(page - 1)}
      >
        上一页
      </button>
      {/* 翻页请求期间给出反馈，此时页码已经变了但列表还是上一页的数据 */}
      <span className={styles.pageInfo}>
        {loading ? '加载中...' : `第 ${page} / ${totalPages} 页`}
      </span>
      <button
        type="button"
        className={styles.pageButton}
        disabled={loading || page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        下一页
      </button>
    </nav>
  )
}
