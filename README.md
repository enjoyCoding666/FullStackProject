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

- Node.js（`js-basics` 示例使用 Node 24 验证通过；`admin-web` 使用 Vite 8，需要 Node 20.19+ 或 22.12+）
- npm

## 子项目说明

### 1. admin-web — React + TypeScript 前端项目

基于 React 19、TypeScript、Vite 和 ESLint 的前端示例项目，样式使用 CSS Modules，没有引入路由、状态管理库和 UI 组件库。采用按业务模块划分（Feature-based）的目录结构，以一个「数据列表」页面演示了完整的增删改查（CRUD）：列表展示、查看详情、新增、编辑、删除、启用 / 禁用状态切换，并覆盖了加载中、加载失败、空数据、表单校验、提交失败、防重复提交、删除二次确认等常见状态的处理。

**涉及的 React 知识点**：函数式组件与 Props、`useState` / `useEffect`、受控表单、组件拆分与复用、CSS Modules。

**目录结构**

```text
admin-web/
├── src/
│   ├── features/
│   │   └── items/
│   │       ├── api/              # 模块接口（增删改查，当前用 localStorage 模拟）
│   │       ├── components/       # 列表、详情、新增 / 编辑表单弹窗
│   │       ├── types/            # 模块类型定义
│   │       ├── ItemPage.tsx      # 业务页面
│   │       └── ItemPage.module.css
│   ├── App.tsx                   # 应用根组件
│   ├── main.tsx                  # 启动入口
│   └── index.css                 # 全局样式
├── index.html
├── vite.config.ts
├── eslint.config.js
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

**页面功能**

| 功能 | 说明 |
| --- | --- |
| 列表展示 | 以表格展示 ID、名称、备注、状态，没有数据时显示「暂无数据」 |
| 查看详情 | 点击「详情」，弹窗展示这条数据的完整内容 |
| 新增 | 点击「新增」打开表单弹窗，保存成功后追加到列表末尾 |
| 编辑 | 点击「编辑」打开表单弹窗并回填当前行的内容，保存成功后同步更新列表和详情 |
| 删除 | 点击「删除」先弹出确认框，确认后从列表中移除 |
| 状态切换 | 点击列表中的状态，在「启用 / 禁用」之间切换 |

**核心文件**

| 文件 | 职责 |
| --- | --- |
| `features/items/ItemPage.tsx` | 页面组件，负责组织业务流程：加载数据，维护列表、详情、弹窗等状态，处理增删改的结果 |
| `features/items/components/ItemList.tsx` | 列表组件，负责表格展示和操作按钮，点击事件通过 Props 回调交给页面组件处理 |
| `features/items/components/ItemDetail.tsx` | 详情弹窗 |
| `features/items/components/ItemFormDialog.tsx` | 新增 / 编辑共用的表单弹窗，内部维护一份表单草稿，负责必填校验和防重复提交 |
| `features/items/api/itemApi.ts` | 模块接口：`getItemList` / `createItem` / `updateItem` / `deleteItem` |
| `features/items/types/item.ts` | 类型定义：`Item`（列表数据项）、`ItemDraft`（新增 / 编辑时可填写的字段）、`ItemStatus`（启用 / 禁用） |

**数据存储**

当前没有真实后端，接口层用浏览器的 `localStorage` 模拟数据库（存储键为 `admin-web:items`），并用 `setTimeout` 模拟 400 ~ 800ms 的网络延迟。首次打开页面时会写入 5 条示例数据，之后新增、编辑、删除的数据在刷新页面后仍然保留。

想恢复成初始的示例数据，在浏览器开发者工具的控制台执行下面的语句后刷新页面：

```js
localStorage.removeItem('admin-web:items')
```

**接入真实后端**

页面只通过 `itemApi.ts` 导出的四个接口函数访问数据。接入真实后端时，只需把这些函数的函数体替换成真实的 `fetch` 请求（每个函数的注释里都给出了示例写法），其余代码不需要改动。

组件拆分、Hooks 使用、API 分层、命名、样式等编码规范见 [admin-web/AGENTS.md](admin-web/AGENTS.md)。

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
