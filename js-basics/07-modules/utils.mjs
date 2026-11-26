// ============================================
// 07 - 模块化 (Modules)：工具模块
// 运行方式：node main.mjs（在 07-modules 目录下）
// ============================================

// 具名导出：导出多个函数
export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

// 导出常量
export const PI = 3.14;

// 默认导出：一个模块只能有一个 default
export default function greet(name) {
  return `你好，${name}！`;
}
