/// <reference types="vite/client" />

/**
 * 项目用到的 Vite 环境变量。
 * 没有在这里声明的变量，import.meta.env 中只能拿到 any 类型。
 * 可配置的变量及说明见 .env.example。
 */
interface ImportMetaEnv {
  /** 后端服务地址，例如 http://127.0.0.1:8000 */
  readonly VITE_API_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
