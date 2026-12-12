# React + TypeScript 前端项目开发规范

## 1. 项目基本要求

本项目使用以下技术栈：

- React：前端 UI 框架
- TypeScript：开发语言，必须使用严格类型
- Vite：项目构建工具
- ESLint：代码质量检查
- npm：项目依赖管理

开发原则：

0. 非必要不要修改其他人写的代码，除非是会导致重复代码。
1. 优先采用企业级项目开发规范，不编写临时 Demo 式代码。
2. 遵循高内聚、低耦合原则。
3. 业务代码必须合理拆分，禁止将所有代码写在 App.tsx 中。
4. 优先复用已有组件、Hooks、工具方法和 API 封装。
5. 代码应具备可读性、可维护性和可扩展性。
6. 不为了设计模式而过度设计，保持代码简洁。
7. 所有代码必须能够通过 TypeScript 类型检查和 ESLint 检查。
8. 生成的代码，加上详细的注释，方便阅读和理解。


## 3. React 组件开发规范

### 3.1 组件定义

1. 使用函数式组件。
2. 使用 TypeScript 编写所有 React 组件。
3. 组件文件统一使用 `.tsx` 后缀。
4. 组件名称使用 PascalCase 命名。
5. 一个组件原则上只负责一个相对独立的功能。
6. 复杂页面必须拆分成多个可复用组件。
7. 避免在 JSX 中编写大量复杂业务逻辑。

推荐：

```tsx
interface UserTableProps {
  data: User[];
  onDetail: (user: User) => void;
}

function UserTable({ data, onDetail }: UserTableProps) {
  return (
    <div>
      {data.map((user) => (
        <div key={user.id}>
          <span>{user.name}</span>
          <button onClick={() => onDetail(user)}>
            详情
          </button>
        </div>
      ))}
    </div>
  );
}

export default UserTable;
```

禁止：

- 使用 class 组件开发新业务。
- 使用 any 逃避类型检查。
- 在组件中直接编写大量重复业务代码。
- 将一个复杂页面写成几百行甚至上千行的单一组件。
- 直接修改 React State 中的对象或数组。

### 3.2 Props 规范

所有组件 Props 必须定义明确的 TypeScript 类型。

推荐使用 interface 定义组件 Props。

```tsx
interface UserDetailProps {
  user: User;
  visible: boolean;
  onClose: () => void;
}
```

要求：

- Props 必须有明确类型。
- 优先使用明确的函数参数类型。
- 可选属性使用 `?`。
- 不允许随意传递未定义的属性。
- 不允许通过 Props 向子组件传递大量无关数据。

### 3.3 组件拆分原则

以下情况应考虑拆分组件：

- 一个页面包含多个相对独立的业务区域。
- 某个 UI 模块需要在多个页面复用。
- 一个组件包含大量复杂 JSX。
- 某个区域拥有独立的状态和交互逻辑。
- 列表、表单、详情、弹窗等具有独立职责。

页面组件负责组织业务，子组件负责展示和交互。

## 4. TypeScript 类型规范

1. 所有业务代码必须使用 TypeScript。
2. 禁止使用 any，确实无法确定类型时优先使用 unknown。
3. API 请求和响应必须定义类型。
4. 组件 Props 必须定义类型。
5. 复杂对象必须定义 interface 或 type。
6. 优先使用明确的联合类型，避免随意使用 string。
7. 类型定义与业务模块放在一起。
8. 多个模块共用的类型放在 src/types。
9. 仅用于类型的导入必须使用 import type。
10. 不允许为了消除编译错误而随意使用类型断言。

推荐：

```typescript
export interface User {
  id: number;
  name: string;
  remark: string;
  status?: number;
}
```

不推荐：

```typescript
const user: any = {};
```

对于接口响应，不要在没有确认后端数据结构的情况下自行假设字段。

## 5. API 接口开发规范

### 5.1 接口分层

接口必须统一封装，禁止在页面组件中直接散落 fetch 或 axios 请求。

推荐分层：

- src/api/http.ts：统一 HTTP 请求封装。
- features/users/api/userApi.ts：用户模块接口。
- features/orders/api/orderApi.ts：订单模块接口。

### 5.2 API 命名

统一使用业务名称 + 操作名称。

例如：

```typescript
getUserList()
getUserDetail()
createUser()
updateUser()
deleteUser()
```

### 5.3 API 类型定义

请求参数和响应结果必须有明确类型。

```typescript
export interface UserQuery {
  pageNum: number;
  pageSize: number;
  name?: string;
}

export interface UserPageResult {
  records: User[];
  total: number;
}
```

### 5.4 请求处理

必须考虑：

- 请求失败处理。
- HTTP 状态码检查。
- Loading 状态。
- 空数据状态。
- 重复提交控制。
- 必要的请求超时。
- Token 和统一请求头处理。

要求：

- 不允许在多个页面重复编写相同的请求处理逻辑。
- 不允许吞掉异常。
- 不允许使用虚构的接口地址替代真实业务接口。
- 后端接口不明确时，先询问或明确标记待确认内容。
- 不允许擅自修改已有 API 的请求参数和响应结构。

## 6. React Hooks 使用规范

### 6.1 useState

用于管理组件状态。

```tsx
const [loading, setLoading] = useState(false);
const [userList, setUserList] = useState<User[]>([]);
```

要求：

- 不允许直接修改 State。
- 状态更新必须使用对应的 set 方法。
- 避免定义重复或可以直接计算得到的状态。
- 状态类型必须明确。

### 6.2 useEffect

用于处理组件副作用。

要求：

- 正确设置依赖数组。
- 避免无意义的重复请求。
- 异步请求需要考虑组件卸载或请求过期问题。
- 不允许为了执行普通函数而滥用 useEffect。
- 能通过事件处理完成的业务逻辑，优先放在事件处理函数中。

