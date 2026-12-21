import { useState } from 'react'
import { getApiErrorMessage } from '../../api/http'
import { createItem, deleteItem, updateItem } from './api/itemApi'
import { ItemDetail } from './components/ItemDetail'
import { ItemFormDialog } from './components/ItemFormDialog'
import { ItemList } from './components/ItemList'
import { ItemPagination } from './components/ItemPagination'
import { ItemSearchBar } from './components/ItemSearchBar'
import { useItemList } from './hooks/useItemList'
import type { Item } from './types/item'
import styles from './ItemPage.module.css'

export function ItemPage() {
  // 列表数据、分页、搜索条件、加载状态和错误状态统一由 useItemList 管理
  const {
    items,
    total,
    page,
    pageSize,
    loading,
    error,
    search,
    changePage,
    reload,
    replaceItem,
  } = useItemList()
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

  // 第一次进入页面、还没有任何数据时展示加载状态；翻页时保留当前内容，避免整页闪烁
  if (loading && items.length === 0) {
    return <p className={styles.status}>加载中...</p>
  }

  if (error) {
    return (
      <p className={styles.statusError}>
        {error}
        {/* 提供重试入口，避免加载失败后只能刷新整个页面 */}
        <button type="button" className={styles.retryButton} onClick={reload}>
          重试
        </button>
      </p>
    )
  }

  /**
   * 新增保存成功：关闭新增弹窗。
   * 后端按 id 升序返回，新记录排在列表最后，因此跳到最后一页，
   * 保证用户能马上看到刚新增的数据；已经在最后一页时直接刷新当前页。
   */
  const handleItemCreated = () => {
    setCreating(false)
    // 新增成功后总条数加一，据此算出新的最后一页
    const lastPage = Math.max(1, Math.ceil((total + 1) / pageSize))
    if (page === lastPage) {
      reload()
    } else {
      changePage(lastPage)
    }
  }

  /**
   * 编辑保存成功：用接口返回的最新数据同步更新列表；
   * 若详情面板展示的正是这条数据，也一并刷新，避免展示过期内容；
   * 最后关闭编辑弹窗。
   */
  const handleItemUpdated = (updated: Item) => {
    replaceItem(updated)
    setSelectedItem((prevItem) => (prevItem && prevItem.id === updated.id ? updated : prevItem))
    setEditingItem(null)
  }

  /**
   * 删除数据项：删除是不可逆操作，先弹确认框；
   * 确认后调用接口，成功后重新请求当前页，若详情面板展示的正是这条数据也一并关闭。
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
      setSelectedItem((prevItem) => (prevItem && prevItem.id === item.id ? null : prevItem))
      // 删掉的是当前页最后一条且不是第一页时退回上一页，否则刷新后会停留在一个空页上
      if (items.length === 1 && page > 1) {
        changePage(page - 1)
      } else {
        reload()
      }
    } catch (requestError) {
      setActionError(getApiErrorMessage(requestError, '删除失败，请稍后重试'))
    } finally {
      setDeletingId(null)
    }
  }

  /**
   * 切换状态：点击「启用」切换为「禁用」，点击「禁用」切换为「启用」。
   * 只把要修改的 status 字段交给 updateItem，成功后同步更新列表和详情面板。
   */
  const handleToggleStatus = async (item: Item) => {
    const nextStatus = item.status === 'enabled' ? 'disabled' : 'enabled'

    setActionError(null)
    setTogglingId(item.id)
    try {
      const updated = await updateItem(item.id, { status: nextStatus })
      replaceItem(updated)
      setSelectedItem((prevItem) => (prevItem && prevItem.id === updated.id ? updated : prevItem))
    } catch (requestError) {
      setActionError(getApiErrorMessage(requestError, '状态更新失败，请稍后重试'))
    } finally {
      setTogglingId(null)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <ItemSearchBar onSearch={search} />
        <button
          type="button"
          className={styles.addButton}
          onClick={() => setCreating(true)}
        >
          新增
        </button>
      </div>
      {/* 删除 / 切换状态失败时给出提示 */}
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
      <ItemPagination
        page={page}
        pageSize={pageSize}
        total={total}
        loading={loading}
        onChange={changePage}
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
