// ============================================
// 03 - 数组 (Arrays)
// 运行方式：node 03-arrays.js
// ============================================

// 1. 创建数组
const fruits = ["苹果", "香蕉", "橙子"];
console.log("数组：", fruits);

// 2. 通过下标访问（下标从 0 开始）
console.log("第一个：", fruits[0]);
console.log("第二个：", fruits[1]);

// 3. 数组长度
console.log("长度：", fruits.length);

// 4. 修改某个元素
fruits[1] = "葡萄";
console.log("修改后：", fruits);

// 5. 末尾添加和删除
fruits.push("西瓜"); // 添加到末尾
console.log("push 后：", fruits);
fruits.pop();        // 删除末尾一个
console.log("pop 后：", fruits);

// 6. 遍历数组：forEach
fruits.forEach((item, index) => {
  console.log(`第 ${index} 个：${item}`);
});

// 7. map：把每个元素变成新元素，得到新数组
const nums = [1, 2, 3, 4];
const doubled = nums.map((n) => n * 2);
console.log("map 翻倍：", doubled);

// 8. filter：筛选出符合条件的元素
const even = nums.filter((n) => n % 2 === 0);
console.log("filter 偶数：", even);
