import { useState, type FormEvent } from 'react'
import { getApiErrorMessage } from '../../../api/http'
import {
  ITEM_NAME_MAX_LENGTH,
  ITEM_REMARK_MAX_LENGTH,
  type Item,
  type ItemDraft,
  type ItemStatus,
} from '../types/item'
import styles from './ItemFormDialog.module.css'

/** 通用数据项表单弹窗的组件入参 */
interface ItemFormDialogProps {
  /** 弹窗标题，例如「编辑数据项」或「新增数据项」 */
  title: string
  /** 表单初始值：编辑时传当前行内容，新增时传空字段 */
  initialValue: ItemDraft
  /** 提交处理函数：由父组件注入具体的创建/更新逻辑，返回最新数据 */
  onSubmit: (draft: ItemDraft) => Promise<Item>
  /** 保存成功后的回调，参数为接口返回的最新数据 */
  onSaved: (item: Item) => void
  /** 关闭弹窗的回调（点击“取消”时触发） */
  onClose: () => void
}

/**
 * 数据项新增 / 编辑共用的表单弹窗。
 *
 * - 弹窗内部维护一份表单草稿，不直接修改列表数据；
 * - 点击“保存”先做必填校验，再调用 onSubmit 提交，成功后通过
 *   onSaved 通知父组件更新列表并关闭弹窗；
 * - 提交期间禁用按钮，避免重复提交。
 */
export function ItemFormDialog({
  title,
  initialValue,
  onSubmit,
  onSaved,
  onClose,
}: ItemFormDialogProps) {
  // 表单草稿：以传入的初始值作为起点
  const [name, setName] = useState(initialValue.name)
  const [remark, setRemark] = useState(initialValue.remark)
  const [status, setStatus] = useState<ItemStatus>(initialValue.status)
  // 名称必填校验的错误提示
  const [nameError, setNameError] = useState<string | null>(null)
  // 接口提交失败的错误提示
  const [submitError, setSubmitError] = useState<string | null>(null)
  // 提交中标记：禁用按钮防止重复提交
  const [submitting, setSubmitting] = useState(false)

  /**
   * 点击“保存”：阻止表单默认提交 -> 前端校验 -> 调用接口。
   * 校验放在异步提交之前，避免无效请求打到后端。
   */
  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const trimmedName = name.trim()
    if (trimmedName === '') {
      setNameError('名称不能为空')
      return
    }
    setNameError(null)
    setSubmitError(null)
    setSubmitting(true)
    try {
      // 提交时统一去除首尾空白，保持数据干净
      const saved = await onSubmit({
        name: trimmedName,
        remark: remark.trim(),
        status,
      })
      onSaved(saved)
    } catch (error) {
      // 优先展示后端返回的错误原因（例如名称已被占用），没有时使用通用提示
      setSubmitError(getApiErrorMessage(error, '保存失败，请稍后重试'))
      setSubmitting(false)
    }
  }

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={title}>
      <section className={styles.dialog}>
        <h2 className={styles.title}>{title}</h2>
        <form onSubmit={handleSave} noValidate>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-form-name">
              名称
            </label>
            <input
              id="item-form-name"
              className={styles.input}
              type="text"
              // 长度限制与后端保持一致，避免超长的内容提交后才被后端拒绝
              maxLength={ITEM_NAME_MAX_LENGTH}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            {/* 必填校验不通过时给出提示 */}
            {nameError && <p className={styles.fieldError}>{nameError}</p>}
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-form-remark">
              备注
            </label>
              <textarea
                id="item-form-remark"
                className={styles.textarea}
                rows={3}
                maxLength={ITEM_REMARK_MAX_LENGTH}
                value={remark}
              onChange={(event) => setRemark(event.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-form-status">
              状态
            </label>
            <select
              id="item-form-status"
              className={styles.input}
              value={status}
              onChange={(event) => {
                // 校验下拉值，避免把任意字符串写入状态
                const value = event.target.value
                if (value === 'enabled' || value === 'disabled') {
                  setStatus(value)
                }
              }}
            >
              <option value="enabled">启用</option>
              <option value="disabled">禁用</option>
            </select>
          </div>
          {/* 接口提交失败时给出提示，允许用户重试 */}
          {submitError && <p className={styles.formError}>{submitError}</p>}
          <div className={styles.footer}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onClose}
              disabled={submitting}
            >
              取消
            </button>
            <button type="submit" className={styles.saveButton} disabled={submitting}>
              {submitting ? '保存中...' : '保存'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
