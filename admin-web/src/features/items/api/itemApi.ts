import type { Item, ItemDraft, ItemStatus } from '../types/item'

/**
 * 数据在浏览器 localStorage 中的存储键。
 * 由于当前项目没有真实后端，这里用 localStorage 模拟“数据库”，
 * 保证用户编辑保存后即使刷新页面，数据依然保留。
 */
const STORAGE_KEY = 'admin-web:items'

/**
 * 初始模拟数据，仅作为首次访问时的默认值。
 * 之后的数据以 localStorage 中保存的内容为准。
 */
const MOCK_ITEMS: Item[] = [
  { id: 1, name: '笔记本电脑', remark: '14 英寸，16G 内存，办公首选', status: 'enabled' },
  { id: 2, name: '机械键盘', remark: '茶轴，手感舒适，适合长时间输入', status: 'enabled' },
  { id: 3, name: '无线鼠标', remark: '轻巧便携，续航长', status: 'disabled' },
  { id: 4, name: '显示器', remark: '27 英寸，2K 分辨率', status: 'enabled' },
  { id: 5, name: '桌面音箱', remark: '音质清晰，支持蓝牙连接', status: 'enabled' },
]

/**
 * 模拟网络延迟，让前端能真实地练习“请求中 -> 完成”的状态切换。
 * 接入真实后端后，这里对应真实的请求耗时，可整体移除。
 */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms)
  })
}

/**
 * 校验并规范化 localStorage 中读到的数据。
 * 逐项校验 id/name/remark，同时兼容旧缓存中可能缺失的 status 字段
 * （缺失时按「启用」处理），最终返回干净的 Item[]。
 * 任何一项不合法都返回 null，由调用方回退到默认数据。
 */
function parseItems(raw: unknown): Item[] | null {
  if (!Array.isArray(raw)) {
    return null
  }

  const items: Item[] = []
  for (const entry of raw) {
    if (typeof entry !== 'object' || entry === null) {
      return null
    }
    const item = entry as Record<string, unknown>
    if (
      typeof item.id !== 'number' ||
      typeof item.name !== 'string' ||
      typeof item.remark !== 'string'
    ) {
      return null
    }

    // 旧版本缓存没有 status 字段，缺失时默认按「启用」处理
    const status: ItemStatus = item.status === 'disabled' ? 'disabled' : 'enabled'
    items.push({ id: item.id, name: item.name, remark: item.remark, status })
  }
  return items
}

/**
 * 从 localStorage 读取数据列表。
 * 若没有缓存或缓存内容不合法，则回退到初始模拟数据并写入缓存。
 */
function loadItems(): Item[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw !== null) {
    try {
      const parsed = parseItems(JSON.parse(raw))
      if (parsed !== null) {
        // 规范化后回写，把旧缓存（缺失 status）升级为新结构
        saveItems(parsed)
        return parsed
      }
    } catch {
      // 缓存内容损坏时忽略，走默认数据兜底
    }
  }

  // 首次访问：把默认数据写入缓存，之后刷新即可从缓存读取
  saveItems(MOCK_ITEMS)
  return MOCK_ITEMS
}

/**
 * 将数据列表写入 localStorage。
 * 写入前会克隆一份，避免外部持有内部数组引用后被意外修改。
 */
function saveItems(items: Item[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

/**
 * 获取数据列表。
 *
 * 这里用 Promise + setTimeout 模拟一次真实的网络请求，让组件练习
 * “发起请求 -> 等待响应 -> 更新界面”的完整流程。
 *
 * 接入真实后端时，只需把函数体替换为：
 *   const response = await fetch('/api/items')
 *   return response.json()
 */
export async function getItemList(): Promise<Item[]> {
  await delay(800)
  return loadItems()
}

/**
 * 新增数据项，返回创建后的最新数据。
 *
 * 接入真实后端时，只需把函数体替换为：
 *   const response = await fetch('/api/items', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(draft),
 *   })
 *   return response.json()
 */
export async function createItem(draft: ItemDraft): Promise<Item> {
  await delay(500)

  const items = loadItems()
  // 以现有最大 id + 1 作为新 id，模拟后端自增主键
  const nextId = items.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const created: Item = {
    id: nextId,
    name: draft.name,
    remark: draft.remark,
    status: draft.status,
  }

  items.push(created)
  saveItems(items)

  // 返回副本，避免调用方直接持有内部数据引用
  return { ...created }
}

/**
 * 按 id 更新数据项，返回更新后的最新数据。
 *
 * 接入真实后端时，只需把函数体替换为：
 *   const response = await fetch(`/api/items/${id}`, {
 *     method: 'PUT',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(draft),
 *   })
 *   return response.json()
 */
export async function updateItem(id: number, draft: ItemDraft): Promise<Item> {
  await delay(500)

  const items = loadItems()
  // 在本地数据中定位目标记录；真实项目中这步更新由后端完成
  const target = items.find((item) => item.id === id)
  if (!target) {
    throw new Error(`待更新的数据项不存在：${id}`)
  }

  target.name = draft.name
  target.remark = draft.remark
  target.status = draft.status

  // 持久化更新后的数据，保证刷新页面后不丢失
  saveItems(items)

  // 返回副本，避免调用方直接持有内部数据引用
  return { ...target }
}

/**
 * 按 id 删除数据项。
 *
 * 接入真实后端时，只需把函数体替换为：
 *   await fetch(`/api/items/${id}`, { method: 'DELETE' })
 */
export async function deleteItem(id: number): Promise<void> {
  await delay(400)

  const items = loadItems()
  const index = items.findIndex((item) => item.id === id)
  if (index === -1) {
    throw new Error(`待删除的数据项不存在：${id}`)
  }

  items.splice(index, 1)
  saveItems(items)
}
