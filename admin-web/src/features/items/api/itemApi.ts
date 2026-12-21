import { ApiError, request } from '../../../api/http'
import type {
  Item,
  ItemDraft,
  ItemListQuery,
  ItemPageResult,
  ItemStatus,
  ItemUpdate,
} from '../types/item'

/** 产品接口的路径（不含后端地址），对应后端 app/api/v1/endpoints/product.py */
const PRODUCTS_PATH = '/api/v1/products'

/**
 * 后端用数字表示状态：1-启用，0-禁用。
 * 这里维护它与页面内部 ItemStatus 的对应关系，组件不需要关心后端的编码方式。
 */
const STATUS_VALUE: Record<ItemStatus, number> = {
  enabled: 1,
  disabled: 0,
}

/**
 * 后端接口返回的产品记录：字段是下划线命名，状态是数字。
 * 对应后端 app/schemas/product.py 中的 ProductPublic，只在本文件内部使用。
 */
interface ProductDTO {
  id: number
  name: string
  remark: string
  status: number
  create_time: string
  update_time: string
}

/** 判断一个值是否为普通的 JSON 对象（不是数组、null 或其它类型） */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** 逐字段校验接口返回的一条记录是否符合约定的 ProductDTO 结构 */
function isProductDTO(raw: unknown): raw is ProductDTO {
  return (
    isRecord(raw) &&
    typeof raw.id === 'number' &&
    typeof raw.name === 'string' &&
    typeof raw.remark === 'string' &&
    typeof raw.status === 'number' &&
    typeof raw.create_time === 'string' &&
    typeof raw.update_time === 'string'
  )
}

/** 把接口返回的状态数字转换成页面使用的 ItemStatus，取值不认识时抛出异常 */
function toStatus(value: number, id: number): ItemStatus {
  if (value === STATUS_VALUE.enabled) {
    return 'enabled'
  }
  if (value === STATUS_VALUE.disabled) {
    return 'disabled'
  }
  throw new ApiError(0, `接口返回的数据项（id=${id}）状态取值无法识别：${value}`)
}

/** 把接口返回的一条记录转换成页面使用的 Item：下划线字段改为小驼峰，状态数字改为 ItemStatus */
function toItem(dto: ProductDTO): Item {
  return {
    id: dto.id,
    name: dto.name,
    remark: dto.remark,
    status: toStatus(dto.status, dto.id),
    createTime: dto.create_time,
    updateTime: dto.update_time,
  }
}

/**
 * 校验并转换接口返回的一条记录。
 * 字段与约定不符时直接抛出异常，避免残缺的数据进入页面后，
 * 在组件的深处报出难以定位的错误。
 */
function parseItem(raw: unknown): Item {
  if (!isProductDTO(raw)) {
    throw new ApiError(0, '接口返回的数据项与约定的结构不符')
  }
  return toItem(raw)
}

/** 校验并转换接口返回的分页结构 */
function parsePage(raw: unknown): ItemPageResult {
  if (
    !isRecord(raw) ||
    !Array.isArray(raw.items) ||
    typeof raw.total !== 'number' ||
    typeof raw.page !== 'number' ||
    typeof raw.size !== 'number'
  ) {
    throw new ApiError(0, '接口返回的分页数据与约定的结构不符')
  }

  return {
    items: raw.items.map(parseItem),
    total: raw.total,
    page: raw.page,
    size: raw.size,
  }
}

/**
 * 把页面使用的表单数据转换成接口的请求体：状态由 ItemStatus 转成后端的数字。
 * 只转换有值的字段。更新接口约定“没有传的字段保持不变”，
 * 因此只切换状态时只需要传 { status }，不会覆盖名称和备注。
 */
function toRequestBody(draft: Partial<ItemDraft>): Record<string, unknown> {
  const body: Record<string, unknown> = {}
  if (draft.name !== undefined) {
    body.name = draft.name
  }
  if (draft.remark !== undefined) {
    body.remark = draft.remark
  }
  if (draft.status !== undefined) {
    body.status = STATUS_VALUE[draft.status]
  }
  return body
}

/**
 * 分页获取数据列表，结果中包含当前页的数据和总条数。
 *
 * 对应接口：GET /api/v1/products?page=1&size=10&status=1&keyword=xxx&remark=yyy
 */
export async function getItemList(query: ItemListQuery = {}): Promise<ItemPageResult> {
  return parsePage(
    await request(PRODUCTS_PATH, {
      query: {
        page: query.page,
        size: query.size,
        status: query.status === undefined ? undefined : STATUS_VALUE[query.status],
        keyword: query.keyword,
        remark: query.remarkKeyword,
      },
    }),
  )
}

/**
 * 新增数据项，返回后端保存后的完整数据（包含 id 和创建时间）。
 *
 * 对应接口：POST /api/v1/products
 */
export async function createItem(draft: ItemDraft): Promise<Item> {
  return parseItem(
    await request(PRODUCTS_PATH, {
      method: 'POST',
      body: toRequestBody(draft),
    }),
  )
}

/**
 * 按 id 更新数据项，返回更新后的完整数据。
 * data 中没有给出的字段，后端保持不变。
 *
 * 对应接口：PUT /api/v1/products/{id}
 */
export async function updateItem(id: number, data: ItemUpdate): Promise<Item> {
  return parseItem(
    await request(`${PRODUCTS_PATH}/${id}`, {
      method: 'PUT',
      body: toRequestBody(data),
    }),
  )
}

/**
 * 按 id 删除数据项。产品不存在时后端返回 404。
 *
 * 对应接口：DELETE /api/v1/products/{id}
 */
export async function deleteItem(id: number): Promise<void> {
  await request(`${PRODUCTS_PATH}/${id}`, { method: 'DELETE' })
}
