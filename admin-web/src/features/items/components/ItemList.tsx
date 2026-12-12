import type { Item } from '../types/item'
import styles from './ItemList.module.css'

interface ItemListProps {
  data: Item[]
  onDetail: (item: Item) => void
}

export function ItemList({ data, onDetail }: ItemListProps) {
  if (data.length === 0) {
    return <p className={styles.empty}>暂无数据</p>
  }

  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>ID</th>
          <th>名称</th>
          <th>备注</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.remark}</td>
            <td>
              <button
                type="button"
                className={styles.detailButton}
                onClick={() => onDetail(item)}
              >
                详情
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
