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

基于 React 19、TypeScript、Vite 和 ESLint 的前端示例项目，样式使用 CSS Modules，没有引入路由、状态管理库和 UI 组件库。采用按业务模块划分（Feature-based）的目录结构，数据来自同级目录下的后端项目 `FullStackProject-Python`。页面以一个「数据列表」演示了完整的增删改查（CRUD）：分页列表、查看详情、新增、编辑、删除、启用 / 禁用状态切换，并覆盖了加载中、加载失败重试、空数据、表单校验、展示后端错误原因、防重复提交、删除二次确认等常见状态的处理。

**涉及的 React 知识点**：函数式组件与 Props、`useState` / `useEffect`、自定义 Hook、受控表单、组件拆分与复用、CSS Modules。

**目录结构**

```text
admin-web/
├── src/
│   ├── api/
│   │   └── http.ts              # 统一 HTTP 请求封装：地址前缀、超时、状态码检查、错误解析
│   ├── features/
│   │   └── items/
│   │       ├── api/              # 模块接口（增删改查，调用后端 /api/v1/products）
│   │       ├── components/       # 列表、分页条、详情、新增 / 编辑表单弹窗
│   │       ├── hooks/            # useItemList：列表的分页请求、加载状态和错误状态
│   │       ├── types/            # 模块类型定义
│   │       ├── ItemPage.tsx      # 业务页面
│   │       └── ItemPage.module.css
│   ├── App.tsx                   # 应用根组件
│   ├── main.tsx                  # 启动入口
│   └── index.css                 # 全局样式
├── .env.example                 # 环境变量模板（后端地址）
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

# 启动开发环境（默认 http://localhost:5173；需要先启动后端，见下方「后端接口」）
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
| 列表展示 | 以表格展示 ID、名称、备注、状态，每页 10 条，底部显示总条数并可上一页 / 下一页，没有数据时显示「暂无数据」 |
| 搜索 | 顶部搜索栏支持按名称、备注关键词模糊搜索，可同时填写两个条件，搜索后回到第一页；「重置」清空条件 |
| 查看详情 | 点击「详情」，弹窗展示这条数据的完整内容，包括创建时间和更新时间 |
| 新增 | 点击「新增」打开表单弹窗，保存成功后跳转到列表的最后一页（新数据排在最后） |
| 编辑 | 点击「编辑」打开表单弹窗并回填当前行的内容，保存成功后同步更新列表和详情 |
| 删除 | 点击「删除」先弹出确认框，确认后重新加载当前页；删掉的是当前页最后一条时自动退回上一页 |
| 状态切换 | 点击列表中的状态，在「启用 / 禁用」之间切换，只向后端提交状态字段 |
| 错误提示 | 名称重复等错误直接展示后端返回的原因；后端未启动、请求超时、加载失败（可重试）都有对应的提示 |

**核心文件**

| 文件 | 职责 |
| --- | --- |
| `src/api/http.ts` | 统一 HTTP 请求封装：拼接后端地址、设置超时、检查状态码、把后端的统一错误结构转换成 `ApiError` |
| `features/items/ItemPage.tsx` | 页面组件，负责组织业务流程：维护详情、弹窗等状态，处理增删改的结果 |
| `features/items/hooks/useItemList.ts` | 自定义 Hook，负责列表的分页请求、加载状态、错误状态和翻页 |
| `features/items/components/ItemList.tsx` | 列表组件，负责表格展示和操作按钮，点击事件通过 Props 回调交给页面组件处理 |
| `features/items/components/ItemPagination.tsx` | 分页条组件，展示总条数和页码，点击事件通过 Props 回调交给页面组件处理 |
| `features/items/components/ItemDetail.tsx` | 详情弹窗 |
| `features/items/components/ItemFormDialog.tsx` | 新增 / 编辑共用的表单弹窗，内部维护一份表单草稿，负责必填校验、长度限制和防重复提交 |
| `features/items/api/itemApi.ts` | 模块接口：`getItemList` / `createItem` / `updateItem` / `deleteItem`，负责调用后端的产品接口，并在后端数据结构和页面使用的类型之间转换 |
| `features/items/types/item.ts` | 类型定义：`Item`（数据项）、`ItemDraft`（新增 / 编辑时可填写的字段）、`ItemUpdate`（更新时可修改的字段）、`ItemStatus`（启用 / 禁用）、`ItemListQuery` / `ItemPageResult`（分页查询的参数和结果） |

**后端接口**

数据来自后端项目 `FullStackProject-Python`（FastAPI + MySQL），页面只通过 `itemApi.ts` 导出的四个接口函数访问后端：

| 页面功能 | 接口 |
| --- | --- |
| 列表（分页 / 搜索） | `GET /api/v1/products?page=1&size=10&keyword=xx&remark=yy` |
| 新增 | `POST /api/v1/products` |
| 编辑、状态切换 | `PUT /api/v1/products/{id}`，只传要修改的字段 |
| 删除 | `DELETE /api/v1/products/{id}` |

接口的请求参数、响应结构见后端项目的 README。联调前先启动后端（默认监听 `http://127.0.0.1:8000`）：

```bash
cd ../FullStackProject-Python
uv run uvicorn app.main:app --reload
```

后端地址默认是 `http://127.0.0.1:8000`，可以在 `admin-web/.env` 中通过 `VITE_API_BASE_URL` 修改（模板见 `admin-web/.env.example`）。开发环境下页面从 `http://localhost:5173` 直接跨域访问后端，由后端的 CORS 配置放行。

后端的数据结构和页面内部使用的类型有两处差异，都只在 `itemApi.ts` 中转换，组件不需要关心：

- 状态：后端是数字（1-启用，0-禁用），页面内部是 `'enabled'` / `'disabled'`；
- 字段命名：后端是下划线命名（`create_time`），页面内部是小驼峰（`createTime`）。

后端接口或字段有变化时，只需要修改 `itemApi.ts`（含其中的转换函数）和 `types/item.ts`，其余代码不需要改动。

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
