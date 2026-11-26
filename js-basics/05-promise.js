// ============================================
// 05 - Promise（异步操作）
// 运行方式：node 05-promise.js
// ============================================

// Promise 代表一个“将来才会完成”的操作。
// 它有三种状态：pending（进行中）、fulfilled（成功）、rejected（失败）

// 1. 创建一个 Promise
//    resolve：成功时调用；reject：失败时调用
function buyTicket(hasMoney) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (hasMoney) {
        resolve("买到了电影票 🎬");
      } else {
        reject("钱不够，买票失败 ❌");
      }
    }, 1000); // 模拟 1 秒后才出结果
  });
}

console.log("开始买票...");

// 2. 成功的情况：用 .then 处理成功，.catch 处理失败
buyTicket(true)
  .then((result) => console.log("成功：", result))
  .catch((error) => console.log("失败：", error));

// 3. 失败的情况
buyTicket(false)
  .then((result) => console.log("成功：", result))
  .catch((error) => console.log("失败：", error))
  .finally(() => console.log("无论成败都会执行：操作结束"));
