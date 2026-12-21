import { useState, type FormEvent } from 'react'
import {
  ITEM_NAME_MAX_LENGTH,
  ITEM_REMARK_MAX_LENGTH,
  type ItemListCriteria,
} from '../types/item'
import styles from './ItemSearchBar.module.css'

/** 搜索栏组件的入参 */
interface ItemSearchBarProps {
  /** 点击“搜索”或“重置”时回调，由父组件负责按条件重新请求列表 */
  onSearch: (criteria: ItemListCriteria) => void
}

/**
 * 列表搜索栏：按名称、备注关键词模糊搜索。
 *
 * - 组件内部维护一份输入草稿，点击“搜索”时才把草稿提交给父组件，避免每次输入都请求；
 * - 提交前统一去除首尾空白，空串表示不按该字段筛选；
 * - “重置”清空输入并按空条件重新请求，回到未筛选状态。
 */
export function ItemSearchBar({ onSearch }: ItemSearchBarProps) {
  const [keyword, setKeyword] = useState('')
  const [remarkKeyword, setRemarkKeyword] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch({ keyword: keyword.trim(), remarkKeyword: remarkKeyword.trim() })
  }

  function handleReset() {
    setKeyword('')
    setRemarkKeyword('')
    onSearch({ keyword: '', remarkKeyword: '' })
  }

  return (
    <form className={styles.searchBar} onSubmit={handleSubmit} noValidate>
      <label className={styles.field} htmlFor="item-search-name">
        <span className={styles.label}>名称</span>
        <input
          id="item-search-name"
          className={styles.input}
          type="text"
          maxLength={ITEM_NAME_MAX_LENGTH}
          placeholder="按名称搜索"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
      </label>
      <label className={styles.field} htmlFor="item-search-remark">
        <span className={styles.label}>备注</span>
        <input
          id="item-search-remark"
          className={styles.input}
          type="text"
          maxLength={ITEM_REMARK_MAX_LENGTH}
          placeholder="按备注关键词搜索"
          value={remarkKeyword}
          onChange={(event) => setRemarkKeyword(event.target.value)}
        />
      </label>
      <button type="submit" className={styles.searchButton}>
        搜索
      </button>
      <button type="button" className={styles.resetButton} onClick={handleReset}>
        重置
      </button>
    </form>
  )
}
