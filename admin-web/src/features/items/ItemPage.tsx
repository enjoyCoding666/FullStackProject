import { useEffect, useState } from 'react'
import { createItem, deleteItem, getItemList, updateItem } from './api/itemApi'
import { ItemDetail } from './components/ItemDetail'
import { ItemFormDialog } from './components/ItemFormDialog'
import { ItemList } from './components/ItemList'
import type { Item } from './types/item'
import styles from './ItemPage.module.css'

export function ItemPage() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)
  // 当前正在编辑的数据项：非空时渲染编辑弹窗
  const [editingItem, setEditingItem] = useState<Item | null>(null)
  // 是否展示新增弹窗
  const [creating, setCreating] = useState(false)
  // 当前正在删除的记录 id：用于禁用按钮防止重复删除
  const [deletingId, setDeletingId] = useState<number | null>(null)
  // 当前正在切换状态的记录 id：用于禁用按钮防止重复点击
  const [togglingId, setTogglingId] = useState<number | null>(null)
  // 删除 / 切换状态等操作失败时的提示
  const [actionError, setActionError] = useState<string | null>(null)

  useEffect(() => {
    // ignore 用于在组件卸载后阻止继续更新状态，避免内存泄漏警告
    let ignore = false

    async function load() {
      try {
        const data = await getItemList()
        if (!ignore) {
          setItems(data)
        }
      } catch {
        if (!ignore) {
          setError('加载数据失败，请稍后重试')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      ignore = true
    }
  }, [])

  if (loading) {
    return <p className={styles.status}>加载中...</p>
  }

  if (error) {
    return <p className={styles.statusError}>{error}</p>
  }

  /**
   * 新增保存成功：把接口返回的最新数据追加到列表末尾，并关闭新增弹窗。
   */
  const handleItemCreated = (created: Item) => {
    setItems((prevItems) => [...prevItems, created])
    setCreating(false)
  }

  /**
   * 编辑保存成功：用接口返回的最新数据同步更新列表；
   * 若详情面板展示的正是这条数据，也一并刷新，避免展示过期内容；
   * 最后关闭编辑弹窗。
   */
  const handleItemUpdated = (updated: Item) => {
    setItems((prevItems) =>
      prevItems.map((item) => (item.id === updated.id ? updated : item))
    )
    setSelectedItem((prevItem) =>
      prevItem && prevItem.id === updated.id ? updated : prevItem
    )
    setEditingItem(null)
  }

  /**
   * 删除数据项：删除是不可逆操作，先弹确认框；
   * 确认后调用接口，成功后从列表移除，若详情面板展示的正是这条数据也一并关闭。
   */
  const handleDelete = async (item: Item) => {
    const confirmed = window.confirm(`确定要删除「${item.name}」吗？`)
    if (!confirmed) {
      return
    }

    setActionError(null)
    setDeletingId(item.id)
    try {
      await deleteItem(item.id)
      setItems((prevItems) => prevItems.filter((prev) => prev.id !== item.id))
      setSelectedItem((prevItem) =>
        prevItem && prevItem.id === item.id ? null : prevItem
      )
    } catch {
      setActionError('删除失败，请稍后重试')
    } finally {
      setDeletingId(null)
    }
  }

  /**
   * 切换状态：点击「启用」切换为「禁用」，点击「禁用」切换为「启用」。
   * 通过 updateItem 只改动 status 字段，成功后同步更新列表和详情面板。
   */
  const handleToggleStatus = async (item: Item) => {
    const nextStatus = item.status === 'enabled' ? 'disabled' : 'enabled'

    setActionError(null)
    setTogglingId(item.id)
    try {
      const updated = await updateItem(item.id, {
        name: item.name,
        remark: item.remark,
        status: nextStatus,
      })
      setItems((prevItems) =>
        prevItems.map((prev) => (prev.id === updated.id ? updated : prev))
      )
      setSelectedItem((prevItem) =>
        prevItem && prevItem.id === updated.id ? updated : prevItem
      )
    } catch {
      setActionError('状态更新失败，请稍后重试')
    } finally {
      setTogglingId(null)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.addButton}
          onClick={() => setCreating(true)}
        >
          新增
        </button>
      </div>
      {/* 删除失败时给出提示 */}
      {actionError && <p className={styles.statusError}>{actionError}</p>}
      <ItemList
        data={items}
        onDetail={(item) => setSelectedItem(item)}
        onEdit={(item) => setEditingItem(item)}
        onDelete={handleDelete}
        deletingId={deletingId}
        onToggleStatus={handleToggleStatus}
        togglingId={togglingId}
      />
      {selectedItem && (
        <ItemDetail item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
      {editingItem && (
        <ItemFormDialog
          title="编辑数据项"
          initialValue={{
            name: editingItem.name,
            remark: editingItem.remark,
            status: editingItem.status,
          }}
          onSubmit={(draft) => updateItem(editingItem.id, draft)}
          onSaved={handleItemUpdated}
          onClose={() => setEditingItem(null)}
        />
      )}
      {creating && (
        <ItemFormDialog
          title="新增数据项"
          initialValue={{ name: '', remark: '', status: 'enabled' }}
          onSubmit={(draft) => createItem(draft)}
          onSaved={handleItemCreated}
          onClose={() => setCreating(false)}
        />
      )}
    </div>
  )
}
