import type { Item } from '../types/item'
import styles from './ItemDetail.module.css'

interface ItemDetailProps {
  item: Item
  onClose: () => void
}

export function ItemDetail({ item, onClose }: ItemDetailProps) {
  return (
    <section className={styles.panel} aria-label="详情">
      <h2 className={styles.title}>详情</h2>
      <dl className={styles.list}>
        <dt className={styles.term}>ID</dt>
        <dd className={styles.description}>{item.id}</dd>
        <dt className={styles.term}>名称</dt>
        <dd className={styles.description}>{item.name}</dd>
        <dt className={styles.term}>备注</dt>
        <dd className={styles.description}>{item.remark}</dd>
      </dl>
      <button type="button" className={styles.close} onClick={onClose}>
        关闭
      </button>
    </section>
  )
}
