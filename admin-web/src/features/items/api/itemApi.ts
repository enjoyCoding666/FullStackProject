import type { Item } from '../types/item'

/**
 * 模拟的“虚拟数据”。真实项目中，这些数据通常由后端接口返回。
 */
const MOCK_ITEMS: Item[] = [
  { id: 1, name: '笔记本电脑', remark: '14 英寸，16G 内存，办公首选' },
  { id: 2, name: '机械键盘', remark: '茶轴，手感舒适，适合长时间输入' },
  { id: 3, name: '无线鼠标', remark: '轻巧便携，续航长' },
  { id: 4, name: '显示器', remark: '27 英寸，2K 分辨率' },
  { id: 5, name: '桌面音箱', remark: '音质清晰，支持蓝牙连接' },
]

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
  await new Promise<void>((resolve) => {
    setTimeout(() => resolve(), 800)
  })

  return MOCK_ITEMS
}
