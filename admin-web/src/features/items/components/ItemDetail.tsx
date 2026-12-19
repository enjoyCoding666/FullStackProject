import { ITEM_STATUS_TEXT, type Item } from '../types/item'
import styles from './ItemDetail.module.css'

interface ItemDetailProps {
  item: Item
  onClose: () => void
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
        </dl>
        <button type="button" className={styles.close} onClick={onClose}>
          关闭
        </button>
      </section>
    </div>
  )
}
