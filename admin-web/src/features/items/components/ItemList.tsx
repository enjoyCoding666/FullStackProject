import { ITEM_STATUS_TEXT, type Item } from '../types/item'
import styles from './ItemList.module.css'

interface ItemListProps {
  data: Item[]
  onDetail: (item: Item) => void
  /** 点击“编辑”按钮时回调，由父组件负责打开编辑弹窗 */
  onEdit: (item: Item) => void
  /** 点击“删除”按钮时回调，由父组件负责删除逻辑 */
  onDelete: (item: Item) => void
  /** 当前正在删除的记录 id，用于禁用对应按钮防止重复删除 */
  deletingId: number | null
  /** 点击状态时回调，由父组件负责切换启用/禁用 */
  onToggleStatus: (item: Item) => void
  /** 当前正在切换状态的记录 id，用于禁用对应按钮防止重复点击 */
  togglingId: number | null
}

export function ItemList({
  data,
  onDetail,
  onEdit,
  onDelete,
  deletingId,
  onToggleStatus,
  togglingId,
}: ItemListProps) {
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
          <th>状态</th>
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
              {/* 状态可点击：点击后在“启用/禁用”之间切换 */}
              <button
                type="button"
                className={
                  item.status === 'enabled' ? styles.statusEnabled : styles.statusDisabled
                }
                onClick={() => onToggleStatus(item)}
                disabled={togglingId === item.id}
                title="点击切换状态"
              >
                {ITEM_STATUS_TEXT[item.status]}
              </button>
            </td>
            <td>
              <button
                type="button"
                className={styles.detailButton}
                onClick={() => onDetail(item)}
              >
                详情
              </button>
              <button
                type="button"
                className={styles.editButton}
                onClick={() => onEdit(item)}
              >
                编辑
              </button>
              <button
                type="button"
                className={styles.deleteButton}
                onClick={() => onDelete(item)}
                disabled={deletingId === item.id}
              >
                {deletingId === item.id ? '删除中...' : '删除'}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
