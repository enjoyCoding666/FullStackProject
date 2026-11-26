// ============================================
// 02 - 函数 (Functions)
// 运行方式：先进入js-basics 文件夹，然后运行 node 02-functions.js
// ============================================

// 1. 普通函数声明
function greet(name) {
  return `你好，${name}！`;
}
console.log(greet("小明"));

// 2. 函数表达式：把函数赋值给一个变量
const add = function (a, b) {
  return a + b;
};
console.log("1 + 2 =", add(1, 2));

// 3. 箭头函数（更简洁的写法）
//    只有一个表达式时，可以省略 { } 和 return
const multiply = (a, b) => a * b;
console.log("3 × 4 =", multiply(3, 4));

// 4. 带默认值的参数
function sayHello(name = "朋友") {
  return `Hello, ${name}!`;
}
console.log(sayHello());        // 不传参，用默认值
console.log(sayHello("小红"));  // 传入实参，覆盖默认值
