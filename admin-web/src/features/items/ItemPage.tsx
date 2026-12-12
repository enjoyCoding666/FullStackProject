import { useEffect, useState } from 'react'
import { getItemList } from './api/itemApi'
import { ItemDetail } from './components/ItemDetail'
import { ItemList } from './components/ItemList'
import type { Item } from './types/item'
import styles from './ItemPage.module.css'

export function ItemPage() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedItem, setSelectedItem] = useState<Item | null>(null)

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

  return (
    <div className={styles.page}>
      <ItemList data={items} onDetail={(item) => setSelectedItem(item)} />
      {selectedItem && (
        <ItemDetail item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  )
}
