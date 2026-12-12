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
}
