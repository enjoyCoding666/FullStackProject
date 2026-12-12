# FullStackProject

一个前端全栈学习与开发项目，按模块拆分为多个子项目，便于分阶段学习和独立运行。

## 目录结构

```text
FullStackProject/
├── admin-web/        # React + TypeScript + Vite 前端示例项目
├── ts-basics/        # TypeScript 基础语法示例
├── js-basics/        # JavaScript 基础语法示例
├── package.json      # 根目录依赖管理（TypeScript）
└── package-lock.json
```

## 环境要求

- Node.js（`js-basics` 示例使用 Node 24 验证通过，`admin-web` 使用 Vite 8，建议 Node 18 及以上版本）
- npm

## 子项目说明

### 1. admin-web — React + TypeScript 前端项目

基于 React、TypeScript、Vite 和 ESLint 的前端示例项目，采用按业务模块划分（Feature-based）的目录结构，演示了「数据列表 + 详情」的完整页面：加载中、加载失败、空数据、列表展示、查看详情等状态处理。

**目录结构**

```text
admin-web/
├── src/
│   ├── features/
│   │   └── items/
│   │       ├── api/              # 模块接口（当前为模拟数据）
│   │       ├── components/       # 列表、详情组件
│   │       ├── types/            # 模块类型定义
│   │       ├── ItemPage.tsx      # 业务页面
│   │       └── ItemPage.module.css
│   ├── App.tsx                   # 应用根组件
│   ├── main.tsx                  # 启动入口
│   └── index.css                 # 全局样式
├── index.html
├── vite.config.ts
└── package.json
```

**启动方式**

```bash
# 进入目录
cd admin-web

# 安装依赖
npm install

# 启动开发环境（默认 http://localhost:5173）
npm run dev

# 代码规范检查
npm run lint

# 生产环境构建
npm run build

# 本地预览生产构建
npm run preview
```

### 2. ts-basics — TypeScript 基础语法示例

通过「一个知识点一个文件」的方式演示 TypeScript 基础类型，覆盖基本类型、数组、对象、`any` / `unknown`、联合类型、类型推导等。

**目录结构**

```text
ts-basics/
├── 01-basic-types.ts   # 基本类型示例源码
├── 01-basic-types.js   # 编译产物
└── tsconfig.json       # TypeScript 编译配置
```

**启动方式**

```bash
# 方式一：在项目根目录编译并运行
npx tsc -p ts-basics
node ts-basics/01-basic-types.js

# 方式二：进入 ts-basics 目录后编译并运行
cd ts-basics
npx tsc
node 01-basic-types.js
```

### 3. js-basics — JavaScript 基础语法示例

一套「一个知识点一个 demo」的 JavaScript 入门示例，每个文件可独立运行。详细说明见 [js-basics/README.md](js-basics/README.md)。

**启动方式**

```bash
node js-basics/01-variables.js      # 变量
node js-basics/02-functions.js      # 函数
node js-basics/03-arrays.js         # 数组
node js-basics/04-objects.js        # 对象
node js-basics/05-promise.js        # Promise
node js-basics/06-async-await.js    # async/await
node js-basics/07-modules/main.mjs  # 模块化（注意 .mjs 后缀）
```
