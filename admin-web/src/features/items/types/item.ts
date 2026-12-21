/**
 * 数据项的状态，只有「启用」和「禁用」两种取值。
 * 使用联合类型约束，避免误传其他字符串。
 *
 * 这是页面内部使用的写法；后端接口里状态是数字（1-启用，0-禁用），
 * 两边的转换只在 api/itemApi.ts 中进行，组件不需要关心后端的编码方式。
 */
export type ItemStatus = 'enabled' | 'disabled'

/**
 * 状态到展示文案的映射，避免在列表、详情等多处重复硬编码「启用/禁用」。
 */
export const ITEM_STATUS_TEXT: Record<ItemStatus, string> = {
  enabled: '启用',
  disabled: '禁用',
}

/** 名称的最大长度，与后端的校验规则保持一致 */
export const ITEM_NAME_MAX_LENGTH = 64

/** 备注的最大长度，与后端的校验规则保持一致 */
export const ITEM_REMARK_MAX_LENGTH = 255

/**
 * 数据项的类型定义，页面中的列表、详情、编辑弹窗都使用这个结构。
 * 它由接口返回的记录转换而来（见 api/itemApi.ts），后端新增字段时需要同步修改这里和转换函数。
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
  /** 创建时间，接口返回的 ISO 格式字符串，例如 2026-12-20T10:30:00 */
  createTime: string
  /** 更新时间，格式同创建时间 */
  updateTime: string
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

/**
 * 更新数据项时允许修改的字段，全部可选。
 * 后端约定：没有传的字段保持不变，所以只切换状态时只需要传 { status }。
 */
export type ItemUpdate = Partial<ItemDraft>

/**
 * 查询数据列表的条件。
 */
export interface ItemListQuery {
  /** 页码，从 1 开始，不传时后端默认为第 1 页 */
  page?: number
  /** 每页条数，1~100，不传时后端默认为 10 */
  size?: number
  /** 按状态筛选，不传时返回全部状态的数据 */
  status?: ItemStatus
  /** 按名称模糊搜索 */
  keyword?: string
  /** 按备注关键词模糊搜索 */
  remarkKeyword?: string
}

/**
 * 搜索栏提交的查询条件，两个字段都为空时表示不筛选。
 * 与 ItemListQuery 不同：这里用必填字符串表示用户当前输入，空串等价于“不筛选”。
 */
export interface ItemListCriteria {
  /** 按名称模糊搜索的关键词 */
  keyword: string
  /** 按备注关键词模糊搜索的关键词 */
  remarkKeyword: string
}

/**
 * 分页查询的结果，与后端统一的分页结构对应。
 */
export interface ItemPageResult {
  /** 当前页的数据 */
  items: Item[]
  /** 总记录数 */
  total: number
  /** 页码，从 1 开始 */
  page: number
  /** 每页条数 */
  size: number
}