### 6.3 自定义 Hooks

复杂或可复用的状态逻辑应提取为自定义 Hook。

命名必须以 use 开头。

例如：

```typescript
useUserList()
useUserDetail()
usePagination()
```

Hooks 必须遵循 React Hooks 规则，不能在普通条件分支、循环或嵌套函数中调用。

## 7. 页面开发规范

一个标准业务页面应合理处理以下状态：

1. 页面初始化。
2. 数据加载中。
3. 数据加载成功。
4. 数据为空。
5. 数据加载失败。
6. 用户操作反馈。

例如用户列表页面应考虑：

- 列表查询。
- 分页查询。
- 条件搜索。
- 新增用户。
- 编辑用户。
- 删除用户。
- 查看用户详情。

要求：

- 页面组件负责组织业务流程。
- 列表展示交给列表组件。
- 表单交给表单组件。
- 详情交给详情组件。
- 不要将所有页面功能堆积在一个组件中。

## 8. 命名规范

统一使用以下命名规则：

| 对象        | 命名规则               | 示例             |
| --------- | ------------------ | -------------- |
| React 组件  | PascalCase         | UserTable.tsx  |
| 页面组件      | PascalCase         | UserPage.tsx   |
| Hooks     | camelCase，以 use 开头 | useUserList.ts |
| 普通变量      | camelCase          | userList       |
| 函数        | camelCase          | getUserList    |
| 常量        | UPPER\_SNAKE\_CASE | PAGE\_SIZE     |
| interface | PascalCase         | UserInfo       |
| type      | PascalCase         | UserStatus     |
| API 文件    | camelCase          | userApi.ts     |
| 工具文件      | camelCase          | dateUtils.ts   |

要求：

- 命名必须具有业务含义。
- 禁止使用 a、b、x1、temp 等无意义命名作为长期业务变量名。
- 布尔类型变量优先使用 is、has、can、should 等前缀。

## 9. 样式开发规范

1. 样式与组件合理分离。
2. 优先使用 CSS Modules 或项目已经采用的样式方案。
3. 不允许随意引入新的 CSS 框架。
4. 不允许大量使用内联 style。
5. 不允许使用全局 CSS 选择器污染其他组件。
6. 全局样式统一放在 index.css。
7. 页面样式应适配常见桌面分辨率。
8. 优先复用已有样式和设计规范。

如果项目已经使用 Ant Design、Element Plus 对应的 React 组件库或其他 UI 库，应优先复用已有组件，不要重复实现相同功能。

注意：React 项目应根据实际安装的 UI 库选择组件，不得直接使用 Vue 专属组件库。

## 10. 代码质量规范

1. 禁止无意义的重复代码。
2. 禁止遗留大量注释掉的代码。
3. 禁止使用 console.log 作为正式业务日志。
4. 不允许忽略 TypeScript 错误。
5. 不允许使用 eslint-disable 规避正常代码规范。
6. 不允许擅自删除已有业务逻辑。
7. 不允许擅自升级依赖版本。
8. 不允许为了一个小功能引入大量第三方依赖。
9. 不允许硬编码重复出现的业务常量。
10. 对复杂业务逻辑添加必要注释。

## 11. 安全规范

1. 不允许在前端代码中硬编码密码、密钥和服务端敏感信息。
2. 不允许使用危险的 HTML 注入方式渲染未经处理的用户输入。
3. 不允许将 Token 等敏感数据随意打印到控制台。
4. 前端权限控制不能替代后端权限校验。
5. 对用户输入进行必要的校验。
6. 不允许相信前端传入的权限、用户身份和业务状态。

## 12. AI 编码工作要求

AI 在编写代码之前必须：

1. 阅读 package.json，确认实际技术栈和已安装依赖。
2. 阅读现有目录结构，了解项目已有规范。
3. 优先复用已有组件、工具方法和请求封装。
4. 确认相关接口、数据结构和业务逻辑。
5. 不得擅自修改无关文件。

AI 编写代码时必须：

1. 按照本规范组织代码。
2. 使用 React + TypeScript。
3. 合理拆分页面、组件、API 和类型定义。
4. 保证组件职责单一。
5. 保证接口请求具有异常处理。
6. 保证状态更新符合 React 规范。
7. 不得为了快速完成任务而将所有逻辑写在一个文件中。
8. 不得虚构后端接口和业务规则。
9. 未经确认不得新增依赖或修改项目基础配置。

AI 完成开发后必须：

1. 检查修改涉及的文件。
2. 检查 TypeScript 类型错误。
3. 检查 ESLint 错误。
4. 执行项目已有的构建命令。
5. 修复本次修改引入的问题。
6. 总结修改文件、核心功能和验证结果。
7. 对尚未完成或无法验证的内容明确说明，不得声称已经验证成功。

## 13. 项目执行命令

使用 npm 管理依赖。

```bash
# 安装依赖
npm install

# 启动开发环境
npm run dev

# 代码规范检查
npm run lint

# 生产环境构建
npm run build

# 本地预览生产构建
npm run preview
```

执行命令之前，应检查 package.json 中是否存在对应脚本。

## 14. 最终开发原则

所有 AI 生成的代码必须遵循以下原则：

- 企业项目目录结构。
- React 函数式组件。
- TypeScript 严格类型。
- 页面、组件、接口分层。
- 统一 API 请求封装。
- 合理使用 React Hooks。
- 组件职责单一。
- 代码可复用、可维护、可扩展。
- 优先复用已有项目能力。
- 不过度设计，不引入不必要的复杂度。

开发目标：生成的代码应当能够被正式项目持续维护，而不是仅仅能够运行的演示代码。
