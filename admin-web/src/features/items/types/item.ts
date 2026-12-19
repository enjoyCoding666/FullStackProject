/**
 * 数据项的状态，只有「启用」和「禁用」两种取值。
 * 使用联合类型约束，避免误传其他字符串。
 */
export type ItemStatus = 'enabled' | 'disabled'

/**
 * 状态到展示文案的映射，避免在列表、详情等多处重复硬编码「启用/禁用」。
 */
export const ITEM_STATUS_TEXT: Record<ItemStatus, string> = {
  enabled: '启用',
  disabled: '禁用',
}

/**
 * 列表数据项的类型定义。
 * 后端返回的每条记录都应该符合这个结构，方便在组件中安全地访问字段。
 */
export interface Item {
  /** 唯一标识 */
  id: number
  /** 名称 */
  name: string
  /** 备注 */
  remark: string
  /** 状态：启用或禁用 */
  status: ItemStatus
}

/**
 * 新增 / 编辑数据项时允许填写的字段。
 * id 不允许编辑（由接口路径携带），因此不包含在此类型中。
 */
export interface ItemDraft {
  /** 名称 */
  name: string
  /** 备注 */
  remark: string
  /** 状态：启用或禁用 */
  status: ItemStatus
}
