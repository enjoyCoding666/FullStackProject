/**
 * 统一 HTTP 请求封装。
 *
 * 所有接口都必须通过这里的 request 函数发送，由它统一处理：
 * - 请求地址前缀、查询参数和 JSON 请求体；
 * - HTTP 状态码检查：非 2xx 时解析后端的统一错误结构并抛出 ApiError；
 * - 网络异常和请求超时：转换成可以直接展示给用户的提示；
 * - 响应解析：返回 unknown，由各模块的接口文件按约定结构校验字段后再使用。
 */

/** 后端服务地址：默认指向本机启动的后端，可以在 .env 中通过 VITE_API_BASE_URL 覆盖 */
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000'

/** 单次请求的超时时间（毫秒） */
const REQUEST_TIMEOUT_MS = 10000

/** 接口返回的错误响应结构，与后端 app/schemas/common.py 中的 ErrorResponse 对应 */
interface ErrorResponse {
  /** 错误码，与 HTTP 状态码一致 */
  code: number
  /** 错误信息 */
  message: string
  /** 附加信息，例如参数校验失败的字段列表 */
  data: unknown
}

/** 请求配置 */
interface RequestOptions {
  /** 请求方法，默认为 GET */
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  /** 查询参数，取值为 undefined 的项不会发送 */
  query?: Record<string, string | number | undefined>
  /** 请求体，发送前会自动序列化为 JSON */
  body?: unknown
}

/**
 * 接口请求失败时抛出的错误。
 * message 是可以直接展示给用户的提示：后端有返回错误信息时使用后端的，否则是前端兜底的描述。
 */
export class ApiError extends Error {
  /** HTTP 状态码；请求没有到达服务器（网络异常、超时）时为 0 */
  readonly status: number
  /** 后端在错误响应里附带的附加信息，没有时为 null */
  readonly data: unknown

  constructor(status: number, message: string, data: unknown = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

/** 判断一个值是否为普通的 JSON 对象（不是数组、null 或其它类型） */
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** 判断响应体是否符合后端的统一错误响应结构 */
function isErrorResponse(value: unknown): value is ErrorResponse {
  return isRecord(value) && typeof value.code === 'number' && typeof value.message === 'string'
}

/** 判断 fetch 抛出的异常是否为请求超时 */
function isTimeoutError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'TimeoutError'
}

/** 拼接完整请求地址：后端地址 + 接口路径 + 查询参数 */
function buildUrl(path: string, query?: RequestOptions['query']): string {
  // 去掉后端地址末尾可能多写的斜杠，避免拼出 //products 这样的路径
  const url = new URL(`${BASE_URL.replace(/\/+$/, '')}${path}`)
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value))
      }
    }
  }
  return url.toString()
}

/**
 * 读取响应体并解析为 JSON，没有响应体时返回 null。
 * 响应体不是合法 JSON 时抛出 ApiError。
 */
async function readJson(response: Response): Promise<unknown> {
  const text = await response.text()
  if (text === '') {
    return null
  }
  try {
    return JSON.parse(text)
  } catch {
    throw new ApiError(response.status, '接口返回的数据不是合法的 JSON')
  }
}

/** 把非 2xx 的响应转换成 ApiError，优先使用后端返回的错误信息 */
async function toApiError(response: Response): Promise<ApiError> {
  let body: unknown
  try {
    body = await readJson(response)
  } catch {
    // 错误响应本身不是合法 JSON（例如网关返回的 HTML 错误页），只按状态码提示
    body = null
  }

  if (isErrorResponse(body)) {
    return new ApiError(response.status, body.message, body.data)
  }
  return new ApiError(response.status, `请求失败（HTTP ${response.status}）`)
}

/**
 * 发送请求并返回解析后的响应体。
 *
 * - 请求成功：返回响应体的 JSON（没有响应体时为 null）。返回类型是 unknown，
 *   调用方需要按接口约定校验字段后，再转换成页面使用的业务类型；
 * - 请求失败：抛出 ApiError，它的 message 可以直接展示给用户。
 *
 * @example
 *   const body = await request('/api/v1/users', { query: { page: 1 } })
 */
export async function request(path: string, options: RequestOptions = {}): Promise<unknown> {
  const { method = 'GET', query, body } = options
  // 放在 try 之外：后端地址配置错误时是代码问题，不应该被当成网络异常
  const url = buildUrl(path, query)

  let response: Response
  try {
    response = await fetch(url, {
      method,
      // 只有带请求体时才需要声明 JSON 类型
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
  } catch (error) {
    // fetch 只有在请求没有收到响应时才会抛异常，例如后端未启动、网络不通或者请求超时
    throw new ApiError(
      0,
      isTimeoutError(error) ? '请求超时，请稍后重试' : '网络连接失败，请确认后端服务已启动',
    )
  }

  if (!response.ok) {
    throw await toApiError(response)
  }

  return readJson(response)
}

/**
 * 从接口抛出的错误中取出可以展示给用户的提示。
 * ApiError 自带后端给出的错误原因（例如“产品名称已存在”），直接展示；
 * 其它未预期的错误没有可靠的描述，统一使用 fallback。
 */
export function getApiErrorMessage(error: unknown, fallback: string): string {
  return error instanceof ApiError ? error.message : fallback
}
