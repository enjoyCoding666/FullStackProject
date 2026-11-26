// ============================================
// 01 - 变量 (Variables)
// 运行方式：先进入js-basics 文件夹，然后运行 node 01-variables.js
// ============================================

// 1. 用 let 声明变量（值可以改变）
let name = "小明";
console.log("姓名：", name);

name = "小红"; // let 允许重新赋值
console.log("改名后：", name);

// 2. 用 const 声明常量（值不能改变）
const pi = 3.14;
console.log("圆周率：", pi);

// pi = 3.15; // ❌ 会报错：不能给常量重新赋值

// 3. 常见的基础类型：数字、字符串、布尔值
const age = 25;          // 数字
const city = "北京";      // 字符串
const isStudent = true;   // 布尔值
console.log(age, city, isStudent);

// 4. 模板字符串：用反引号 ` 和 ${} 拼接
const intro = `我叫${name}，今年${age}岁，住在${city}。`;
console.log(intro);

// 5. null 和 undefined
const empty = null;   // 空值（人为设置）
let notSet;           // 声明但没赋值，默认是 undefined
console.log("empty:", empty, "| notSet:", notSet);
