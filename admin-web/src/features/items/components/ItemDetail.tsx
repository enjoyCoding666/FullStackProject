import { ITEM_STATUS_TEXT, type Item } from '../types/item'
import styles from './ItemDetail.module.css'

interface ItemDetailProps {
  item: Item
  onClose: () => void
}

/**
 * 把接口返回的 ISO 时间（2026-12-20T10:30:00）格式化成更易读的 2026-12-20 10:30:00。
 * 直接按字符串处理而不经过 Date：后端存的是不带时区的服务器本地时间，
 * 转成 Date 再格式化反而可能因为时区不同出现偏差。
 */
function formatDateTime(value: string): string {
  return value.replace('T', ' ')
}

export function ItemDetail({ item, onClose }: ItemDetailProps) {
  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="详情">
      <section className={styles.panel}>
        <h2 className={styles.title}>详情</h2>
        <dl className={styles.list}>
          <dt className={styles.term}>ID</dt>
          <dd className={styles.description}>{item.id}</dd>
          <dt className={styles.term}>名称</dt>
          <dd className={styles.description}>{item.name}</dd>
          <dt className={styles.term}>备注</dt>
          <dd className={styles.description}>{item.remark}</dd>
          <dt className={styles.term}>状态</dt>
          <dd className={styles.description}>{ITEM_STATUS_TEXT[item.status]}</dd>
          <dt className={styles.term}>创建时间</dt>
          <dd className={styles.description}>{formatDateTime(item.createTime)}</dd>
          <dt className={styles.term}>更新时间</dt>
          <dd className={styles.description}>{formatDateTime(item.updateTime)}</dd>
        </dl>
        <button type="button" className={styles.close} onClick={onClose}>
          关闭
        </button>
      </section>
    </div>
  )
}
