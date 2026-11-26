// ============================================
// 06 - async / await（更优雅的异步写法）
// 运行方式：node 06-async-await.js
// ============================================

// async/await 是 Promise 的“语法糖”，让异步代码看起来像同步代码。

// 一个返回 Promise 的延时函数
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 1. async 函数：返回的一定是 Promise
async function fetchData() {
  console.log("开始请求数据...");
  await wait(1000); // await：等这个 Promise 完成再往下走
  return "数据加载完成 ✅";
}

// 2. 用 try / catch 处理错误
async function fetchUser(id) {
  try {
    await wait(500);
    if (!id) {
      throw new Error("缺少用户 id"); // 主动抛错
    }
    return `用户 ${id} 的信息`;
  } catch (error) {
    return `出错了：${error.message}`;
  }
}

// 3. 统一入口：在 async main 里按顺序 await
async function main() {
  const data = await fetchData();
  console.log(data);

  const user = await fetchUser(3);
  console.log(user);

  const err = await fetchUser();
  console.log(err);
}

main();
