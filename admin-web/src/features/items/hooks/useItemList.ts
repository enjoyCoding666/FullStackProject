import { useEffect, useState } from 'react'
import { getApiErrorMessage } from '../../../api/http'
import { getItemList } from '../api/itemApi'
import type { Item, ItemListCriteria } from '../types/item'

/** 每页条数，与后端的默认值保持一致 */
const PAGE_SIZE = 10

/** 空搜索条件：不按名称、备注做任何筛选 */
const EMPTY_CRITERIA: ItemListCriteria = { keyword: '', remarkKeyword: '' }

/** useItemList 的返回结果 */
interface UseItemListResult {
  /** 当前页的数据 */
  items: Item[]
  /** 总记录数 */
  total: number
  /** 当前页码，从 1 开始 */
  page: number
  /** 每页条数 */
  pageSize: number
  /** 是否正在请求：首次进入页面和翻页时为 true */
  loading: boolean
  /** 请求失败时的提示，请求成功后为 null */
  error: string | null
  /** 翻页到指定页码，并展示加载状态 */
  changePage: (page: number) => void
  /** 按新的搜索条件重新请求，并回到第一页 */
  search: (criteria: ItemListCriteria) => void
  /**
   * 重新请求当前页，不展示加载状态。
   * 新增、删除等改变了列表内容的操作成功后调用，让页面与后端的数据保持一致。
   */
  reload: () => void
  /**
   * 用接口返回的最新数据替换列表中同 id 的记录。
   * 编辑、切换状态成功后调用：这两类操作不改变记录的数量和顺序，不需要重新请求整页。
   */
  replaceItem: (updated: Item) => void
}

/**
 * 数据列表的加载逻辑：分页请求、搜索条件和加载状态、错误状态。
 * 把这部分状态逻辑从页面组件中抽出来，页面组件只负责组织业务流程。
 */
export function useItemList(): UseItemListResult {
  const [items, setItems] = useState<Item[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  // 当前的名称 / 备注搜索条件
  const [criteria, setCriteria] = useState<ItemListCriteria>(EMPTY_CRITERIA)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // 刷新计数：每次自增都会让下方的 effect 重新请求一次当前页
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    // ignore 用于在页码变化或组件卸载后，阻止已经过期的请求继续更新状态
    let ignore = false

    async function load() {
      try {
        const result = await getItemList({
          page,
          size: PAGE_SIZE,
          // 空字符串等价于“不筛选”，统一转成 undefined 让接口层不发送该参数
          keyword: criteria.keyword === '' ? undefined : criteria.keyword,
          remarkKeyword: criteria.remarkKeyword === '' ? undefined : criteria.remarkKeyword,
        })
        if (!ignore) {
          setItems(result.items)
          setTotal(result.total)
          setError(null)
        }
      } catch (requestError) {
        if (!ignore) {
          setError(getApiErrorMessage(requestError, '加载数据失败，请稍后重试'))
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
  }, [page, reloadCount, criteria])

  function changePage(nextPage: number) {
    if (nextPage === page) {
      return
    }
    // 加载状态在事件处理函数中设置；页码变化后由上方的 effect 发起请求
    setLoading(true)
    setPage(nextPage)
  }

  function search(nextCriteria: ItemListCriteria) {
    // 搜索条件变化或回到第一页都会触发上方的 effect 重新请求
    setLoading(true)
    setCriteria(nextCriteria)
    setPage(1)
  }

  function reload() {
    setReloadCount((count) => count + 1)
  }

  function replaceItem(updated: Item) {
    setItems((prevItems) =>
      prevItems.map((item) => (item.id === updated.id ? updated : item))
    )
  }

  return {
    items,
    total,
    page,
    pageSize: PAGE_SIZE,
    loading,
    error,
    search,
    changePage,
    reload,
    replaceItem,
  }
}
