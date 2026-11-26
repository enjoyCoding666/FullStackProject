// ============================================
// 07 - 模块化 (Modules)：入口文件
// 运行方式：node main.mjs（在 07-modules 目录下）
// ============================================

// 具名导入：从 utils.mjs 导入（名字必须一致）
import { add, multiply, PI } from "./utils.mjs";

// 默认导入：名字可以自己起
import greet from "./utils.mjs";

console.log("1 + 2 =", add(1, 2));
console.log("3 × 4 =", multiply(3, 4));
console.log("PI =", PI);
console.log(greet("小明"));
