# JavaScript 基础 Demo

这是一套「一个知识点一个 demo」的 JavaScript 入门示例，每个文件都可以独立运行，尽量保持简单易懂。

## 运行环境

需要安装 Node.js（本套示例用 Node 24 验证通过）。

## 运行方式

在终端进入本目录（`js-basics`）后，用 `node` 运行对应文件：

```bash
node 01-variables.js      # 变量
node 02-functions.js      # 函数
node 03-arrays.js         # 数组
node 04-objects.js        # 对象
node 05-promise.js        # Promise
node 06-async-await.js    # async/await
node 07-modules/main.mjs  # 模块化（注意是 .mjs 后缀）
```

## 知识点对照

| 文件 | 知识点 |
| --- | --- |
| 01-variables.js | 变量：`let` / `const`、基础类型、模板字符串、`null` / `undefined` |
| 02-functions.js | 函数：函数声明、函数表达式、箭头函数、默认参数 |
| 03-arrays.js | 数组：创建、下标访问、`push` / `pop`、`forEach` / `map` / `filter` |
| 04-objects.js | 对象：创建、属性访问、方法、解构 |
| 05-promise.js | Promise：`resolve` / `reject`、`then` / `catch` / `finally` |
| 06-async-await.js | async/await：`await`、`try` / `catch` |
| 07-modules/ | 模块化：`export` / `import`（具名导出与默认导出） |

## 小提示

- 每个文件开头都有一段注释说明「运行方式」。
- 建议按编号顺序学习，后面的知识点会用到前面的内容。
- 模块化示例使用 `.mjs` 后缀，这是 Node 中最简单的 ES 模块写法，无需额外配置文件。
